import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_image_compress/flutter_image_compress.dart';
import 'package:indibeds_admin/api.dart';
import 'package:indibeds_admin/theme.dart';
import 'package:image_picker/image_picker.dart';

class OverviewPage extends StatelessWidget {
  const OverviewPage(this.api, {super.key});
  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    final logoWidth = (MediaQuery.sizeOf(context).width - 64)
        .clamp(180.0, 320.0)
        .toDouble();
    return FutureBuilder<List<int>>(
      future: _counts(),
      builder: (context, snapshot) {
        final counts = snapshot.data ?? const [0, 0, 0, 0];
        final loading = snapshot.connectionState != ConnectionState.done;
        return AdminPage(
          kicker: 'Workspace',
          title: 'Dashboard',
          lead:
              'Live store totals across products, categories, orders, and users.',
          error: snapshot.hasError ? snapshot.error.toString() : null,
          loading: loading,
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 680),
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: Container(
                      width: logoWidth,
                      height: logoWidth * .37,
                      padding: const EdgeInsets.symmetric(horizontal: 8),
                      decoration: BoxDecoration(
                        color: AdminColors.side,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(
                          color: AdminColors.gold.withValues(alpha: .4),
                        ),
                      ),
                      child: Image.asset(
                        'assets/images/indibeds-logo-01.png',
                        fit: BoxFit.contain,
                      ),
                    ),
                  ),
                  StatCard(
                    icon: Icons.inventory_2_rounded,
                    label: 'Products',
                    value: loading ? '…' : '${counts[0]}',
                    note: 'Catalog items',
                  ),
                  StatCard(
                    icon: Icons.category_rounded,
                    label: 'Categories',
                    value: loading ? '…' : '${counts[1]}',
                    note: 'Product collections',
                  ),
                  StatCard(
                    icon: Icons.receipt_long_rounded,
                    label: 'Orders',
                    value: loading ? '…' : '${counts[2]}',
                    note: 'Customer purchases',
                  ),
                  StatCard(
                    icon: Icons.groups_rounded,
                    label: 'Users',
                    value: loading ? '…' : '${counts[3]}',
                    note: 'Customer accounts',
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Future<List<int>> _counts() async {
    final results = await Future.wait([
      api.getList('/api/admin/products'),
      api.getList('/api/admin/categories?tree=1'),
      api.getList('/api/orders'),
      api.getList('/api/admin/users'),
    ]);
    return results.map((list) => list.length).toList();
  }
}

class PaymentsPage extends StatelessWidget {
  const PaymentsPage(this.api, {super.key});
  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return const PlaceholderPage(
      kicker: 'Commerce',
      title: 'Payment logs',
      note: 'COD and online payment records.',
    );
  }
}

class ShipPage extends StatelessWidget {
  const ShipPage(this.api, {super.key});
  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return const PlaceholderPage(
      kicker: 'Commerce',
      title: 'Ready to ship',
      note: 'Packed orders waiting for dispatch.',
    );
  }
}

class CouponsPage extends StatelessWidget {
  const CouponsPage(this.api, {super.key});
  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return const PlaceholderPage(
      kicker: 'Marketing',
      title: 'Coupons',
      note: 'Discount codes for the bag.',
    );
  }
}

class OffersPage extends StatelessWidget {
  const OffersPage(this.api, {super.key});
  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return const PlaceholderPage(
      kicker: 'Marketing',
      title: 'Offers',
      note: 'FOMO Sale and festival edits.',
    );
  }
}

class PlaceholderPage extends StatelessWidget {
  const PlaceholderPage({
    super.key,
    required this.kicker,
    required this.title,
    required this.note,
  });

  final String kicker;
  final String title;
  final String note;

  @override
  Widget build(BuildContext context) {
    return AdminPage(
      kicker: kicker,
      title: title,
      lead: note,
      child: const AdminPanel(
        title: 'Ready in the shell',
        body:
            'Navigation matches the website admin. Data tools for this section stay on the same chrome.',
      ),
    );
  }
}

class RemoteListPage extends StatefulWidget {
  const RemoteListPage({
    super.key,
    required this.api,
    required this.path,
    required this.kicker,
    required this.title,
    required this.lead,
    required this.titleOf,
    required this.subtitleOf,
    this.detailPathOf,
    this.detailKey,
    this.editorType,
    this.orderActions = false,
    this.userActions = false,
  });

  final AdminApi api;
  final String path;
  final String kicker;
  final String title;
  final String lead;
  final String Function(Map<String, dynamic> item) titleOf;
  final String Function(Map<String, dynamic> item) subtitleOf;
  final String? Function(Map<String, dynamic> item)? detailPathOf;
  final String? detailKey;
  final String? editorType;
  final bool orderActions;
  final bool userActions;

  @override
  State<RemoteListPage> createState() => _RemoteListPageState();
}

class _RemoteListPageState extends State<RemoteListPage> {
  late Future<List<dynamic>> _request;
  Timer? _poller;

  @override
  void initState() {
    super.initState();
    _request = widget.api.getList(widget.path);
    _startPolling();
  }

  void _startPolling() {
    _poller?.cancel();
    _poller = Timer.periodic(const Duration(seconds: 30), (_) {
      if (mounted) _refresh(silent: true);
    });
  }

  Future<void> _refresh({bool silent = false}) async {
    final request = widget.api.getList(widget.path);
    if (silent) {
      try {
        final rows = await request;
        if (mounted) setState(() => _request = Future.value(rows));
      } catch (_) {
        // Keep the latest successful data visible if a background refresh fails.
      }
    } else {
      setState(() => _request = request);
      try {
        await request;
      } catch (_) {
        // FutureBuilder displays the request error in the page.
      }
    }
  }

