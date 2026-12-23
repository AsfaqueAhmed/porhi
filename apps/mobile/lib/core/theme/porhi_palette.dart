import 'package:flutter/material.dart';

/// The brand colours a student can pick from.
enum PorhiColorTheme { evergreen, blue, purple, orange }

/// Colours that change with the chosen brand colour.
class _Brand {
  /// Fill for buttons and selected items. Text on it uses [PorhiPalette.onBrand].
  final Color main;

  /// Brand-coloured text on light surfaces and tints.
  final Color text;
  final Color tint;
  final Color tintStrong;
  final Color border;
  final Color deep;
  final Color deepest;

  const _Brand({
    required this.main,
    required this.text,
    required this.tint,
    required this.tintStrong,
    required this.border,
    required this.deep,
    required this.deepest,
  });
}

/// Every colour used by the app, for one brand colour and one brightness.
///
/// Only brand colours follow the student's choice. Status colours are fixed, so
/// correct answers are always green and wrong answers are always red.
class PorhiPalette {
  final PorhiColorTheme theme;
  final Brightness brightness;
  final Color brand, brandText, brandTint, brandTintStrong, brandBorder;
  final Color brandDeep, brandDeepest, onBrand;
  final Color canvas, surface, navigation, inkPanel;

  /// Deep banner fill, dark in both modes, so white text always works on it.
  final Color heroStart, heroEnd;

  /// Highlight on the banner, and the text placed on that highlight.
  final Color accent, onAccent;

  /// Lightest to darkest in light mode, reversed in dark mode.
  final Color n50, n100, n200, n300, n400, n500, n600, n700, n800, n900;
  final Color success, successTint, successTintStrong, successBorder;
  final Color successText, successBright;
  final Color danger, dangerTint, dangerBorder, dangerText;
  final Color warning, warningTint, warningTintStrong, warningBorder;
  final Color warningText, warningBright;
  final Color info, infoTint;
  final Color note, noteTint, noteBorder;

  const PorhiPalette._({
    required this.theme,
    required this.brightness,
    required this.brand,
    required this.brandText,
    required this.brandTint,
    required this.brandTintStrong,
    required this.brandBorder,
    required this.brandDeep,
    required this.brandDeepest,
    required this.onBrand,
    required this.canvas,
    required this.surface,
    required this.navigation,
    required this.inkPanel,
    required this.heroStart,
    required this.heroEnd,
    required this.accent,
    required this.onAccent,
    required this.n50,
    required this.n100,
    required this.n200,
    required this.n300,
    required this.n400,
    required this.n500,
    required this.n600,
    required this.n700,
    required this.n800,
    required this.n900,
    required this.success,
    required this.successTint,
    required this.successTintStrong,
    required this.successBorder,
    required this.successText,
    required this.successBright,
    required this.danger,
    required this.dangerTint,
    required this.dangerBorder,
    required this.dangerText,
    required this.warning,
    required this.warningTint,
    required this.warningTintStrong,
    required this.warningBorder,
    required this.warningText,
    required this.warningBright,
    required this.info,
    required this.infoTint,
    required this.note,
    required this.noteTint,
    required this.noteBorder,
  });

  bool get isDark => brightness == Brightness.dark;

  static final Map<(PorhiColorTheme, Brightness), PorhiPalette> _cache = {};

  static PorhiPalette of(PorhiColorTheme theme, Brightness brightness) =>
      _cache.putIfAbsent((theme, brightness), () => _build(theme, brightness));

