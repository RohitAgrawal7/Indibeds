import 'package:flutter/material.dart';
import 'package:indibeds_admin/admin_pages.dart';
import 'package:indibeds_admin/api.dart';

class ProductsPage extends StatelessWidget {
  const ProductsPage(this.api, {super.key});

  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return RemoteListPage(
      api: api,
      path: '/api/admin/products',
      kicker: 'Catalog',
      title: 'Products',
      lead: 'Manage catalog products — the same list as the website admin.',
      editorType: 'product',
      titleOf: (item) => adminText(item, ['name']),
      subtitleOf: (item) =>
          '${adminText(item, ['slug'])} · ₹${adminText(item, ['price'])}',
      detailPathOf: (item) => '/api/admin/products/${item['id']}',
      detailKey: 'data',
    );
  }
}
