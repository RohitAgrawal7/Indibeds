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
      path: '/api/admin/categories?tree=1',
      kicker: 'Catalog',
      title: 'Categories',
      lead: 'Parent rooms and the collections under them.',
      editorType: 'category',
      titleOf: (item) => adminText(item, ['name']),
      subtitleOf: (item) {
        final children = item['children'];
        final count = children is List ? children.length : 0;
        return '${adminText(item, ['slug'])} · $count child lines';
      },
      detailPathOf: (item) => '/api/admin/categories/${item['id']}',
      detailKey: 'data',
    );
  }
}
