import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:indibeds_admin/admin_shell.dart';
import 'package:indibeds_admin/api.dart';
import 'package:indibeds_admin/theme.dart';

const _credentialStorage = FlutterSecureStorage();

void main() {
  runApp(const IndibedsAdminApp());
}

class IndibedsAdminApp extends StatefulWidget {
  const IndibedsAdminApp({super.key});

  @override
  State<IndibedsAdminApp> createState() => _IndibedsAdminAppState();
}

class _IndibedsAdminAppState extends State<IndibedsAdminApp> {
  final api = AdminApi();
  var signedIn = false;
  var starting = true;
  var rememberMe = false;
  String? rememberedEmail;
  String? rememberedPassword;
  String? startupError;

  @override
  void initState() {
    super.initState();
    unawaited(_restoreSession());
  }

  Future<void> _restoreSession() async {
    final startedAt = DateTime.now();
    try {
      rememberMe =
          await _credentialStorage.read(key: 'remember_admin') == 'true';
      if (rememberMe) {
        rememberedEmail = await _credentialStorage.read(key: 'admin_email');
        rememberedPassword = await _credentialStorage.read(
          key: 'admin_password',
        );
        if ((rememberedEmail ?? '').isNotEmpty &&
            (rememberedPassword ?? '').isNotEmpty) {
          try {
            await api.login(rememberedEmail!, rememberedPassword!);
            signedIn = true;
          } catch (error) {
            startupError = error.toString().replaceFirst('Exception: ', '');
          }
        }
      }
    } catch (_) {
      // A secure-storage read failure should still allow manual sign-in.
    }

    const minimumSplash = Duration(milliseconds: 1100);
    final elapsed = DateTime.now().difference(startedAt);
    if (elapsed < minimumSplash) {
      await Future<void>.delayed(minimumSplash - elapsed);
    }
    if (mounted) setState(() => starting = false);
  }

  Future<void> _signOut() async {
    try {
      await _credentialStorage.deleteAll();
    } catch (_) {
      // The API session is cleared even if local storage is unavailable.
    }
    if (mounted) setState(() => signedIn = false);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Indibeds',
      debugShowCheckedModeBanner: false,
      theme: adminTheme(),
      home: starting
          ? const BrandedSplashScreen()
          : signedIn
          ? AdminShell(api: api, onSignOut: _signOut)
          : LoginScreen(
              api: api,
              onSignedIn: () => setState(() => signedIn = true),
              initialEmail: rememberedEmail ?? '',
              initialPassword: rememberedPassword ?? '',
              initialRememberMe: rememberMe,
              initialError: startupError,
            ),
    );
  }
}

