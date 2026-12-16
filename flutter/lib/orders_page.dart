import 'package:flutter/material.dart';
import 'package:indibeds_admin/admin_pages.dart';
import 'package:indibeds_admin/api.dart';

class OrdersPage extends StatelessWidget {
  const OrdersPage(this.api, {super.key});

  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return RemoteListPage(
      api: api,
      path: '/api/orders',
      kicker: 'Commerce',
      title: 'Orders',
      lead:
          'Checkout orders with Indibeds IDs, payment status, and fulfilment.',
      titleOf: (item) => adminText(item, ['orderCode', 'order_code']),
      subtitleOf: (item) {
        final name =
            '${adminText(item, ['firstName', 'first_name'])} ${adminText(item, ['lastName', 'last_name'])}'
                .trim();
        final total = adminText(item, ['total']);
        final status = adminText(item, ['status']);
        final pay = adminText(item, ['paymentStatus', 'payment_status']);
        return '$name · ₹$total · $status · $pay';
      },
      detailPathOf: (item) => '/api/orders/${item['id']}',
      detailKey: 'order',
      orderActions: true,
    );
  }
}
