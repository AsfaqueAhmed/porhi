import 'package:flutter/material.dart';

/// The brand colours a student can pick from.
enum PorhiColorTheme { evergreen, ocean, blue, purple, berry, orange, graphite }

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
  final Color canvas, surface, inkPanel;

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

  static Color _tone(PorhiColorTheme theme, Color base) {
    final hsl = HSLColor.fromColor(base);
    return switch (theme) {
      PorhiColorTheme.evergreen => base,
      PorhiColorTheme.ocean => hsl.withHue(192).toColor(),
      PorhiColorTheme.blue => hsl.withHue(214).toColor(),
      PorhiColorTheme.purple => hsl.withHue(262).toColor(),
      PorhiColorTheme.berry => hsl.withHue(328).toColor(),
      PorhiColorTheme.orange => hsl.withHue(26).toColor(),
      PorhiColorTheme.graphite => hsl.withSaturation(0).toColor(),
    };
  }

  static PorhiPalette _build(PorhiColorTheme theme, Brightness brightness) {
    final (
      Color canvas,
      Color heroStart,
      Color heroEnd,
      Color accent,
      Color onAccent,
    ) = switch (theme) {
      PorhiColorTheme.evergreen => const (
        Color(0xFFF4F2E8),
        Color(0xFF1F725D),
        Color(0xFF103F35),
        Color(0xFFD8EF83),
        Color(0xFF0B392F),
      ),
      PorhiColorTheme.ocean => const (
        Color(0xFFEFF6F7),
        Color(0xFF0E6F80),
        Color(0xFF0B3A47),
        Color(0xFFFFD98A),
        Color(0xFF08303A),
      ),
      PorhiColorTheme.blue => const (
        Color(0xFFF0F4F9),
        Color(0xFF2563A8),
        Color(0xFF14365F),
        Color(0xFFFFDD7A),
        Color(0xFF10294A),
      ),
      PorhiColorTheme.purple => const (
        Color(0xFFF5F2F9),
        Color(0xFF6644AC),
        Color(0xFF35225F),
        Color(0xFFFFD27F),
        Color(0xFF2A1A4D),
      ),
      PorhiColorTheme.berry => const (
        Color(0xFFFAF2F6),
        Color(0xFFA63A72),
        Color(0xFF5A1C3E),
        Color(0xFFFFD9A0),
        Color(0xFF47142F),
      ),
      PorhiColorTheme.orange => const (
        Color(0xFFF9F3EA),
        Color(0xFFA54A17),
        Color(0xFF5C290D),
        Color(0xFFFFE08A),
        Color(0xFF4A200A),
      ),
      PorhiColorTheme.graphite => const (
        Color(0xFFF4F4F3),
        Color(0xFF3D444B),
        Color(0xFF1D2125),
        Color(0xFFF2D479),
        Color(0xFF24282C),
      ),
    };

    // Neutrals lean towards the brand hue so borders and grey text belong to it.
    Color tone(int argb) => _tone(theme, Color(argb));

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
        PorhiColorTheme.ocean => const _Brand(
          main: Color(0xFF0B7285),
          text: Color(0xFF085A69),
          tint: Color(0xFFE2F2F5),
          tintStrong: Color(0xFFCDE7EC),
          border: Color(0xFFA6D3DB),
          deep: Color(0xFF0B4552),
          deepest: Color(0xFF08303A),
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
        PorhiColorTheme.berry => const _Brand(
          main: Color(0xFFAD2F73),
          text: Color(0xFF8A235A),
          tint: Color(0xFFFBEAF2),
          tintStrong: Color(0xFFF6D6E5),
          border: Color(0xFFEAB6CF),
          deep: Color(0xFF6B1B46),
          deepest: Color(0xFF47142F),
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
        PorhiColorTheme.graphite => const _Brand(
          main: Color(0xFF3B434B),
          text: Color(0xFF2C3238),
          tint: Color(0xFFECEEF0),
          tintStrong: Color(0xFFDDE1E4),
          border: Color(0xFFC3C9CE),
          deep: Color(0xFF262B30),
          deepest: Color(0xFF1A1E22),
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
        inkPanel: tone(0xFF18241F),
        heroStart: heroStart,
        heroEnd: heroEnd,
        accent: accent,
        onAccent: onAccent,
        n50: tone(0xFFF7F8F5),
        n100: tone(0xFFEEF0EC),
        n200: tone(0xFFE0E4DE),
        n300: tone(0xFFC2C9C2),
        n400: tone(0xFF6D786F),
        n500: tone(0xFF647067),
        n600: tone(0xFF566259),
        n700: tone(0xFF405047),
        n800: tone(0xFF293832),
        n900: tone(0xFF18241F),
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
      PorhiColorTheme.ocean => const _Brand(
        main: Color(0xFF5CC3D6),
        text: Color(0xFF93D9E6),
        tint: Color(0xFF15323A),
        tintStrong: Color(0xFF1C424C),
        border: Color(0xFF2B5F6C),
        deep: Color(0xFFB0E5EF),
        deepest: Color(0xFFCFF0F6),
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
      PorhiColorTheme.berry => const _Brand(
        main: Color(0xFFF08FBC),
        text: Color(0xFFF6B4D2),
        tint: Color(0xFF3A1D2C),
        tintStrong: Color(0xFF4B263A),
        border: Color(0xFF6C3853),
        deep: Color(0xFFF9CADF),
        deepest: Color(0xFFFCDFEC),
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
      PorhiColorTheme.graphite => const _Brand(
        main: Color(0xFFC3CBD3),
        text: Color(0xFFDCE1E6),
        tint: Color(0xFF2A2F34),
        tintStrong: Color(0xFF363C42),
        border: Color(0xFF4C545C),
        deep: Color(0xFFE6EAEE),
        deepest: Color(0xFFF2F4F6),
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
      canvas: tone(0xFF111614),
      surface: tone(0xFF1B2220),
      inkPanel: tone(0xFF2D3834),
      heroStart: heroStart,
      heroEnd: heroEnd,
      accent: accent,
      onAccent: onAccent,
      n50: tone(0xFF222B28),
      n100: tone(0xFF2A3431),
      n200: tone(0xFF37433F),
      n300: tone(0xFF4C5A55),
      n400: tone(0xFF95A39D),
      n500: tone(0xFF9FADA7),
      n600: tone(0xFFB1BDB8),
      n700: tone(0xFFC9D3CE),
      n800: tone(0xFFDCE4E0),
      n900: tone(0xFFF0F4F2),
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
