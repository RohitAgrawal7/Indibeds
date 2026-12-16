import 'package:flutter/material.dart';
import 'package:indibeds_admin/admin_pages.dart';
import 'package:indibeds_admin/api.dart';
import 'package:indibeds_admin/categories_page.dart';
import 'package:indibeds_admin/orders_page.dart';
import 'package:indibeds_admin/products_page.dart';
import 'package:indibeds_admin/theme.dart';
import 'package:indibeds_admin/users_page.dart';

class AdminDestination {
  const AdminDestination({
    required this.label,
    required this.group,
    required this.icon,
    required this.page,
  });

  final String label;
  final String group;
  final IconData icon;
  final Widget Function(AdminApi api) page;
}

const destinations = <AdminDestination>[
  AdminDestination(
    label: 'Dashboard',
    group: 'Workspace',
    icon: Icons.space_dashboard_rounded,
    page: OverviewPage.new,
  ),
  AdminDestination(
    label: 'Products',
    group: 'Catalog',
    icon: Icons.inventory_2_rounded,
    page: ProductsPage.new,
  ),
  AdminDestination(
    label: 'Categories',
    group: 'Catalog',
    icon: Icons.category_rounded,
    page: CategoriesPage.new,
  ),
  AdminDestination(
    label: 'Orders',
    group: 'Commerce',
    icon: Icons.receipt_long_rounded,
    page: OrdersPage.new,
  ),
  AdminDestination(
    label: 'Users',
    group: 'Commerce',
    icon: Icons.groups_rounded,
    page: UsersPage.new,
  ),
  AdminDestination(
    label: 'Payment logs',
    group: 'Commerce',
    icon: Icons.credit_card_outlined,
    page: PaymentsPage.new,
  ),
  AdminDestination(
    label: 'Ready to ship',
    group: 'Commerce',
    icon: Icons.local_shipping_outlined,
    page: ShipPage.new,
  ),
  AdminDestination(
    label: 'Coupons',
    group: 'Marketing',
    icon: Icons.confirmation_number_outlined,
    page: CouponsPage.new,
  ),
  AdminDestination(
    label: 'Offers',
    group: 'Marketing',
    icon: Icons.star_outline,
    page: OffersPage.new,
  ),
];

class AdminShell extends StatefulWidget {
  const AdminShell({super.key, required this.api, required this.onSignOut});

  final AdminApi api;
  final Future<void> Function() onSignOut;

  @override
  State<AdminShell> createState() => _AdminShellState();
}

class _AdminShellState extends State<AdminShell> {
  var index = 0;

  // Categories, Products, Dashboard, Orders, Users; dashboard is centered.
  static const bottomDestinationIndices = [2, 1, 0, 3, 4];

  Future<void> signOut() async {
    await widget.api.logout();
    await widget.onSignOut();
  }

  @override
  Widget build(BuildContext context) {
    final current = destinations[index];
    final wide = MediaQuery.sizeOf(context).width >= 900;

    final drawer = _AdminDrawer(
      index: index,
      onSelect: (value) {
        setState(() => index = value);
        if (!wide) Navigator.pop(context);
      },
      onSignOut: signOut,
    );

    return Scaffold(
      backgroundColor: AdminColors.paper,
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'INDIBEDS ADMIN',
              style: display(
                10,
                color: AdminColors.gold,
              ).copyWith(letterSpacing: 1.6, fontWeight: FontWeight.w700),
            ),
            Text(current.label, style: display(18)),
          ],
        ),
      ),
      drawer: wide ? null : Drawer(child: drawer),
      body: Row(
        children: [
          if (wide) SizedBox(width: 280, child: drawer),
          Expanded(child: current.page(widget.api)),
        ],
      ),
      bottomNavigationBar: wide
          ? null
          : NavigationBar(
              selectedIndex: switch (index) {
                2 => 0,
                1 => 1,
                0 => 2,
                3 => 3,
                4 => 4,
                _ => 0,
              },
              onDestinationSelected: (value) =>
                  setState(() => index = bottomDestinationIndices[value]),
              destinations: const [
                NavigationDestination(
                  icon: Icon(Icons.category_outlined),
                  selectedIcon: Icon(Icons.category_rounded),
                  label: 'Categories',
                ),
                NavigationDestination(
                  icon: Icon(Icons.inventory_2_outlined),
                  selectedIcon: Icon(Icons.inventory_2_rounded),
                  label: 'Products',
                ),
                NavigationDestination(
                  icon: Icon(Icons.space_dashboard_outlined),
                  selectedIcon: Icon(Icons.space_dashboard_rounded),
                  label: 'Dashboard',
                ),
                NavigationDestination(
                  icon: Icon(Icons.receipt_long_outlined),
                  selectedIcon: Icon(Icons.receipt_long_rounded),
                  label: 'Orders',
                ),
                NavigationDestination(
                  icon: Icon(Icons.groups_outlined),
                  selectedIcon: Icon(Icons.groups_rounded),
                  label: 'Users',
                ),
              ],
            ),
    );
  }
}

class _AdminDrawer extends StatelessWidget {
  const _AdminDrawer({
    required this.index,
    required this.onSelect,
    required this.onSignOut,
  });

  final int index;
  final ValueChanged<int> onSelect;
  final VoidCallback onSignOut;

  @override
  Widget build(BuildContext context) {
    final groups = <String>[];
    for (final item in destinations) {
      if (!groups.contains(item.group)) groups.add(item.group);
    }

    return Material(
      color: AdminColors.side,
      child: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(18, 18, 18, 14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'INDIBEDS',
                    style: display(
                      16,
                      color: AdminColors.goldBright,
                    ).copyWith(letterSpacing: 1.8, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Admin Panel',
                    style: display(18, color: const Color(0xFFF4EAD6)),
                  ),
                ],
              ),
            ),
            const Divider(color: Color(0x22F4EAD6), height: 1),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(vertical: 12),
                children: [
                  for (final group in groups) ...[
                    Padding(
                      padding: const EdgeInsets.fromLTRB(18, 10, 18, 6),
                      child: Text(
                        group.toUpperCase(),
                        style: const TextStyle(
                          color: Color(0xB3C9A227),
                          fontSize: 10,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 1.4,
                        ),
                      ),
                    ),
                    for (var i = 0; i < destinations.length; i++)
                      if (destinations[i].group == group)
                        _NavTile(
                          label: destinations[i].label,
                          icon: destinations[i].icon,
                          selected: i == index,
                          onTap: () => onSelect(i),
                        ),
                  ],
                ],
              ),
            ),
            const Divider(color: Color(0x22F4EAD6), height: 1),
            TextButton(
              onPressed: onSignOut,
              child: const Text(
                'Sign out',
                style: TextStyle(color: Color(0xB3F4EAD6)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _NavTile extends StatelessWidget {
  const _NavTile({
    required this.label,
    required this.icon,
    required this.selected,
    required this.onTap,
  });

  final String label;
  final IconData icon;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 2),
      child: Material(
        color: selected ? const Color(0x47C9A227) : Colors.transparent,
        borderRadius: BorderRadius.circular(11),
        child: InkWell(
          borderRadius: BorderRadius.circular(11),
          onTap: onTap,
          child: Container(
            constraints: const BoxConstraints(minHeight: 44),
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(11),
              border: selected
                  ? Border.all(color: const Color(0x59C9A227))
                  : null,
            ),
            child: Row(
              children: [
                Icon(icon, size: 18, color: Colors.white),
                const SizedBox(width: 12),
                Text(
                  label,
                  style: const TextStyle(
                    color: Color(0xCCF4EAD6),
                    fontSize: 14,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