  static PorhiPalette _build(PorhiColorTheme theme, Brightness brightness) {
    final (
      Color canvas,
      Color heroStart,
      Color heroEnd,
      Color navigation,
      Color accent,
      Color onAccent,
    ) = switch (theme) {
      PorhiColorTheme.evergreen => const (
        Color(0xFFF4F2E8),
        Color(0xFF1F725D),
        Color(0xFF103F35),
        Color(0xFF2E7162),
        Color(0xFFD8EF83),
        Color(0xFF0B392F),
      ),
      PorhiColorTheme.blue => const (
        Color(0xFFF0F4F9),
        Color(0xFF2563A8),
        Color(0xFF14365F),
        Color(0xFF2B5F96),
        Color(0xFFFFDD7A),
        Color(0xFF10294A),
      ),
      PorhiColorTheme.purple => const (
        Color(0xFFF5F2F9),
        Color(0xFF6644AC),
        Color(0xFF35225F),
        Color(0xFF5F4796),
        Color(0xFFFFD27F),
        Color(0xFF2A1A4D),
      ),
      PorhiColorTheme.orange => const (
        Color(0xFFF9F3EA),
        Color(0xFFA54A17),
        Color(0xFF5C290D),
        Color(0xFF8F4A22),
        Color(0xFFFFE08A),
        Color(0xFF4A200A),
      ),
    };

    if (brightness == Brightness.light) {
      final brand = switch (theme) {
        PorhiColorTheme.evergreen => const _Brand(
          main: Color(0xFF007B63),
          text: Color(0xFF00624F),
          tint: Color(0xFFE5F1EC),
          tintStrong: Color(0xFFD5E8DB),
          border: Color(0xFFB3D8CB),
          deep: Color(0xFF10483B),
          deepest: Color(0xFF0B392F),
        ),
        PorhiColorTheme.blue => const _Brand(
          main: Color(0xFF1D62B5),
          text: Color(0xFF174E91),
          tint: Color(0xFFE6EFFA),
          tintStrong: Color(0xFFD2E2F6),
          border: Color(0xFFB2CDED),
          deep: Color(0xFF15406F),
          deepest: Color(0xFF10294A),
        ),
        PorhiColorTheme.purple => const _Brand(
          main: Color(0xFF6B45BC),
          text: Color(0xFF543496),
          tint: Color(0xFFF0EAFA),
          tintStrong: Color(0xFFE2D8F5),
          border: Color(0xFFCDBDEC),
          deep: Color(0xFF402A73),
          deepest: Color(0xFF2A1A4D),
        ),
        PorhiColorTheme.orange => const _Brand(
          main: Color(0xFFB04A12),
          text: Color(0xFF8A390C),
          tint: Color(0xFFFCEEE4),
          tintStrong: Color(0xFFF8DECB),
          border: Color(0xFFEEC3A3),
          deep: Color(0xFF6B2E0D),
          deepest: Color(0xFF4A200A),
        ),
      };
      return PorhiPalette._(
        theme: theme,
        brightness: brightness,
        brand: brand.main,
        brandText: brand.text,
        brandTint: brand.tint,
        brandTintStrong: brand.tintStrong,
        brandBorder: brand.border,
        brandDeep: brand.deep,
        brandDeepest: brand.deepest,
        onBrand: Colors.white,
        canvas: canvas,
        surface: Colors.white,
        navigation: navigation,
        inkPanel: const Color(0xFF18241F),
        heroStart: heroStart,
        heroEnd: heroEnd,
        accent: accent,
        onAccent: onAccent,
        n50: const Color(0xFFF7F8F5),
        n100: const Color(0xFFEEF0EC),
        n200: const Color(0xFFE0E4DE),
        n300: const Color(0xFFC2C9C2),
        n400: const Color(0xFF6D786F),
        n500: const Color(0xFF647067),
        n600: const Color(0xFF566259),
        n700: const Color(0xFF405047),
        n800: const Color(0xFF293832),
        n900: const Color(0xFF18241F),
        success: const Color(0xFF047857),
        successTint: const Color(0xFFECFDF5),
        successTintStrong: const Color(0xFFD1FAE5),
        successBorder: const Color(0xFFA7F3D0),
        successText: const Color(0xFF065F46),
        successBright: const Color(0xFF10B981),
        danger: const Color(0xFFC8193F),
        dangerTint: const Color(0xFFFFF1F2),
        dangerBorder: const Color(0xFFFECDD3),
        dangerText: const Color(0xFF7A1029),
        warning: const Color(0xFFAD4F08),
        warningTint: const Color(0xFFFFFBEB),
        warningTintStrong: const Color(0xFFFEF3C7),
        warningBorder: const Color(0xFFFDE68A),
        warningText: const Color(0xFF85380D),
        warningBright: const Color(0xFFF59E0B),
        info: const Color(0xFF0369A1),
        infoTint: const Color(0xFFF0F9FF),
        note: const Color(0xFF7E22CE),
        noteTint: const Color(0xFFF7F0FF),
        noteBorder: const Color(0xFFE9D5FF),
      );
    }

    final brand = switch (theme) {
      PorhiColorTheme.evergreen => const _Brand(
        main: Color(0xFF55C4A4),
        text: Color(0xFF8ADCC3),
        tint: Color(0xFF18352D),
        tintStrong: Color(0xFF204539),
        border: Color(0xFF2F5F50),
        deep: Color(0xFFA9E6D3),
        deepest: Color(0xFFC6F0E3),
      ),
      PorhiColorTheme.blue => const _Brand(
        main: Color(0xFF7FB2F2),
        text: Color(0xFFA8CBF7),
        tint: Color(0xFF192E48),
        tintStrong: Color(0xFF213C5D),
        border: Color(0xFF34557E),
        deep: Color(0xFFBFD9FA),
        deepest: Color(0xFFD6E7FC),
      ),
      PorhiColorTheme.purple => const _Brand(
        main: Color(0xFFB69CF0),
        text: Color(0xFFCDBAF6),
        tint: Color(0xFF2C2345),
        tintStrong: Color(0xFF392D5A),
        border: Color(0xFF52427E),
        deep: Color(0xFFDBCDF9),
        deepest: Color(0xFFE8DFFB),
      ),
      PorhiColorTheme.orange => const _Brand(
        main: Color(0xFFF0A36B),
        text: Color(0xFFF6BF98),
        tint: Color(0xFF3B2618),
        tintStrong: Color(0xFF4C301D),
        border: Color(0xFF6C452A),
        deep: Color(0xFFF9D1B5),
        deepest: Color(0xFFFCE3D1),
      ),
    };
    return PorhiPalette._(
      theme: theme,
      brightness: brightness,
      brand: brand.main,
      brandText: brand.text,
      brandTint: brand.tint,
      brandTintStrong: brand.tintStrong,
      brandBorder: brand.border,
      brandDeep: brand.deep,
      brandDeepest: brand.deepest,
      onBrand: const Color(0xFF101614),
      canvas: const Color(0xFF111614),
      surface: const Color(0xFF1B2220),
      navigation: const Color(0xFF26302C),
      inkPanel: const Color(0xFF2D3834),
      heroStart: heroStart,
      heroEnd: heroEnd,
      accent: accent,
      onAccent: onAccent,
      n50: const Color(0xFF222B28),
      n100: const Color(0xFF2A3431),
      n200: const Color(0xFF37433F),
      n300: const Color(0xFF4C5A55),
      n400: const Color(0xFF95A39D),
      n500: const Color(0xFF9FADA7),
      n600: const Color(0xFFB1BDB8),
      n700: const Color(0xFFC9D3CE),
      n800: const Color(0xFFDCE4E0),
      n900: const Color(0xFFF0F4F2),
      success: const Color(0xFF5FD3A0),
      successTint: const Color(0xFF14322A),
      successTintStrong: const Color(0xFF1B4236),
      successBorder: const Color(0xFF285B4A),
      successText: const Color(0xFFB4EED5),
      successBright: const Color(0xFF34D399),
      danger: const Color(0xFFFF94A6),
      dangerTint: const Color(0xFF3A1C23),
      dangerBorder: const Color(0xFF6A2F3B),
      dangerText: const Color(0xFFFFD3DA),
      warning: const Color(0xFFF4B95F),
      warningTint: const Color(0xFF312711),
      warningTintStrong: const Color(0xFF413314),
      warningBorder: const Color(0xFF5D4A1D),
      warningText: const Color(0xFFFBDFA6),
      warningBright: const Color(0xFFE8A33A),
      info: const Color(0xFF7CC8F2),
      infoTint: const Color(0xFF172E3B),
      note: const Color(0xFFCFA3F5),
      noteTint: const Color(0xFF2F2140),
      noteBorder: const Color(0xFF543A70),
    );
  }
}
