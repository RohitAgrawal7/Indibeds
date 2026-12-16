import 'package:flutter/material.dart';
import 'package:indibeds_admin/admin_pages.dart';
import 'package:indibeds_admin/api.dart';

class UsersPage extends StatelessWidget {
  const UsersPage(this.api, {super.key});

  final AdminApi api;

  @override
  Widget build(BuildContext context) {
    return RemoteListPage(
      api: api,
      path: '/api/admin/users',
      kicker: 'Commerce',
      title: 'Users',
      lead: 'Customer profiles, contact details, and account access status.',
      titleOf: (item) => adminText(item, ['name', 'email']),
      subtitleOf: (item) =>
          '${adminText(item, ['email'])} · ${adminText(item, ['mobile', 'phone'])}',
      userActions: true,
    );
  }
}
