import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AdminColors {
  static const ink = Color(0xFFF4F0E7);
  static const muted = Color(0xFFB9B09F);
  static const soft = Color(0xFF938A79);
  static const line = Color(0xFF39352B);
  static const paper = Color(0xFF0D0D0C);
  static const raised = Color(0xFF171715);
  static const surface = Color(0xFF211F1A);
  static const gold = Color(0xFFC9A227);
  static const goldBright = Color(0xFFE8C85F);
  static const side = Color(0xFF080808);
  static const good = Color(0xFF75C69A);
  static const danger = Color(0xFFFF8585);
}

ThemeData adminTheme() {
  final sans = GoogleFonts.figtreeTextTheme();
  return ThemeData(
    useMaterial3: true,
    scaffoldBackgroundColor: AdminColors.paper,
    colorScheme:
        ColorScheme.fromSeed(
          seedColor: AdminColors.gold,
          brightness: Brightness.dark,
          surface: AdminColors.paper,
        ).copyWith(
          primary: AdminColors.gold,
          onPrimary: AdminColors.side,
          secondary: AdminColors.goldBright,
          onSecondary: AdminColors.side,
          surface: AdminColors.paper,
          onSurface: AdminColors.ink,
          error: AdminColors.danger,
        ),
    textTheme: sans.apply(
      bodyColor: AdminColors.ink,
      displayColor: AdminColors.ink,
    ),
    appBarTheme: AppBarTheme(
      backgroundColor: AdminColors.side,
      foregroundColor: AdminColors.ink,
      elevation: 0,
      scrolledUnderElevation: 0,
      titleTextStyle: GoogleFonts.fraunces(
        color: AdminColors.ink,
        fontSize: 20,
        fontWeight: FontWeight.w500,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: AdminColors.surface,
      contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(10),
        borderSide: const BorderSide(color: AdminColors.line),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(10),
        borderSide: const BorderSide(color: AdminColors.line),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(10),
        borderSide: const BorderSide(color: AdminColors.gold, width: 1.4),
      ),
      labelStyle: GoogleFonts.figtree(
        fontSize: 12,
        fontWeight: FontWeight.w700,
        letterSpacing: 0.6,
        color: AdminColors.muted,
      ),
      hintStyle: const TextStyle(color: AdminColors.soft),
      helperStyle: const TextStyle(color: AdminColors.muted),
    ),
    cardTheme: CardThemeData(
      color: AdminColors.raised,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: const BorderSide(color: AdminColors.line),
      ),
    ),
    dialogTheme: DialogThemeData(
      backgroundColor: AdminColors.raised,
      surfaceTintColor: Colors.transparent,
      titleTextStyle: GoogleFonts.fraunces(
        color: AdminColors.ink,
        fontSize: 22,
        fontWeight: FontWeight.w500,
      ),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
        side: BorderSide(color: AdminColors.gold.withValues(alpha: .32)),
      ),
    ),
    bottomSheetTheme: const BottomSheetThemeData(
      backgroundColor: AdminColors.raised,
      surfaceTintColor: Colors.transparent,
      showDragHandle: true,
      dragHandleColor: AdminColors.gold,
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AdminColors.side,
      indicatorColor: AdminColors.gold.withValues(alpha: .2),
      elevation: 0,
      labelTextStyle: WidgetStateProperty.resolveWith(
        (states) => TextStyle(
          color: states.contains(WidgetState.selected)
              ? AdminColors.goldBright
              : AdminColors.muted,
          fontSize: 11,
          fontWeight: FontWeight.w600,
        ),
      ),
      iconTheme: WidgetStateProperty.resolveWith(
        (states) => IconThemeData(
          color: states.contains(WidgetState.selected)
              ? AdminColors.goldBright
              : AdminColors.muted,
        ),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: AdminColors.gold,
        foregroundColor: AdminColors.side,
        disabledBackgroundColor: AdminColors.line,
        disabledForegroundColor: AdminColors.soft,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(11)),
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: AdminColors.goldBright,
        side: const BorderSide(color: AdminColors.gold),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(11)),
      ),
    ),
    snackBarTheme: const SnackBarThemeData(
      backgroundColor: AdminColors.raised,
      contentTextStyle: TextStyle(color: AdminColors.ink),
      behavior: SnackBarBehavior.floating,
    ),
    dividerTheme: const DividerThemeData(
      color: AdminColors.line,
      thickness: 1,
      space: 1,
    ),
    progressIndicatorTheme: const ProgressIndicatorThemeData(
      color: AdminColors.gold,
      linearTrackColor: AdminColors.line,
    ),
    listTileTheme: const ListTileThemeData(
      iconColor: AdminColors.muted,
      textColor: AdminColors.ink,
      contentPadding: EdgeInsets.symmetric(horizontal: 14),
    ),
  );
}

TextStyle display(double size, {Color color = AdminColors.ink}) {
  return GoogleFonts.fraunces(
    fontSize: size,
    fontWeight: FontWeight.w500,
    letterSpacing: -0.4,
    color: color,
    height: 1.15,
  );
}
