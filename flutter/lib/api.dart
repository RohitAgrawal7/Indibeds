import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:http_parser/http_parser.dart';

/// Override with `--dart-define=ADMIN_API=http://host:3000` when needed.
/// Android emulator uses the host machine's special 10.0.2.2 address.
/// iOS simulator can use localhost; physical devices need the host's LAN IP.
const adminApiBase = String.fromEnvironment('ADMIN_API', defaultValue: '');

String get _resolvedAdminApiBase {
  if (adminApiBase.isNotEmpty) return adminApiBase;
  if (!kIsWeb && Platform.isAndroid) return 'http://10.0.2.2:3000';
  return 'http://127.0.0.1:3000';
}

class AdminApi {
  AdminApi({http.Client? client}) : _client = client ?? http.Client();

  final http.Client _client;
  String? _cookie;

  bool get signedIn => _cookie != null && _cookie!.isNotEmpty;

  Uri _uri(String path) => Uri.parse('$_resolvedAdminApiBase$path');

  Map<String, String> get _headers {
    final headers = <String, String>{'Content-Type': 'application/json'};
    final cookie = _cookie;
    if (cookie != null && cookie.isNotEmpty) headers['Cookie'] = cookie;
    return headers;
  }

  void _captureCookie(http.Response response) {
    final raw = response.headers['set-cookie'];
    if (raw == null || raw.isEmpty) return;
    final pair = raw.split(';').first.trim();
    if (pair.contains('=')) _cookie = pair;
  }

  Future<void> login(String email, String password) async {
    late final http.Response response;
    try {
      response = await _client.post(
        _uri('/api/admin/login'),
        headers: _headers,
        body: jsonEncode({'email': email, 'password': password}),
      );
    } on SocketException {
      throw Exception(
        'Cannot reach the admin server at $_resolvedAdminApiBase. '
        'Start the web server, or set ADMIN_API to the server address '
        '(use your computer’s LAN IP on a physical phone).',
      );
    }
    _captureCookie(response);
    if (response.statusCode >= 400) {
      throw Exception(_error(response) ?? 'Could not sign in.');
    }
    if (!signedIn) {
      throw Exception('Signed in, but the session cookie was not saved.');
    }
  }

  Future<void> logout() async {
    try {
      await _client.post(_uri('/api/admin/logout'), headers: _headers);
    } catch (_) {}
    _cookie = null;
  }

  Future<List<dynamic>> getList(String path) async {
    final response = await _client.get(_uri(path), headers: _headers);
    final body = _decodeResponse(response);
    if (body is Map && body['data'] is List) return body['data'] as List;
    if (body is List) return body;
    return const [];
  }

  Future<Map<String, dynamic>> getMap(String path, {String? key}) async {
    final response = await _client.get(_uri(path), headers: _headers);
    final body = _decodeResponse(response);
    final value = key == null ? body : (body is Map ? body[key] : null);
    if (value is Map) {
      return value.map((key, value) => MapEntry('$key', value));
    }
    throw Exception('Unexpected response from server.');
  }

  Future<Map<String, dynamic>> patchMap(
    String path,
    Map<String, dynamic> values, {
    String? key,
  }) async {
    final response = await _client.patch(
      _uri(path),
      headers: _headers,
      body: jsonEncode(values),
    );
    final body = _decodeResponse(response);
    final value = key == null ? body : (body is Map ? body[key] : null);
    if (value is Map) {
      return value.map((key, value) => MapEntry('$key', value));
    }
    throw Exception('Unexpected response from server.');
  }

  Future<Map<String, dynamic>> postMap(
    String path,
    Map<String, dynamic> values, {
    String? key,
  }) async {
    final response = await _client.post(
      _uri(path),
      headers: _headers,
      body: jsonEncode(values),
    );
    final body = _decodeResponse(response);
    final value = key == null ? body : (body is Map ? body[key] : null);
    if (value is Map) {
      return value.map((key, value) => MapEntry('$key', value));
    }
    throw Exception('Unexpected response from server.');
  }

  Future<void> delete(String path) async {
    final response = await _client.delete(_uri(path), headers: _headers);
    _decodeResponse(response);
  }

  Future<String> uploadProductImage(
    Uint8List bytes,
    String filename, {
    String folder = 'products',
  }) async {
    final request = http.MultipartRequest('POST', _uri('/api/admin/upload'));
    request.fields['folder'] = folder;
    final cookie = _cookie;
    if (cookie != null && cookie.isNotEmpty) request.headers['Cookie'] = cookie;
    request.files.add(
      http.MultipartFile.fromBytes(
        'file',
        bytes,
        filename: filename,
        contentType: MediaType('image', 'jpeg'),
      ),
    );
    final streamed = await _client.send(request);
    final response = await http.Response.fromStream(streamed);
    final body = _decodeResponse(response);
    if (body is Map && body['url'] is String) return body['url'] as String;
    throw Exception('The server did not return the uploaded image URL.');
  }

  dynamic _decodeResponse(http.Response response) {
    if (response.statusCode == 401) {
      throw Exception('Sign in required.');
    }
    if (response.statusCode >= 400) {
      throw Exception(_error(response) ?? 'Request failed.');
    }
    try {
      return jsonDecode(response.body);
    } catch (_) {
      throw Exception('The server returned an invalid response.');
    }
  }

  String? _error(http.Response response) {
    try {
      final body = jsonDecode(response.body);
      if (body is Map && body['error'] is String)
        return body['error'] as String;
    } catch (_) {}
    return null;
  }
}