  Future<void> _toggleCustomer(Map<String, dynamic> row) async {
    final nextActive = row['isActive'] != true;
    try {
      await widget.api.patchMap('/api/admin/users', {
        'id': row['id'],
        'isActive': nextActive,
      }, key: 'data');
      if (!mounted) return;
      await _refresh();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            nextActive ? 'Customer activated.' : 'Customer deactivated.',
          ),
        ),
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(error.toString().replaceFirst('Exception: ', '')),
        ),
      );
    }
  }

  @override
  void didUpdateWidget(covariant RemoteListPage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.path != widget.path || oldWidget.api != widget.api) {
      _request = widget.api.getList(widget.path);
      _startPolling();
    }
  }

  @override
  void dispose() {
    _poller?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final api = widget.api;
    return FutureBuilder<List<dynamic>>(
      future: _request,
      builder: (context, snapshot) {
        final rows = (snapshot.data ?? const [])
            .whereType<Map>()
            .map((item) => item.map((key, value) => MapEntry('$key', value)))
            .toList();
        if (widget.editorType == 'category') {
          final names = <String, String>{
            for (final row in rows)
              if (row['id'] != null) '${row['id']}': '${row['name'] ?? ''}',
          };
          for (final row in rows) {
            final parentId = row['parentId'] ?? row['parent_id'];
            row['parentName'] = parentId == null
                ? ''
                : (names['$parentId'] ?? '');
            row['children'] = rows
                .where(
                  (candidate) =>
                      '${candidate['parentId'] ?? candidate['parent_id'] ?? ''}' ==
                      '${row['id']}',
                )
                .toList();
          }
        }
        return RefreshIndicator(
          onRefresh: _refresh,
          child: AdminPage(
            kicker: widget.kicker,
            title: widget.title,
            lead: widget.lead,
            loading: snapshot.connectionState != ConnectionState.done,
            error: snapshot.hasError
                ? snapshot.error.toString().replaceFirst('Exception: ', '')
                : null,
            child: AdminPanel(
              title: rows.isEmpty
                  ? 'Nothing here yet'
                  : '${rows.length} records',
              body: rows.isEmpty ? 'No records loaded.' : '',
              child: Column(
                children: [
                  if (widget.editorType != null)
                    Align(
                      alignment: Alignment.centerLeft,
                      child: FilledButton.icon(
                        onPressed: () async {
                          final saved = await _editCatalogRecord(
                            context,
                            api,
                            widget.editorType!,
                          );
                          if (saved && mounted) await _refresh();
                        },
                        icon: const Icon(Icons.add),
                        label: Text('Add ${widget.editorType}'),
                      ),
                    ),
                  for (final row in rows)
                    if (widget.userActions)
                      _CustomerListRow(
                        row: row,
                        onTap: () => _showRecord(
                          context,
                          api,
                          row,
                          widget.detailPathOf?.call(row),
                          widget.detailKey,
                          editorType: widget.editorType,
                          onUpdated: () {
                            if (mounted) _refresh();
                          },
                        ),
                        onToggle: () => _toggleCustomer(row),
                      )
                    else
                      ListTile(
                        contentPadding: widget.editorType == 'category'
                            ? const EdgeInsets.all(10)
                            : EdgeInsets.zero,
                        tileColor: widget.editorType == 'category'
                            ? AdminColors.paper
                            : null,
                        shape: widget.editorType == 'category'
                            ? RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(13),
                                side: const BorderSide(color: AdminColors.line),
                              )
                            : null,
                        leading:
                            (widget.editorType == 'product' ||
                                    widget.editorType == 'category') &&
                                adminText(row, ['image']).isNotEmpty
                            ? ClipRRect(
                                borderRadius: BorderRadius.circular(8),
                                child: Image.network(
                                  adminText(row, ['image']),
                                  width: 52,
                                  height: 52,
                                  fit: BoxFit.cover,
                                  errorBuilder: (_, _, _) => const SizedBox(
                                    width: 52,
                                    height: 52,
                                    child: Icon(Icons.broken_image_outlined),
                                  ),
                                ),
                              )
                            : null,
                        onTap: () => _showRecord(
                          context,
                          api,
                          row,
                          widget.detailPathOf?.call(row),
                          widget.detailKey,
                          editorType: widget.editorType,
                          onUpdated: () {
                            if (mounted) _refresh();
                          },
                        ),
                        title: Text(
                          widget.titleOf(row),
                          style: TextStyle(
                            fontWeight: FontWeight.w700,
                            fontSize: widget.editorType == 'category'
                                ? 16
                                : null,
                          ),
                        ),
                        subtitle: Text(
                          widget.subtitleOf(row),
                          maxLines: widget.editorType == 'category' ? 2 : null,
                          overflow: widget.editorType == 'category'
                              ? TextOverflow.ellipsis
                              : null,
                          style: const TextStyle(
                            color: AdminColors.soft,
                            fontSize: 13,
                          ),
                        ),
                        trailing: widget.editorType != null
                            ? Row(
                                mainAxisSize: MainAxisSize.min,
                                children: [
                                  IconButton(
                                    tooltip: 'Edit',
                                    icon: const Icon(Icons.edit_outlined),
                                    onPressed: () async {
                                      final saved = await _editCatalogRecord(
                                        context,
                                        api,
                                        widget.editorType!,
                                        record: row,
                                      );
                                      if (saved && mounted) await _refresh();
                                    },
                                  ),
                                  IconButton(
                                    tooltip: 'Delete',
                                    icon: const Icon(Icons.delete_outline),
                                    onPressed: () async {
                                      final confirmed = await showDialog<bool>(
                                        context: context,
                                        builder: (dialogContext) => AlertDialog(
                                          title: Text(
                                            'Delete ${widget.editorType}?',
                                          ),
                                          content: Text(
                                            'Delete ${widget.titleOf(row)}? This cannot be undone.',
                                          ),
                                          actions: [
                                            TextButton(
                                              onPressed: () => Navigator.pop(
                                                dialogContext,
                                                false,
                                              ),
                                              child: const Text('Cancel'),
                                            ),
                                            FilledButton(
                                              onPressed: () => Navigator.pop(
                                                dialogContext,
                                                true,
                                              ),
                                              child: const Text('Delete'),
                                            ),
                                          ],
                                        ),
                                      );
                                      if (confirmed != true) return;
                                      try {
                                        await api.delete(
                                          '/api/admin/${widget.editorType == 'product' ? 'products' : 'categories'}/${row['id']}',
                                        );
                                        if (mounted) await _refresh();
                                      } catch (error) {
                                        if (mounted)
                                          ScaffoldMessenger.of(
                                            context,
                                          ).showSnackBar(
                                            SnackBar(
                                              content: Text(
                                                error.toString().replaceFirst(
                                                  'Exception: ',
                                                  '',
                                                ),
                                              ),
                                            ),
                                          );
                                      }
                                    },
                                  ),
                                ],
                              )
                            : widget.orderActions
                            ? DropdownButton<String>(
                                value:
                                    const [
                                      'pending',
                                      'confirmed',
                                      'packed',
                                      'shipped',
                                      'delivered',
                                      'cancelled',
                                    ].contains('${row['status']}')
                                    ? '${row['status']}'
                                    : 'pending',
                                underline: const SizedBox.shrink(),
                                items:
                                    const [
                                          'pending',
                                          'confirmed',
                                          'packed',
                                          'shipped',
                                          'delivered',
                                          'cancelled',
                                        ]
                                        .map(
                                          (value) => DropdownMenuItem(
                                            value: value,
                                            child: Text(value),
                                          ),
                                        )
                                        .toList(),
                                onChanged: (value) async {
                                  if (value == null || value == row['status'])
                                    return;
                                  try {
                                    await api.patchMap(
                                      '/api/orders/${row['id']}',
                                      {'status': value},
                                      key: 'order',
                                    );
                                    if (context.mounted) await _refresh();
                                    if (context.mounted)
                                      ScaffoldMessenger.of(
                                        context,
                                      ).showSnackBar(
                                        const SnackBar(
                                          content: Text(
                                            'Order status updated.',
                                          ),
                                        ),
                                      );
                                  } catch (error) {
                                    if (context.mounted)
                                      ScaffoldMessenger.of(
                                        context,
                                      ).showSnackBar(
                                        SnackBar(
                                          content: Text(
                                            error.toString().replaceFirst(
                                              'Exception: ',
                                              '',
                                            ),
                                          ),
                                        ),
                                      );
                                  }
                                },
                              )
                            : widget.userActions
                            ? IconButton(
                                tooltip:
                                    '${row['isActive'] == true ? 'Deactivate' : 'Activate'} customer',
                                icon: Icon(
                                  row['isActive'] == true
                                      ? Icons.toggle_on
                                      : Icons.toggle_off,
                                  color: AdminColors.gold,
                                  size: 30,
                                ),
                                onPressed: () async {
                                  try {
                                    await api.patchMap('/api/admin/users', {
                                      'id': row['id'],
                                      'isActive': row['isActive'] != true,
                                    }, key: 'data');
                                    if (context.mounted) await _refresh();
                                    if (context.mounted)
                                      ScaffoldMessenger.of(
                                        context,
                                      ).showSnackBar(
                                        const SnackBar(
                                          content: Text(
                                            'Customer status updated.',
                                          ),
                                        ),
                                      );
                                  } catch (error) {
                                    if (context.mounted)
                                      ScaffoldMessenger.of(
                                        context,
                                      ).showSnackBar(
                                        SnackBar(
                                          content: Text(
                                            error.toString().replaceFirst(
                                              'Exception: ',
                                              '',
                                            ),
                                          ),
                                        ),
                                      );
                                  }
                                },
                              )
                            : const Icon(
                                Icons.chevron_right,
                                color: AdminColors.soft,
                              ),
                      ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _CustomerListRow extends StatelessWidget {
  const _CustomerListRow({
    required this.row,
    required this.onTap,
    required this.onToggle,
  });

  final Map<String, dynamic> row;
  final VoidCallback onTap;
  final VoidCallback onToggle;

  @override
  Widget build(BuildContext context) {
    final name = adminText(row, ['name']);
    final email = adminText(row, ['email']);
    final mobile = adminText(row, ['mobile', 'phone']);
    final userCode = row['userCode'] ?? row['user_code'];
    final isActive = row['isActive'] == true || row['is_active'] == true;
    final initials = name
        .trim()
        .split(RegExp(r'\s+'))
        .where((part) => part.isNotEmpty)
        .take(2)
        .map((part) => part.substring(0, 1).toUpperCase())
        .join();
    final badgeColor = isActive ? AdminColors.good : AdminColors.soft;

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      decoration: BoxDecoration(
        color: AdminColors.paper,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AdminColors.line),
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(14),
          child: Padding(
            padding: const EdgeInsets.fromLTRB(12, 13, 6, 13),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CircleAvatar(
                  radius: 23,
                  backgroundColor: AdminColors.gold.withValues(alpha: .16),
                  child: Text(
                    initials.isEmpty ? 'U' : initials,
                    style: const TextStyle(
                      color: AdminColors.goldBright,
                      fontWeight: FontWeight.w800,
                      fontSize: 14,
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(
                              name,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                color: AdminColors.ink,
                                fontSize: 15,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          if (userCode != null)
                            Container(
                              margin: const EdgeInsets.only(left: 6),
                              padding: const EdgeInsets.symmetric(
                                horizontal: 7,
                                vertical: 4,
                              ),
                              decoration: BoxDecoration(
                                color: AdminColors.surface,
                                borderRadius: BorderRadius.circular(7),
                              ),
                              child: Text(
                                '#${userCode.toString().padLeft(4, '0')}',
                                style: const TextStyle(
                                  color: AdminColors.goldBright,
                                  fontSize: 10,
                                  fontWeight: FontWeight.w700,
                                  letterSpacing: .4,
                                ),
                              ),
                            ),
                        ],
                      ),
                      const SizedBox(height: 5),
                      Row(
                        children: [
                          const Icon(
                            Icons.mail_outline_rounded,
                            size: 13,
                            color: AdminColors.soft,
                          ),
                          const SizedBox(width: 5),
                          Expanded(
                            child: Text(
                              email,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                color: AdminColors.muted,
                                fontSize: 12,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 7),
                      Wrap(
                        spacing: 12,
                        runSpacing: 6,
                        children: [
                          _CustomerMeta(
                            icon: Icons.phone_outlined,
                            text: mobile,
                          ),
                          _CustomerMeta(
                            icon: Icons.calendar_today_outlined,
                            text: _orderDate(
                              _orderValue(row, ['createdAt', 'created_at']),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 7),
                Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: badgeColor.withValues(alpha: .12),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(
                          color: badgeColor.withValues(alpha: .4),
                        ),
                      ),
                      child: Text(
                        isActive ? 'ACTIVE' : 'INACTIVE',
                        style: TextStyle(
                          color: badgeColor,
                          fontSize: 9,
                          fontWeight: FontWeight.w800,
                          letterSpacing: .5,
                        ),
                      ),
                    ),
                    IconButton(
                      tooltip: isActive
                          ? 'Deactivate customer'
                          : 'Activate customer',
                      onPressed: onToggle,
                      visualDensity: VisualDensity.compact,
                      icon: Icon(
                        isActive
                            ? Icons.toggle_on_rounded
                            : Icons.toggle_off_rounded,
                        color: isActive
                            ? AdminColors.goldBright
                            : AdminColors.soft,
                        size: 30,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _CustomerMeta extends StatelessWidget {
  const _CustomerMeta({required this.icon, required this.text});
  final IconData icon;
  final String text;

  @override
  Widget build(BuildContext context) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Icon(icon, size: 12, color: AdminColors.soft),
      const SizedBox(width: 4),
      Text(
        text,
        style: const TextStyle(color: AdminColors.muted, fontSize: 11),
      ),
    ],
  );
}

Future<bool> _editCatalogRecord(
  BuildContext context,
  AdminApi api,
  String type, {
  Map<String, dynamic>? record,
}) async {
  final isProduct = type == 'product';
  final isCategory = type == 'category';
  final endpoint = '/api/admin/${isProduct ? 'products' : 'categories'}';
  final categories = isProduct || isCategory
      ? await api
            .getList('/api/admin/categories')
            .catchError((_) => <dynamic>[])
      : <dynamic>[];
  if (!context.mounted) return false;
  final firstCategory = categories.isNotEmpty && categories.first is Map
      ? categories.first['id']?.toString()
      : null;
  final fields = <String, TextEditingController>{};
  void addField(String key, [String? fallback]) {
    fields[key] = TextEditingController(
      text: '${record?[key] ?? fallback ?? ''}',
    );
  }

  addField('name');
  addField('slug');
  addField('categoryId', firstCategory);
  addField('parentId');
  addField('price', '0');
  addField('compareAt', '0');
  addField('image');
  addField('hoverImage');
  addField('tag');
  addField('summary');
  addField('description');
  addField('includes');
  addField('fabric', 'cotton');
  addField('features', (record?['features'] as List?)?.join('\n'));
  addField(
    'sizes',
    (record?['sizes'] as List?)?.join(', ') ?? 'single, double, king',
  );
  addField('sizeDetail');
  addField('care');
  addField('eyebrow');
  addField('blurb');
  addField('lede');
  addField('sortOrder', '1');
  final imageUrls = <String>[];
  if (isProduct) {
    final savedImages = record?['images'];
    if (savedImages is List) {
      imageUrls.addAll(
        savedImages.whereType<String>().where((url) => url.isNotEmpty),
      );
    }
    final cover = record?['image'];
    if (cover is String && cover.isNotEmpty && !imageUrls.contains(cover)) {
      imageUrls.insert(0, cover);
    }
  }
  var uploadingImages = false;
  var uploadingCategoryImage = false;
  String? imageUploadError;
  var published = record?['published'] != false;

  Future<void> uploadProductImages(
    List<XFile> files,
    StateSetter updateDialog,
    BuildContext dialogContext,
  ) async {
    if (files.isEmpty) return;
    void update(VoidCallback change) {
      if (dialogContext.mounted) updateDialog(change);
    }

    update(() {
      uploadingImages = true;
      imageUploadError = null;
    });
    try {
      for (final file in files) {
        final original = await file.readAsBytes();
        final compressed = await _compressProductImage(original);
        final url = await api.uploadProductImage(compressed, 'product.jpg');
        update(() => imageUrls.add(url));
      }
    } catch (error) {
      update(() {
        imageUploadError = error.toString().replaceFirst('Exception: ', '');
      });
    } finally {
      update(() => uploadingImages = false);
    }
  }

  Future<void> uploadCategoryImage(
    String field,
    XFile? file,
    StateSetter updateDialog,
    BuildContext dialogContext,
  ) async {
    if (file == null) return;
    void update(VoidCallback change) {
      if (dialogContext.mounted) updateDialog(change);
    }

    update(() {
      uploadingCategoryImage = true;
      imageUploadError = null;
    });
    try {
      final original = await file.readAsBytes();
      final compressed = await _compressProductImage(original);
      final url = await api.uploadProductImage(
        compressed,
        'category.jpg',
        folder: 'categories',
      );
      update(() => fields[field]!.text = url);
    } catch (error) {
      update(() {
        imageUploadError = error.toString().replaceFirst('Exception: ', '');
      });
    } finally {
      update(() => uploadingCategoryImage = false);
    }
  }

  Widget categoryImageEditor(
    String field,
    String label,
    StateSetter updateDialog,
    BuildContext dialogContext,
  ) {
    final url = fields[field]!.text.trim();
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: AdminColors.paper,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AdminColors.line),
      ),
      child: Row(
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: url.startsWith('http')
                ? Image.network(
                    url,
                    width: 78,
                    height: 72,
                    fit: BoxFit.cover,
                    errorBuilder: (_, _, _) => SizedBox(
                      width: 78,
                      height: 72,
                      child: _categoryImageFallback(),
                    ),
                  )
                : SizedBox(
                    width: 78,
                    height: 72,
                    child: _categoryImageFallback(),
                  ),
          ),
          const SizedBox(width: 11),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 7),
                OutlinedButton.icon(
                  onPressed: uploadingCategoryImage
                      ? null
                      : () async {
                          final file = await ImagePicker().pickImage(
                            source: ImageSource.gallery,
                          );
                          if (!dialogContext.mounted) return;
                          await uploadCategoryImage(
                            field,
                            file,
                            updateDialog,
                            dialogContext,
                          );
                        },
                  icon: const Icon(Icons.photo_library_outlined, size: 16),
                  label: const Text('Upload image'),
                ),
              ],
            ),
          ),
          IconButton(
            tooltip: 'Take photo',
            onPressed: uploadingCategoryImage
                ? null
                : () async {
                    final file = await ImagePicker().pickImage(
                      source: ImageSource.camera,
                    );
                    if (!dialogContext.mounted) return;
                    await uploadCategoryImage(
                      field,
                      file,
                      updateDialog,
                      dialogContext,
                    );
                  },
            icon: const Icon(Icons.camera_alt_outlined),
          ),
        ],
      ),
    );
  }

  final saved = await showDialog<bool>(
    context: context,
    builder: (dialogContext) => StatefulBuilder(
      builder: (context, setDialogState) => AlertDialog(
        insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
        title: Text(
          '${record == null ? 'Add' : 'Edit'} $type',
          style: display(23),
        ),
        content: SizedBox(
          width: 480,
          child: ConstrainedBox(
            constraints: BoxConstraints(
              maxHeight:
                  (MediaQuery.sizeOf(context).height -
                          MediaQuery.viewInsetsOf(context).bottom -
                          190)
                      .clamp(160.0, MediaQuery.sizeOf(context).height * .76)
                      .toDouble(),
            ),
            child: SingleChildScrollView(
              keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  for (final key
                      in isProduct
                          ? [
                              'name',
                              'slug',
                              'categoryId',
                              'price',
                              'compareAt',
                              'tag',
                              'summary',
                              'description',
                              'includes',
                              'fabric',
                              'features',
                              'sizes',
                              'sizeDetail',
                              'care',
                            ]
                          : [
                              'name',
                              'slug',
                              'parentId',
                              'description',
                              'eyebrow',
                              'blurb',
                              'lede',
                              'sortOrder',
                            ])
                    Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: isProduct && key == 'categoryId'
                          ? DropdownButtonFormField<String>(
                              initialValue:
                                  categories.any(
                                    (item) =>
                                        item is Map &&
                                        '${item['id']}' == fields[key]!.text,
                                  )
                                  ? fields[key]!.text
                                  : firstCategory,
                              decoration: const InputDecoration(
                                labelText: 'Category',
                                border: OutlineInputBorder(),
                              ),
                              items: categories.whereType<Map>().map((item) {
                                final id = '${item['id']}';
                                return DropdownMenuItem(
                                  value: id,
                                  child: Text('${item['name'] ?? id}'),
                                );
                              }).toList(),
                              onChanged: (value) {
                                if (value != null) fields[key]!.text = value;
                              },
                            )
                          : isCategory && key == 'parentId'
                          ? DropdownButtonFormField<String>(
                              initialValue:
                                  categories.any(
                                    (item) =>
                                        item is Map &&
                                        '${item['id']}' == fields[key]!.text &&
                                        (item['parentId'] ??
                                                item['parent_id']) ==
                                            null,
                                  )
                                  ? fields[key]!.text
                                  : '',
                              decoration: const InputDecoration(
                                labelText: 'Parent collection',
                                border: OutlineInputBorder(),
                              ),
                              items: [
                                const DropdownMenuItem(
                                  value: '',
                                  child: Text('Top-level category'),
                                ),
                                ...categories
                                    .whereType<Map>()
                                    .where(
                                      (item) =>
                                          (item['parentId'] ??
                                                  item['parent_id']) ==
                                              null &&
                                          '${item['id']}' != '${record?['id']}',
                                    )
                                    .map((item) {
                                      final id = '${item['id']}';
                                      return DropdownMenuItem(
                                        value: id,
                                        child: Text('${item['name'] ?? id}'),
                                      );
                                    }),
                              ],
                              onChanged: (value) {
                                if (value != null) fields[key]!.text = value;
                              },
                            )
                          : isProduct && key == 'fabric'
                          ? DropdownButtonFormField<String>(
                              initialValue:
                                  const [
                                    'cotton',
                                    'satin',
                                    'linen',
                                    'microfiber',
                                    'flannel',
                                    'kids',
                                  ].contains(fields[key]!.text)
                                  ? fields[key]!.text
                                  : 'cotton',
                              decoration: const InputDecoration(
                                labelText: 'Fabric',
                                border: OutlineInputBorder(),
                              ),
                              items:
                                  const [
                                        'cotton',
                                        'satin',
                                        'linen',
                                        'microfiber',
                                        'flannel',
                                        'kids',
                                      ]
                                      .map(
                                        (value) => DropdownMenuItem(
                                          value: value,
                                          child: Text(value),
                                        ),
                                      )
                                      .toList(),
                              onChanged: (value) {
                                if (value != null) fields[key]!.text = value;
                              },
                            )
                          : TextField(
                              controller: fields[key],
                              keyboardType:
                                  [
                                    'price',
                                    'compareAt',
                                    'sortOrder',
                                  ].contains(key)
                                  ? TextInputType.number
                                  : TextInputType.text,
                              minLines:
                                  [
                                    'description',
                                    'summary',
                                    'lede',
                                    'features',
                                  ].contains(key)
                                  ? 2
                                  : 1,
                              maxLines:
                                  [
                                    'description',
                                    'summary',
                                    'lede',
                                    'features',
                                  ].contains(key)
                                  ? 4
                                  : 1,
                              decoration: InputDecoration(
                                labelText: _label(key),
                                border: const OutlineInputBorder(),
                              ),
                            ),
                    ),
                  if (isCategory) ...[
                    const Align(
                      alignment: Alignment.centerLeft,
                      child: Padding(
                        padding: EdgeInsets.only(bottom: 8),
                        child: Text(
                          'Category imagery',
                          style: TextStyle(fontWeight: FontWeight.w700),
                        ),
                      ),
                    ),
                    categoryImageEditor(
                      'image',
                      'Storefront image',
                      setDialogState,
                      dialogContext,
                    ),
                    categoryImageEditor(
                      'hoverImage',
                      'Hover image',
                      setDialogState,
                      dialogContext,
                    ),
                    if (imageUploadError != null)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: Align(
                          alignment: Alignment.centerLeft,
                          child: Text(
                            imageUploadError!,
                            style: const TextStyle(color: AdminColors.danger),
                          ),
                        ),
                      ),
                    if (uploadingCategoryImage)
                      const Padding(
                        padding: EdgeInsets.only(bottom: 10),
                        child: LinearProgressIndicator(minHeight: 2),
                      ),
                  ],
                  if (isProduct) ...[
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        'Product images (${imageUrls.length})',
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                    ),
                    const SizedBox(height: 8),
                    if (imageUrls.isNotEmpty)
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          for (var i = 0; i < imageUrls.length; i++)
                            SizedBox(
                              width: 96,
                              child: Column(
                                children: [
                                  Stack(
                                    children: [
                                      ClipRRect(
                                        borderRadius: BorderRadius.circular(8),
                                        child: Image.network(
                                          imageUrls[i],
                                          width: 92,
                                          height: 92,
                                          fit: BoxFit.cover,
                                          errorBuilder: (_, _, _) => Container(
                                            width: 92,
                                            height: 92,
                                            color: AdminColors.surface,
                                            child: const Icon(
                                              Icons.broken_image_outlined,
                                              color: AdminColors.gold,
                                            ),
                                          ),
                                        ),
                                      ),
                                      Positioned(
                                        right: 0,
                                        top: 0,
                                        child: IconButton.filledTonal(
                                          visualDensity: VisualDensity.compact,
                                          onPressed: uploadingImages
                                              ? null
                                              : () => setDialogState(
                                                  () => imageUrls.removeAt(i),
                                                ),
                                          icon: const Icon(
                                            Icons.close,
                                            size: 16,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                  TextButton.icon(
                                    onPressed: i == 0 || uploadingImages
                                        ? null
                                        : () => setDialogState(() {
                                            final image = imageUrls.removeAt(i);
                                            imageUrls.insert(0, image);
                                          }),
                                    icon: Icon(
                                      i == 0 ? Icons.star : Icons.star_border,
                                    ),
                                    label: Text(
                                      i == 0 ? 'Cover' : 'Make cover',
                                    ),
                                  ),
                                ],
                              ),
                            ),
                        ],
                      ),
                    if (imageUploadError != null)
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                          imageUploadError!,
                          style: const TextStyle(color: AdminColors.danger),
                        ),
                      ),
                    Row(
                      children: [
                        Expanded(
                          child: OutlinedButton.icon(
                            onPressed: uploadingImages
                                ? null
                                : () async {
                                    final files = await ImagePicker()
                                        .pickMultiImage();
                                    if (!dialogContext.mounted) return;
                                    await uploadProductImages(
                                      files,
                                      setDialogState,
                                      dialogContext,
                                    );
                                  },
                            icon: const Icon(Icons.photo_library_outlined),
                            label: const Text('Choose images'),
                          ),
                        ),
                        const SizedBox(width: 8),
                        IconButton.outlined(
                          tooltip: 'Take a photo',
                          onPressed: uploadingImages
                              ? null
                              : () async {
                                  final file = await ImagePicker().pickImage(
                                    source: ImageSource.camera,
                                  );
                                  if (!dialogContext.mounted) return;
                                  await uploadProductImages(
                                    file == null ? [] : [file],
                                    setDialogState,
                                    dialogContext,
                                  );
                                },
                          icon: const Icon(Icons.camera_alt_outlined),
                        ),
                      ],
                    ),
                    if (uploadingImages)
                      const LinearProgressIndicator(minHeight: 2),
                    const Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        'Images are resized and compressed before upload (50 KB max each).',
                        style: TextStyle(fontSize: 12, color: AdminColors.soft),
                      ),
                    ),
                    const SizedBox(height: 12),
                  ],
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('Published'),
                    value: published,
                    onChanged: (value) =>
                        setDialogState(() => published = value),
                  ),
                ],
              ),
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: uploadingImages || uploadingCategoryImage
                ? null
                : () => Navigator.pop(dialogContext, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: uploadingImages || uploadingCategoryImage
                ? null
                : () async {
                    final name = fields['name']!.text.trim();
                    final categoryId = fields['categoryId']!.text.trim();
                    final price = double.tryParse(fields['price']!.text.trim());
                    if (name.isEmpty ||
                        (isProduct && (categoryId.isEmpty || price == null))) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(
                          content: Text(
                            'Enter a name, and complete the required product fields.',
                          ),
                        ),
                      );
                      return;
                    }
                    final payload = <String, dynamic>{...?record};
                    for (final key in fields.keys) {
                      if (fields[key]!.text.trim().isNotEmpty)
                        payload[key] = fields[key]!.text.trim();
                    }
                    payload['name'] = name;
                    payload['published'] = published;
                    if (isProduct) {
                      payload['categoryId'] = categoryId;
                      payload['price'] = price;
                      payload['compareAt'] =
                          double.tryParse(fields['compareAt']!.text) ?? 0;
                      payload['images'] = imageUrls;
                      payload['image'] = imageUrls.isEmpty
                          ? ''
                          : imageUrls.first;
                      payload['fabric'] = fields['fabric']!.text;
                      payload['features'] = fields['features']!.text
                          .split('\n')
                          .map((value) => value.trim())
                          .where((value) => value.isNotEmpty)
                          .toList();
                      payload['sizes'] = fields['sizes']!.text
                          .split(',')
                          .map((value) => value.trim())
                          .where((value) => value.isNotEmpty)
                          .toList();
                      payload['sizeDetail'] = fields['sizeDetail']!.text.trim();
                      payload['care'] = fields['care']!.text.trim();
                      payload['colors'] = record?['colors'] ?? <dynamic>[];
                    } else {
                      payload['sortOrder'] =
                          int.tryParse(fields['sortOrder']!.text) ?? 1;
                      payload['parentId'] =
                          fields['parentId']!.text.trim().isEmpty
                          ? null
                          : fields['parentId']!.text.trim();
                      payload['image'] = fields['image']!.text.trim();
                      payload['hoverImage'] =
                          fields['hoverImage']!.text.trim().isEmpty
                          ? fields['image']!.text.trim()
                          : fields['hoverImage']!.text.trim();
                    }
                    try {
                      if (record == null) {
                        await api.postMap(endpoint, payload, key: 'data');
                      } else {
                        await api.patchMap(
                          '$endpoint/${record['id']}',
                          payload,
                          key: 'data',
                        );
                      }
                      if (dialogContext.mounted)
                        Navigator.pop(dialogContext, true);
                    } catch (error) {
                      if (dialogContext.mounted)
                        ScaffoldMessenger.of(dialogContext).showSnackBar(
                          SnackBar(
                            content: Text(
                              error.toString().replaceFirst('Exception: ', ''),
                            ),
                          ),
                        );
                    }
                  },
            child: const Text('Save'),
          ),
        ],
      ),
    ),
  );
  for (final controller in fields.values) {
    controller.dispose();
  }
  return saved == true;
}

Future<Uint8List> _compressProductImage(Uint8List original) async {
  const limit = 50 * 1024;
  for (final edge in [1280, 960, 720, 560, 420, 320, 240]) {
    for (final quality in [82, 70, 58, 48, 38, 28, 20]) {
      final bytes = await FlutterImageCompress.compressWithList(
        original,
        minWidth: edge,
        minHeight: edge,
        quality: quality,
        format: CompressFormat.jpeg,
      );
      if (bytes.length <= limit) return bytes;
    }
  }
  throw Exception(
    'Could not compress this image below 50 KB. Choose another image.',
  );
}

Future<void> _showRecord(
  BuildContext context,
  AdminApi api,
  Map<String, dynamic> row,
  String? path,
  String? key, {
  String? editorType,
  VoidCallback? onUpdated,
}) async {
  var record = row;
  String? error;
  if (path != null && !path.endsWith('/null')) {
    try {
      final latest = await api.getMap(path, key: key);
      record = editorType == 'category' ? {...row, ...latest} : latest;
    } catch (err) {
      error = err.toString().replaceFirst('Exception: ', '');
    }
  }
  if (!context.mounted) return;
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor:
        editorType == 'product' || editorType == 'category' || key == 'order'
        ? AdminColors.side
        : AdminColors.raised,
    showDragHandle:
        editorType != 'product' && editorType != 'category' && key != 'order',
    builder: (sheetContext) => editorType == 'product'
        ? _ProductDetailSheet(
            api: api,
            record: record,
            error: error,
            onUpdated: onUpdated,
          )
        : editorType == 'category'
        ? _CategoryDetailSheet(
            api: api,
            record: record,
            error: error,
            onUpdated: onUpdated,
          )
        : key == 'order'
        ? _OrderDetailSheet(record: record, error: error)
        : SafeArea(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(20, 8, 20, 24),
              child: ConstrainedBox(
                constraints: BoxConstraints(
                  maxHeight: MediaQuery.sizeOf(sheetContext).height * .75,
                ),
                child: ListView(
                  shrinkWrap: true,
                  children: [
                    Text(
                      adminText(row, [
                        'name',
                        'orderCode',
                        'order_code',
                        'email',
                        'slug',
                      ]),
                      style: display(22),
                    ),
                    if (error != null)
                      Padding(
                        padding: const EdgeInsets.only(top: 12),
                        child: Text(
                          'Could not load latest details: $error',
                          style: const TextStyle(color: AdminColors.danger),
                        ),
                      ),
                    const SizedBox(height: 12),
                    for (final entry in record.entries)
                      if (entry.value != null && entry.key != 'children')
                        Padding(
                          padding: const EdgeInsets.symmetric(vertical: 7),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                _label(entry.key),
                                style: const TextStyle(
                                  color: AdminColors.soft,
                                  fontSize: 12,
                                ),
                              ),
                              const SizedBox(height: 3),
                              Text(
                                entry.value is Map || entry.value is List
                                    ? const JsonEncoder.withIndent(
                                        '  ',
                                      ).convert(entry.value)
                                    : '${entry.value}',
                                style: const TextStyle(height: 1.35),
                              ),
                            ],
                          ),
                        ),
                  ],
                ),
              ),
            ),
          ),
  );
}

