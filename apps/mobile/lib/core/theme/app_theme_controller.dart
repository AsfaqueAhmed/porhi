import 'dart:async';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/theme/porhi_palette.dart';
import 'package:shared_preferences/shared_preferences.dart';

export 'package:porhi/core/theme/porhi_palette.dart' show PorhiColorTheme;

/// How large the student wants text across the whole app.
enum PorhiTextSize {
  normal(1),
  large(1.15),
  larger(1.3),
  largest(1.5);

  const PorhiTextSize(this.factor);

  final double factor;

  /// Beyond this, buttons and tables no longer fit a small phone.
  static const double _maxScale = 1.6;

  /// Adds this choice to the phone's own text size, never going below it.
  TextScaler applyTo(TextScaler phone) {
    if (this == normal) return phone;
    final phoneScale = phone.scale(16) / 16;
    if (phoneScale >= _maxScale) return phone;
    return TextScaler.linear((phoneScale * factor).clamp(0, _maxScale));
  }
}

/// Holds the student's colour, light/dark and text size choice and remembers it.
class AppThemeController extends GetxController {
  static const String _colorKey = 'porhi_color_theme';
  static const String _modeKey = 'porhi_theme_mode';
  static const String _textSizeKey = 'porhi_text_size';

  final Rx<PorhiColorTheme> selected = PorhiColorTheme.evergreen.obs;
  final Rx<ThemeMode> mode = ThemeMode.light.obs;
  final Rx<PorhiTextSize> textSize = PorhiTextSize.normal.obs;

  @override
  void onInit() {
    super.onInit();
    unawaited(_restore());
  }

  Future<void> _restore() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      selected.value = _colorFromStorage(prefs.getString(_colorKey));
      mode.value = ThemeMode.values.firstWhere(
        (mode) => mode.name == prefs.getString(_modeKey),
        orElse: () => ThemeMode.light,
      );
      textSize.value = PorhiTextSize.values.firstWhere(
        (size) => size.name == prefs.getString(_textSizeKey),
        orElse: () => PorhiTextSize.normal,
      );
    } catch (_) {
      selected.value = PorhiColorTheme.evergreen;
      mode.value = ThemeMode.light;
      textSize.value = PorhiTextSize.normal;
    }
  }

  /// Older versions had eight colours; move each to the closest one we keep.
  static PorhiColorTheme _colorFromStorage(String? stored) => switch (stored) {
    'indigo' => PorhiColorTheme.purple,
    'red' || 'golden' => PorhiColorTheme.orange,
    _ => PorhiColorTheme.values.firstWhere(
      (theme) => theme.name == stored,
      orElse: () => PorhiColorTheme.evergreen,
    ),
  };

  Future<void> select(PorhiColorTheme theme) async {
    selected.value = theme;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_colorKey, theme.name);
  }

  Future<void> selectMode(ThemeMode value) async {
    mode.value = value;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_modeKey, value.name);
  }

  Future<void> selectTextSize(PorhiTextSize size) async {
    textSize.value = size;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_textSizeKey, size.name);
  }

  PorhiPalette paletteFor(Brightness platformBrightness) =>
      PorhiPalette.of(selected.value, switch (mode.value) {
        ThemeMode.light => Brightness.light,
        ThemeMode.dark => Brightness.dark,
        ThemeMode.system => platformBrightness,
      });
}
