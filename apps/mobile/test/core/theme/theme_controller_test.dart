import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(Get.reset);

  Future<AppThemeController> start(Map<String, Object> stored) async {
    SharedPreferences.setMockInitialValues(stored);
    final controller = AppThemeController()..onInit();
    await Future<void>.delayed(const Duration(milliseconds: 10));
    return controller;
  }

  test('starts green and light', () async {
    final controller = await start({});
    expect(controller.selected.value, PorhiColorTheme.evergreen);
    expect(controller.mode.value, ThemeMode.light);
  });

  test('remembers colour and mode', () async {
    final controller = await start({});
    await controller.select(PorhiColorTheme.purple);
    await controller.selectMode(ThemeMode.dark);

    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getString('porhi_color_theme'), 'purple');
    expect(prefs.getString('porhi_theme_mode'), 'dark');

    final restored = AppThemeController()..onInit();
    await Future<void>.delayed(const Duration(milliseconds: 10));
    expect(restored.selected.value, PorhiColorTheme.purple);
    expect(restored.mode.value, ThemeMode.dark);
  });

  const migrated = {
    'indigo': PorhiColorTheme.purple,
    'blue': PorhiColorTheme.blue,
    'teal': PorhiColorTheme.evergreen,
    'orange': PorhiColorTheme.orange,
    'red': PorhiColorTheme.orange,
    'golden': PorhiColorTheme.orange,
    'monochrome': PorhiColorTheme.evergreen,
    'unknown_theme_xyz': PorhiColorTheme.evergreen,
  };
  for (final MapEntry(key: old, value: now) in migrated.entries) {
    test('saved colour "$old" becomes ${now.name}', () async {
      final controller = await start({'porhi_color_theme': old});
      expect(controller.selected.value, now);
    });
  }

  test('system mode follows the phone', () async {
    final controller = await start({'porhi_theme_mode': 'system'});
    expect(controller.paletteFor(Brightness.dark).isDark, isTrue);
    expect(controller.paletteFor(Brightness.light).isDark, isFalse);
    await controller.selectMode(ThemeMode.light);
    expect(controller.paletteFor(Brightness.dark).isDark, isFalse);
  });

  test('remembers text size and falls back to normal', () async {
    final controller = await start({'porhi_text_size': 'gigantic'});
    expect(controller.textSize.value, PorhiTextSize.normal);
    await controller.selectTextSize(PorhiTextSize.larger);

    final restored = AppThemeController()..onInit();
    await Future<void>.delayed(const Duration(milliseconds: 10));
    expect(restored.textSize.value, PorhiTextSize.larger);
  });

  test('text size adds to the phone setting without shrinking it', () {
    double scale(PorhiTextSize size, double phone) =>
        size.applyTo(TextScaler.linear(phone)).scale(10) / 10;
    expect(scale(PorhiTextSize.normal, 1.2), closeTo(1.2, 0.001));
    expect(scale(PorhiTextSize.large, 1), closeTo(1.15, 0.001));
    expect(scale(PorhiTextSize.largest, 1.3), closeTo(1.6, 0.001));
    expect(scale(PorhiTextSize.large, 2), closeTo(2, 0.001));
  });
}