class _CategoryDetailSheet extends StatelessWidget {
  const _CategoryDetailSheet({
    required this.api,
    required this.record,
    required this.error,
    this.onUpdated,
  });

  final AdminApi api;
  final Map<String, dynamic> record;
  final String? error;
  final VoidCallback? onUpdated;

  @override
  Widget build(BuildContext context) {
    final name = adminText(record, ['name']);
    final image = adminText(record, ['image']);
    final hoverImage = adminText(record, ['hoverImage', 'hover_image']);
    final children = record['children'] is List
        ? record['children'] as List
        : const <dynamic>[];
    final parentName = adminText(record, ['parentName']);

    return SafeArea(
      child: ConstrainedBox(
        constraints: BoxConstraints(
          maxHeight: MediaQuery.sizeOf(context).height * .94,
        ),
        child: Column(
          children: [
            Container(
              width: 38,
              height: 4,
              margin: const EdgeInsets.only(top: 10, bottom: 14),
              decoration: BoxDecoration(
                color: AdminColors.gold,
                borderRadius: BorderRadius.circular(9),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 0, 12, 14),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('CATEGORY DETAILS', style: _orderKicker),
                        const SizedBox(height: 4),
                        Text(name, style: display(24)),
                        const SizedBox(height: 3),
                        Text(
                          adminText(record, ['slug']),
                          style: const TextStyle(
                            color: AdminColors.muted,
                            fontSize: 12,
                          ),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    tooltip: 'Close category details',
                    onPressed: () => Navigator.pop(context),
                    icon: const Icon(Icons.close_rounded),
                  ),
                ],
              ),
            ),
            const Divider(height: 1, color: AdminColors.line),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 14, 16, 24),
                children: [
                  if (error != null) ...[
                    _OrderCard(
                      title: 'Latest category data',
                      icon: Icons.info_outline_rounded,
                      child: Text('Showing available category data. $error'),
                    ),
                    const SizedBox(height: 12),
                  ],
                  Row(
                    children: [
                      Expanded(
                        child: _CategoryImagePreview(
                          label: 'Storefront image',
                          url: image,
                        ),
                      ),
                      if (hoverImage.isNotEmpty) ...[
                        const SizedBox(width: 10),
                        Expanded(
                          child: _CategoryImagePreview(
                            label: 'Hover image',
                            url: hoverImage,
                          ),
                        ),
                      ],
                    ],
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Collection setup',
                    icon: Icons.account_tree_outlined,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Category ID',
                          _orderText(record, ['id']),
                        ),
                        _OrderDataRow('Slug', _orderText(record, ['slug'])),
                        _OrderDataRow(
                          'Parent',
                          parentName == '—' ? 'Top-level category' : parentName,
                        ),
                        _OrderDataRow(
                          'Display order',
                          _orderText(record, ['sortOrder', 'sort_order']),
                        ),
                        _OrderDataRow(
                          'Visibility',
                          record['published'] == true ? 'Published' : 'Hidden',
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Storefront copy',
                    icon: Icons.short_text_rounded,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Eyebrow',
                          _orderText(record, ['eyebrow']),
                        ),
                        _OrderDataRow(
                          'Description',
                          _orderText(record, ['description']),
                        ),
                        _OrderDataRow('Blurb', _orderText(record, ['blurb'])),
                        _OrderDataRow(
                          'Lede',
                          _orderText(record, ['lede']),
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Subcategories · ${children.length}',
                    icon: Icons.folder_open_outlined,
                    child: children.isEmpty
                        ? const Text('No subcategories under this collection.')
                        : Column(
                            children: [
                              for (var i = 0; i < children.length; i++)
                                _CategoryChildRow(
                                  child: children[i],
                                  last: i == children.length - 1,
                                ),
                            ],
                          ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Record history',
                    icon: Icons.history_rounded,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Created',
                          _orderDate(
                            _orderValue(record, ['createdAt', 'created_at']),
                          ),
                        ),
                        _OrderDataRow(
                          'Last updated',
                          _orderDate(
                            _orderValue(record, ['updatedAt', 'updated_at']),
                          ),
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  FilledButton.icon(
                    onPressed: () async {
                      final saved = await _editCatalogRecord(
                        context,
                        api,
                        'category',
                        record: record,
                      );
                      if (!context.mounted || !saved) return;
                      Navigator.pop(context);
                      onUpdated?.call();
                    },
                    icon: const Icon(Icons.edit_outlined),
                    label: const Text('Edit category'),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _CategoryImagePreview extends StatelessWidget {
  const _CategoryImagePreview({required this.label, required this.url});
  final String label;
  final String url;

  @override
  Widget build(BuildContext context) => Container(
    decoration: BoxDecoration(
      color: AdminColors.raised,
      borderRadius: BorderRadius.circular(14),
      border: Border.all(color: AdminColors.line),
    ),
    clipBehavior: Clip.antiAlias,
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        AspectRatio(
          aspectRatio: 1.55,
          child: url.startsWith('http')
              ? Image.network(
                  url,
                  fit: BoxFit.cover,
                  errorBuilder: (_, _, _) => _categoryImageFallback(),
                )
              : _categoryImageFallback(),
        ),
        Padding(
          padding: const EdgeInsets.all(9),
          child: Text(
            label,
            style: const TextStyle(
              color: AdminColors.muted,
              fontSize: 11,
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
      ],
    ),
  );
}

Widget _categoryImageFallback() => Container(
  color: AdminColors.surface,
  alignment: Alignment.center,
  child: const Icon(Icons.image_outlined, color: AdminColors.gold, size: 30),
);

class _CategoryChildRow extends StatelessWidget {
  const _CategoryChildRow({required this.child, required this.last});
  final dynamic child;
  final bool last;

  @override
  Widget build(BuildContext context) {
    final Map<String, dynamic> data = child is Map
        ? Map<String, dynamic>.from(child as Map)
        : <String, dynamic>{};
    return Container(
      padding: EdgeInsets.only(bottom: last ? 0 : 10),
      margin: EdgeInsets.only(bottom: last ? 0 : 10),
      decoration: BoxDecoration(
        border: last
            ? null
            : const Border(bottom: BorderSide(color: AdminColors.line)),
      ),
      child: Row(
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(7),
            child: adminText(data, ['image']) == '—'
                ? SizedBox(
                    width: 42,
                    height: 42,
                    child: _categoryImageFallback(),
                  )
                : Image.network(
                    adminText(data, ['image']),
                    width: 42,
                    height: 42,
                    fit: BoxFit.cover,
                    errorBuilder: (_, _, _) => SizedBox(
                      width: 42,
                      height: 42,
                      child: _categoryImageFallback(),
                    ),
                  ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${data['name'] ?? 'Subcategory'}',
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 3),
                Text(
                  '${data['slug'] ?? '—'}',
                  style: const TextStyle(
                    color: AdminColors.muted,
                    fontSize: 11,
                  ),
                ),
              ],
            ),
          ),
          Text(
            data['published'] == true ? 'PUBLISHED' : 'HIDDEN',
            style: TextStyle(
              color: data['published'] == true
                  ? AdminColors.good
                  : AdminColors.soft,
              fontSize: 9,
              fontWeight: FontWeight.w800,
            ),
          ),
        ],
      ),
    );
  }
}

class _OrderDetailSheet extends StatelessWidget {
  const _OrderDetailSheet({required this.record, required this.error});

  final Map<String, dynamic> record;
  final String? error;

  @override
  Widget build(BuildContext context) {
    final name = _orderValue(record, ['firstName', 'first_name', 'name']);
    final surname = _orderValue(record, ['lastName', 'last_name']);
    final customer = [
      name,
      surname,
    ].where((part) => part != null && '$part'.trim().isNotEmpty).join(' ');
    final code = _orderValue(record, ['orderCode', 'order_code']) ?? 'Order';
    final itemData = _orderValue(record, [
      'items',
      'orderItems',
      'order_items',
    ]);
    final items = itemData is List ? itemData : const <dynamic>[];
    final known = <String>{
      'id',
      'orderCode',
      'order_code',
      'status',
      'paymentStatus',
      'payment_status',
      'paymentMethod',
      'payment_method',
      'paymentChannel',
      'payment_channel',
      'paymentLabel',
      'payment_label',
      'razorpayOrderId',
      'razorpay_order_id',
      'razorpayPaymentId',
      'razorpay_payment_id',
      'razorpaySignature',
      'razorpay_signature',
      'subtotal',
      'shipping',
      'total',
      'promo',
      'firstName',
      'first_name',
      'lastName',
      'last_name',
      'name',
      'email',
      'phone',
      'address',
      'landmark',
      'country',
      'state',
      'city',
      'pincode',
      'createdAt',
      'created_at',
      'items',
      'orderItems',
      'order_items',
    };
    final extra = record.entries
        .where((entry) => !known.contains(entry.key) && entry.value != null)
        .toList();

    return SafeArea(
      child: ConstrainedBox(
        constraints: BoxConstraints(
          maxHeight: MediaQuery.sizeOf(context).height * .92,
        ),
        child: Column(
          children: [
            Container(
              width: 38,
              height: 4,
              margin: const EdgeInsets.only(top: 10, bottom: 14),
              decoration: BoxDecoration(
                color: AdminColors.gold,
                borderRadius: BorderRadius.circular(9),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 0, 12, 14),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('ORDER DETAILS', style: _orderKicker),
                        const SizedBox(height: 4),
                        Text('$code', style: display(25)),
                      ],
                    ),
                  ),
                  _OrderBadge(
                    text: '${_orderValue(record, ['status']) ?? 'Pending'}',
                  ),
                  IconButton(
                    tooltip: 'Close order details',
                    onPressed: () => Navigator.pop(context),
                    icon: const Icon(Icons.close_rounded),
                  ),
                ],
              ),
            ),
            const Divider(height: 1, color: AdminColors.line),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 14, 16, 28),
                children: [
                  if (error != null) ...[
                    _OrderCard(
                      title: 'Latest order data',
                      icon: Icons.info_outline_rounded,
                      child: Text('Showing available order data. $error'),
                    ),
                    const SizedBox(height: 12),
                  ],
                  _OrderCard(
                    title: 'Customer',
                    icon: Icons.person_outline_rounded,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Name',
                          customer.isEmpty ? '—' : customer,
                        ),
                        _OrderDataRow('Email', _orderText(record, ['email'])),
                        _OrderDataRow('Phone', _orderText(record, ['phone'])),
                        _OrderDataRow(
                          'Order placed',
                          _orderDate(
                            _orderValue(record, ['createdAt', 'created_at']),
                          ),
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Delivery address',
                    icon: Icons.location_on_outlined,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Address',
                          _orderText(record, ['address']),
                        ),
                        _OrderDataRow(
                          'Landmark',
                          _orderText(record, ['landmark']),
                        ),
                        _OrderDataRow('City', _orderText(record, ['city'])),
                        _OrderDataRow('State', _orderText(record, ['state'])),
                        _OrderDataRow(
                          'PIN code',
                          _orderText(record, ['pincode', 'pinCode', 'zipCode']),
                        ),
                        _OrderDataRow(
                          'Country',
                          _orderText(record, ['country']),
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Items · ${items.length}',
                    icon: Icons.inventory_2_outlined,
                    child: items.isEmpty
                        ? const Text(
                            'No item details were returned for this order.',
                          )
                        : Column(
                            children: [
                              for (var i = 0; i < items.length; i++)
                                _OrderItemTile(
                                  item: items[i],
                                  last: i == items.length - 1,
                                ),
                            ],
                          ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Payment & fulfilment',
                    icon: Icons.account_balance_wallet_outlined,
                    child: Column(
                      children: [
                        _OrderDataRow('Order ID', _orderText(record, ['id'])),
                        _OrderDataRow(
                          'Order status',
                          _orderText(record, ['status']),
                        ),
                        _OrderDataRow(
                          'Payment status',
                          _orderText(record, [
                            'paymentStatus',
                            'payment_status',
                          ]),
                        ),
                        _OrderDataRow(
                          'Payment method',
                          _orderText(record, [
                            'paymentMethod',
                            'payment_method',
                          ]),
                        ),
                        _OrderDataRow(
                          'Payment channel',
                          _orderText(record, [
                            'paymentChannel',
                            'payment_channel',
                          ]),
                        ),
                        _OrderDataRow(
                          'Payment label',
                          _orderText(record, ['paymentLabel', 'payment_label']),
                        ),
                        _OrderDataRow(
                          'Razorpay order ID',
                          _orderText(record, [
                            'razorpayOrderId',
                            'razorpay_order_id',
                          ]),
                        ),
                        _OrderDataRow(
                          'Razorpay payment ID',
                          _orderText(record, [
                            'razorpayPaymentId',
                            'razorpay_payment_id',
                          ]),
                        ),
                        _OrderDataRow(
                          'Payment signature',
                          _orderText(record, [
                            'razorpaySignature',
                            'razorpay_signature',
                          ]),
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  _OrderCard(
                    title: 'Price summary',
                    icon: Icons.receipt_long_outlined,
                    child: Column(
                      children: [
                        _OrderDataRow(
                          'Subtotal',
                          _orderMoney(_orderValue(record, ['subtotal'])),
                        ),
                        _OrderDataRow(
                          'Shipping',
                          _orderMoney(_orderValue(record, ['shipping'])),
                        ),
                        _OrderDataRow(
                          'Promo code',
                          _orderText(record, ['promo']),
                        ),
                        const Divider(color: AdminColors.line, height: 18),
                        _OrderDataRow(
                          'Total',
                          _orderMoney(_orderValue(record, ['total'])),
                          strong: true,
                          last: true,
                        ),
                      ],
                    ),
                  ),
                  if (extra.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    _OrderCard(
                      title: 'Additional order data',
                      icon: Icons.notes_rounded,
                      child: Column(
                        children: [
                          for (var i = 0; i < extra.length; i++)
                            _OrderDataRow(
                              _label(extra[i].key),
                              _orderFormat(extra[i].value),
                              last: i == extra.length - 1,
                            ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

const _orderKicker = TextStyle(
  color: AdminColors.goldBright,
  fontSize: 10,
  letterSpacing: 1.6,
  fontWeight: FontWeight.w800,
);

dynamic _orderValue(Map<String, dynamic> record, List<String> keys) {
  for (final key in keys) {
    final value = record[key];
    if (value != null && '$value'.trim().isNotEmpty) return value;
  }
  return null;
}

String _orderText(Map<String, dynamic> record, List<String> keys) =>
    _orderFormat(_orderValue(record, keys));

String _orderFormat(dynamic value) {
  if (value == null || '$value'.trim().isEmpty) return '—';
  if (value is Map || value is List) {
    return const JsonEncoder.withIndent('  ').convert(value);
  }
  return '$value';
}

String _orderMoney(dynamic value) {
  if (value == null || '$value'.trim().isEmpty) return '—';
  final amount = num.tryParse('$value');
  return amount == null ? '$value' : '₹${amount.toStringAsFixed(2)}';
}

String _orderDate(dynamic value) {
  if (value == null || '$value'.trim().isEmpty) return '—';
  final parsed = DateTime.tryParse('$value')?.toLocal();
  if (parsed == null) return '$value';
  final date =
      '${parsed.day.toString().padLeft(2, '0')}/${parsed.month.toString().padLeft(2, '0')}/${parsed.year}';
  final time =
      '${parsed.hour.toString().padLeft(2, '0')}:${parsed.minute.toString().padLeft(2, '0')}';
  return '$date · $time';
}

class _OrderCard extends StatelessWidget {
  const _OrderCard({
    required this.title,
    required this.icon,
    required this.child,
  });
  final String title;
  final IconData icon;
  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(15),
    decoration: BoxDecoration(
      color: AdminColors.raised,
      borderRadius: BorderRadius.circular(15),
      border: Border.all(color: AdminColors.line),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Icon(icon, size: 18, color: AdminColors.goldBright),
            const SizedBox(width: 9),
            Text(
              title,
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
            ),
          ],
        ),
        const SizedBox(height: 12),
        child,
      ],
    ),
  );
}

class _OrderDataRow extends StatelessWidget {
  const _OrderDataRow(
    this.label,
    this.value, {
    this.last = false,
    this.strong = false,
  });
  final String label;
  final String value;
  final bool last;
  final bool strong;

  @override
  Widget build(BuildContext context) => Padding(
    padding: EdgeInsets.only(bottom: last ? 0 : 10),
    child: Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SizedBox(
          width: 122,
          child: Text(
            label,
            style: const TextStyle(color: AdminColors.muted, fontSize: 12),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: Text(
            value,
            textAlign: TextAlign.right,
            style: TextStyle(
              color: strong ? AdminColors.goldBright : AdminColors.ink,
              fontSize: strong ? 16 : 13,
              fontWeight: strong ? FontWeight.w800 : FontWeight.w500,
              height: 1.35,
            ),
          ),
        ),
      ],
    ),
  );
}

class _OrderBadge extends StatelessWidget {
  const _OrderBadge({required this.text});
  final String text;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
    decoration: BoxDecoration(
      color: AdminColors.gold.withValues(alpha: .14),
      borderRadius: BorderRadius.circular(30),
      border: Border.all(color: AdminColors.gold.withValues(alpha: .42)),
    ),
    child: Text(
      text,
      style: const TextStyle(
        color: AdminColors.goldBright,
        fontSize: 11,
        fontWeight: FontWeight.w700,
      ),
    ),
  );
}

class _OrderItemTile extends StatelessWidget {
  const _OrderItemTile({required this.item, required this.last});
  final dynamic item;
  final bool last;

  @override
  Widget build(BuildContext context) {
    final data = item is Map
        ? Map<String, dynamic>.from(item as Map)
        : <String, dynamic>{};
    final image = _orderValue(data, ['image', 'imageUrl', 'image_url']);
    final title =
        _orderValue(data, ['productName', 'product_name', 'name']) ?? 'Item';
    final qty = _orderValue(data, ['qty', 'quantity']) ?? 1;
    final variants = [
      if (_orderValue(data, ['sizeLabel', 'size_label', 'size']) != null)
        'Size ${_orderValue(data, ['sizeLabel', 'size_label', 'size'])}',
      if (_orderValue(data, ['colorName', 'color_name', 'color']) != null)
        'Color ${_orderValue(data, ['colorName', 'color_name', 'color'])}',
      'Qty $qty',
    ].join(' · ');
    final itemId = _orderValue(data, ['id']);
    final productId = _orderValue(data, ['productId', 'product_id']);
    final amount = _orderMoney(
      _orderValue(data, ['lineTotal', 'line_total', 'total']),
    );
    return Container(
      padding: EdgeInsets.only(bottom: last ? 0 : 12, top: last ? 0 : 2),
      margin: EdgeInsets.only(bottom: last ? 0 : 12),
      decoration: BoxDecoration(
        border: last
            ? null
            : const Border(bottom: BorderSide(color: AdminColors.line)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(9),
            child: image is String && image.startsWith('http')
                ? Image.network(
                    image,
                    width: 56,
                    height: 56,
                    fit: BoxFit.cover,
                    errorBuilder: (_, _, _) => _orderImagePlaceholder(),
                  )
                : _orderImagePlaceholder(),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '$title',
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 13,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  variants,
                  style: const TextStyle(
                    color: AdminColors.muted,
                    fontSize: 11,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Unit ${_orderMoney(_orderValue(data, ['unitPrice', 'unit_price', 'price']))}',
                  style: const TextStyle(color: AdminColors.soft, fontSize: 11),
                ),
                if (itemId != null || productId != null)
                  Text(
                    [
                      if (itemId != null) 'Item ID $itemId',
                      if (productId != null) 'Product ID $productId',
                    ].join(' · '),
                    style: const TextStyle(
                      color: AdminColors.soft,
                      fontSize: 10,
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Text(
            amount,
            style: const TextStyle(
              color: AdminColors.goldBright,
              fontWeight: FontWeight.w700,
              fontSize: 13,
            ),
          ),
        ],
      ),
    );
  }
}

Widget _orderImagePlaceholder() => Container(
  width: 56,
  height: 56,
  color: AdminColors.surface,
  alignment: Alignment.center,
  child: const Icon(Icons.image_outlined, color: AdminColors.soft, size: 22),
);

class _ProductDetailSheet extends StatefulWidget {
  const _ProductDetailSheet({
    required this.api,
    required this.record,
    required this.error,
    this.onUpdated,
  });

  final AdminApi api;
  final Map<String, dynamic> record;
  final String? error;
  final VoidCallback? onUpdated;

  @override
  State<_ProductDetailSheet> createState() => _ProductDetailSheetState();
}

class _ProductDetailSheetState extends State<_ProductDetailSheet> {
  final _pageController = PageController();
  var _imageIndex = 0;

  List<String> get _images {
    final values = <String>[];
    final images = widget.record['images'];
    if (images is List) {
      values.addAll(images.whereType<String>().where((url) => url.isNotEmpty));
    }
    final cover = widget.record['image'];
    if (cover is String && cover.isNotEmpty && !values.contains(cover)) {
      values.insert(0, cover);
    }
    return values;
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  Future<void> _updateProduct() async {
    final saved = await _editCatalogRecord(
      context,
      widget.api,
      'product',
      record: widget.record,
    );
    if (!saved || !mounted) return;
    Navigator.pop(context);
    widget.onUpdated?.call();
  }

  @override
  Widget build(BuildContext context) {
    final images = _images;
    final name = adminText(widget.record, ['name']);
    final price = adminText(widget.record, ['price']);
    final tag = widget.record['tag']?.toString() ?? '';
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(18, 18, 18, 20),
        child: ConstrainedBox(
          constraints: BoxConstraints(
            maxHeight: MediaQuery.sizeOf(context).height * .9,
          ),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        'PRODUCT DETAILS',
                        style: display(11, color: AdminColors.goldBright)
                            .copyWith(
                              letterSpacing: 1.8,
                              fontWeight: FontWeight.w700,
                            ),
                      ),
                    ),
                    IconButton(
                      tooltip: 'Close',
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.close, color: Colors.white70),
                    ),
                  ],
                ),
                if (widget.error != null)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: Text(
                      'Could not load latest details: ${widget.error}',
                      style: const TextStyle(color: Color(0xFFFF8B8B)),
                    ),
                  ),
                if (images.isNotEmpty) ...[
                  SizedBox(
                    height: MediaQuery.sizeOf(context).height * .38,
                    child: PageView.builder(
                      controller: _pageController,
                      itemCount: images.length,
                      onPageChanged: (index) =>
                          setState(() => _imageIndex = index),
                      itemBuilder: (context, index) => ClipRRect(
                        borderRadius: BorderRadius.circular(14),
                        child: Image.network(
                          images[index],
                          fit: BoxFit.contain,
                          errorBuilder: (_, _, _) => const Center(
                            child: Icon(
                              Icons.broken_image_outlined,
                              color: AdminColors.gold,
                              size: 48,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  if (images.length > 1) ...[
                    const SizedBox(height: 10),
                    SizedBox(
                      height: 62,
                      child: ListView.separated(
                        scrollDirection: Axis.horizontal,
                        itemCount: images.length,
                        separatorBuilder: (_, _) => const SizedBox(width: 8),
                        itemBuilder: (context, index) => GestureDetector(
                          onTap: () => _pageController.animateToPage(
                            index,
                            duration: const Duration(milliseconds: 220),
                            curve: Curves.easeOut,
                          ),
                          child: Container(
                            padding: const EdgeInsets.all(2),
                            decoration: BoxDecoration(
                              border: Border.all(
                                color: index == _imageIndex
                                    ? AdminColors.gold
                                    : Colors.white24,
                                width: index == _imageIndex ? 2 : 1,
                              ),
                              borderRadius: BorderRadius.circular(9),
                            ),
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(6),
                              child: Image.network(
                                images[index],
                                width: 54,
                                height: 54,
                                fit: BoxFit.cover,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ] else
                  Container(
                    height: 180,
                    decoration: BoxDecoration(
                      color: const Color(0xFF201E1A),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: const Icon(
                      Icons.image_not_supported_outlined,
                      color: AdminColors.gold,
                      size: 48,
                    ),
                  ),
                const SizedBox(height: 16),
                Text(name, style: display(25, color: Colors.white)),
                const SizedBox(height: 6),
                Row(
                  children: [
                    Text(
                      '₹$price',
                      style: display(22, color: AdminColors.goldBright),
                    ),
                    const SizedBox(width: 10),
                    if (widget.record['compareAt'] != null)
                      Text(
                        'MRP ₹${widget.record['compareAt']}',
                        style: const TextStyle(
                          color: Colors.white54,
                          decoration: TextDecoration.lineThrough,
                        ),
                      ),
                    const Spacer(),
                    if (tag.isNotEmpty)
                      Text(
                        tag.toUpperCase(),
                        style: const TextStyle(
                          color: AdminColors.goldBright,
                          fontSize: 11,
                          letterSpacing: 1,
                        ),
                      ),
                  ],
                ),
                if ('${widget.record['summary'] ?? ''}'.isNotEmpty) ...[
                  const SizedBox(height: 10),
                  Text(
                    '${widget.record['summary']}',
                    style: const TextStyle(color: Colors.white70, height: 1.4),
                  ),
                ],
                const SizedBox(height: 14),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    _ProductInfoChip('Fabric', widget.record['fabric']),
                    _ProductInfoChip('Sizes', widget.record['sizes']),
                    _ProductInfoChip(
                      'Status',
                      widget.record['published'] == true
                          ? 'Published'
                          : 'Draft',
                    ),
                  ],
                ),
                const SizedBox(height: 18),
                FilledButton.icon(
                  onPressed: _updateProduct,
                  style: FilledButton.styleFrom(
                    backgroundColor: AdminColors.gold,
                    foregroundColor: AdminColors.side,
                    minimumSize: const Size.fromHeight(50),
                  ),
                  icon: const Icon(Icons.edit_outlined),
                  label: const Text('Update product'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _ProductInfoChip extends StatelessWidget {
  const _ProductInfoChip(this.label, this.value);

  final String label;
  final Object? value;

  @override
  Widget build(BuildContext context) {
    final chipValue = value;
    if (chipValue == null || '$chipValue'.isEmpty) {
      return const SizedBox.shrink();
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
      decoration: BoxDecoration(
        border: Border.all(color: AdminColors.gold.withValues(alpha: .35)),
        borderRadius: BorderRadius.circular(30),
      ),
      child: Text(
        '$label: ${chipValue is List ? chipValue.join(', ') : chipValue}',
        style: const TextStyle(color: Colors.white70, fontSize: 12),
      ),
    );
  }
}

String _label(String value) => value
    .replaceAllMapped(RegExp(r'([A-Z])'), (match) => ' ${match[1]}')
    .replaceAll('_', ' ')
    .trim()
    .toUpperCase();

class AdminPage extends StatelessWidget {
  const AdminPage({
    super.key,
    required this.kicker,
    required this.title,
    required this.lead,
    required this.child,
    this.loading = false,
    this.error,
  });

  final String kicker;
  final String title;
  final String lead;
  final Widget child;
  final bool loading;
  final String? error;

  @override
  Widget build(BuildContext context) {
    return ListView(
      physics: const AlwaysScrollableScrollPhysics(),
      padding: const EdgeInsets.fromLTRB(20, 22, 20, 40),
      children: [
        Text(
          kicker.toUpperCase(),
          style: display(
            11,
            color: AdminColors.gold,
          ).copyWith(letterSpacing: 1.6, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 6),
        Text(title, style: display(30)),
        const SizedBox(height: 8),
        Text(
          lead,
          style: const TextStyle(color: AdminColors.muted, height: 1.45),
        ),
        const SizedBox(height: 18),
        if (loading) const LinearProgressIndicator(color: AdminColors.gold),
        if (error != null) ...[
          const SizedBox(height: 12),
          Text(error!, style: const TextStyle(color: AdminColors.danger)),
        ],
        const SizedBox(height: 12),
        child,
      ],
    );
  }
}

class StatCard extends StatelessWidget {
  const StatCard({
    super.key,
    required this.icon,
    required this.label,
    required this.value,
    required this.note,
  });

  final IconData icon;
  final String label;
  final String value;
  final String note;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: BoxDecoration(
        color: AdminColors.raised,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AdminColors.line),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: AdminColors.gold.withValues(alpha: .12),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Icon(icon, color: AdminColors.goldBright),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: display(16)),
                const SizedBox(height: 3),
                Text(
                  note,
                  style: const TextStyle(
                    color: AdminColors.muted,
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Text(value, style: display(28, color: AdminColors.goldBright)),
        ],
      ),
    );
  }
}

class AdminPanel extends StatelessWidget {
  const AdminPanel({
    super.key,
    required this.title,
    required this.body,
    this.child,
  });

  final String title;
  final String body;
  final Widget? child;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AdminColors.raised,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AdminColors.line),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: display(16)),
          if (body.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(
              body,
              style: const TextStyle(color: AdminColors.muted, height: 1.4),
            ),
          ],
          if (child != null) ...[const SizedBox(height: 8), child!],
        ],
      ),
    );
  }
}

String adminText(Map<String, dynamic> item, List<String> keys) {
  for (final key in keys) {
    final value = item[key];
    if (value != null && '$value'.trim().isNotEmpty) return '$value';
  }
  return '—';
}