class BrandedSplashScreen extends StatelessWidget {
  const BrandedSplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final logoWidth = (MediaQuery.sizeOf(context).width * .72)
        .clamp(140.0, 420.0)
        .toDouble();
    return Scaffold(
      backgroundColor: AdminColors.side,
      body: DecoratedBox(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF14120D), AdminColors.side, Color(0xFF080807)],
          ),
        ),
        child: Center(
          child: TweenAnimationBuilder<double>(
            tween: Tween(begin: .75, end: 1),
            duration: const Duration(milliseconds: 850),
            curve: Curves.easeOutCubic,
            builder: (context, scale, child) => Opacity(
              opacity: scale,
              child: Transform.scale(scale: scale, child: child),
            ),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 32),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Image.asset(
                    'assets/images/indibeds-logo-01.png',
                    width: logoWidth,
                    height: logoWidth * .37,
                    fit: BoxFit.contain,
                  ),
                  const SizedBox(height: 24),
                  Container(
                    width: 44,
                    height: 2,
                    decoration: BoxDecoration(
                      color: AdminColors.gold,
                      borderRadius: BorderRadius.circular(2),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'ADMIN CONSOLE',
                    style: display(
                      11,
                      color: AdminColors.goldBright,
                    ).copyWith(letterSpacing: 2.5, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 30),
                  const SizedBox(
                    width: 22,
                    height: 22,
                    child: CircularProgressIndicator(
                      strokeWidth: 2,
                      color: AdminColors.gold,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({
    super.key,
    required this.api,
    required this.onSignedIn,
    this.initialEmail = '',
    this.initialPassword = '',
    this.initialRememberMe = false,
    this.initialError,
  });

  final AdminApi api;
  final VoidCallback onSignedIn;
  final String initialEmail;
  final String initialPassword;
  final bool initialRememberMe;
  final String? initialError;

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final email = TextEditingController();
  final password = TextEditingController();
  String? error;
  var busy = false;
  var rememberMe = false;

  @override
  void initState() {
    super.initState();
    email.text = widget.initialEmail;
    password.text = widget.initialPassword;
    rememberMe = widget.initialRememberMe;
    error = widget.initialError;
  }

  @override
  void dispose() {
    email.dispose();
    password.dispose();
    super.dispose();
  }

  Future<void> submit() async {
    setState(() {
      busy = true;
      error = null;
    });
    try {
      await widget.api.login(email.text.trim(), password.text);
      try {
        if (rememberMe) {
          await _credentialStorage.write(key: 'remember_admin', value: 'true');
          await _credentialStorage.write(
            key: 'admin_email',
            value: email.text.trim(),
          );
          await _credentialStorage.write(
            key: 'admin_password',
            value: password.text,
          );
        } else {
          await _credentialStorage.deleteAll();
        }
      } catch (_) {
        // Keep the signed-in session even if device storage is unavailable.
      }
      widget.onSignedIn();
    } catch (err) {
      setState(() => error = err.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final logoWidth = (MediaQuery.sizeOf(context).width - 96)
        .clamp(140.0, 250.0)
        .toDouble();
    return Scaffold(
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 420),
            child: Card(
              color: AdminColors.raised,
              elevation: 0,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(18),
                side: BorderSide(
                  color: AdminColors.gold.withValues(alpha: .45),
                ),
              ),
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Center(
                      child: Image.asset(
                        'assets/images/indibeds-logo-01.png',
                        width: logoWidth,
                        height: logoWidth * .37,
                        fit: BoxFit.contain,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Center(child: Text('Admin console', style: display(28))),
                    const SizedBox(height: 8),
                    const Center(
                      child: Text(
                        'Sign in to manage catalog, orders, and customers.',
                        style: TextStyle(
                          color: AdminColors.muted,
                          height: 1.45,
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),
                    const SizedBox(height: 18),
                    if (error != null) ...[
                      Text(
                        error!,
                        style: const TextStyle(color: AdminColors.danger),
                      ),
                      const SizedBox(height: 10),
                    ],
                    TextField(
                      controller: email,
                      keyboardType: TextInputType.emailAddress,
                      decoration: const InputDecoration(labelText: 'EMAIL'),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: password,
                      obscureText: true,
                      decoration: const InputDecoration(labelText: 'PASSWORD'),
                      onSubmitted: (_) => submit(),
                    ),
                    const SizedBox(height: 4),
                    CheckboxListTile(
                      contentPadding: EdgeInsets.zero,
                      controlAffinity: ListTileControlAffinity.leading,
                      activeColor: AdminColors.gold,
                      checkColor: AdminColors.side,
                      value: rememberMe,
                      onChanged: busy
                          ? null
                          : (value) =>
                                setState(() => rememberMe = value ?? false),
                      title: const Text(
                        'Remember me on this device',
                        style: TextStyle(color: AdminColors.ink, fontSize: 14),
                      ),
                    ),
                    const SizedBox(height: 16),
                    FilledButton(
                      style: FilledButton.styleFrom(
                        backgroundColor: AdminColors.gold,
                        foregroundColor: AdminColors.side,
                        minimumSize: const Size.fromHeight(46),
                      ),
                      onPressed: busy ? null : submit,
                      child: Text(busy ? 'Signing in…' : 'Sign in'),
                    ),
                    const SizedBox(height: 12),
                    const Text(
                      'Uses the same admin login as the website.',
                      style: TextStyle(color: AdminColors.soft, fontSize: 13),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
