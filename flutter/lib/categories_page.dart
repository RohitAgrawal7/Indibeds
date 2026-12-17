import 'package:flutter/material.dart';
import 'package:indibeds_admin/admin_pages.dart';
import 'package:indibeds_admin/api.dart';

class CategoriesPage extends StatelessWidget {
  const CategoriesPage(this.api, {super.key});

  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return RemoteListPage(
      api: api,
      path: '/api/admin/categories',
      kicker: 'Catalog',
      title: 'Categories',
      lead:
          'Organize collections, imagery, descriptions, and storefront visibility.',
      editorType: 'category',
      titleOf: (item) => adminText(item, ['name']),
      subtitleOf: (item) {
        final children = item['children'];
        final count = children is List ? children.length : 0;
        final visibility = item['published'] == true ? 'Published' : 'Hidden';
        final order = adminText(item, ['sortOrder', 'sort_order']);
        final parent = adminText(item, ['parentName']);
        final level = parent == '—' ? 'Top-level collection' : 'Under $parent';
        return '${adminText(item, ['slug'])}  ·  $level  ·  $visibility  ·  Order $order  ·  $count subcategories';
      },
      detailPathOf: (item) => '/api/admin/categories/${item['id']}',
      detailKey: 'data',
    );
  }
}
