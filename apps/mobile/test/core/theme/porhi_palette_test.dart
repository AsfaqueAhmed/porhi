import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/theme/porhi_theme_scope.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';

double _contrast(Color a, Color b) {
  final la = a.computeLuminance(), lb = b.computeLuminance();
  return ((la > lb ? la : lb) + 0.05) / ((la > lb ? lb : la) + 0.05);
}

void main() {
  for (final theme in PorhiColorTheme.values) {
    for (final brightness in Brightness.values) {
      final p = PorhiPalette.of(theme, brightness);
      final pairs = <String, (Color, Color)>{
        for (final (name, bg) in [
          ('surface', p.surface),
          ('canvas', p.canvas),
          ('n50', p.n50),
        ]) ...{
          'n900 on $name': (p.n900, bg),
          'n700 on $name': (p.n700, bg),
          'n600 on $name': (p.n600, bg),
          'brand on $name': (p.brand, bg),
          'brandText on $name': (p.brandText, bg),
          'success on $name': (p.success, bg),
          'danger on $name': (p.danger, bg),
          'warning on $name': (p.warning, bg),
        },
        'n400 on surface': (p.n400, p.surface),
        'n500 on surface': (p.n500, p.surface),
        'n600 on n100': (p.n600, p.n100),
        'brand on tint': (p.brand, p.brandTint),
        'brandText on tint': (p.brandText, p.brandTint),
        'onBrand on brand': (p.onBrand, p.brand),
        'onBrand on success': (p.onBrand, p.success),
        'onBrand on danger': (p.onBrand, p.danger),
        'onBrand on warning': (p.onBrand, p.warning),
        'success on tint': (p.success, p.successTint),
        'successText on strong tint': (p.successText, p.successTintStrong),
        'danger on tint': (p.danger, p.dangerTint),
        'dangerText on tint': (p.dangerText, p.dangerTint),
        'warning on tint': (p.warning, p.warningTint),
        'warningText on strong tint': (p.warningText, p.warningTintStrong),
        'note on tint': (p.note, p.noteTint),
        'info on tint': (p.info, p.infoTint),
        'white on banner start': (Colors.white, p.heroStart),
        'white on banner end': (Colors.white, p.heroEnd),
        'white on navigation': (Colors.white, p.navigation),
        'white on ink panel': (Colors.white, p.inkPanel),
        'onAccent on accent': (p.onAccent, p.accent),
      };

      test('${theme.name} ${brightness.name} text is readable', () {
        final weak = <String>[
          for (final MapEntry(:key, value: (fg, bg)) in pairs.entries)
            if (_contrast(fg, bg) < 4.5)
              '$key ${_contrast(fg, bg).toStringAsFixed(2)}',
        ];
        expect(weak, isEmpty);
      });

      test('${theme.name} ${brightness.name} keeps right green, wrong red', () {
        final right = HSVColor.fromColor(p.success).hue;
        final wrong = HSVColor.fromColor(p.danger).hue;
        expect(right, inInclusiveRange(120, 180));
        expect(wrong >= 335 || wrong <= 15, isTrue, reason: 'hue $wrong');
      });
    }
  }

  testWidgets('changing theme redraws open widgets and keeps their state', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({});
    Get.reset();
    addTearDown(() {
      PorhiTheme.palette = PorhiPalette.of(
        PorhiColorTheme.evergreen,
        Brightness.light,
      );
      Get.reset();
    });
    final controller = Get.put(AppThemeController());
    await tester.pumpWidget(
      PorhiThemeScope(
        builder: (_, theme) => MaterialApp(theme: theme, home: const _Probe()),
      ),
    );
    await tester.tap(find.text('0'));
    await tester.pump();

    await controller.select(PorhiColorTheme.blue);
    await controller.selectMode(ThemeMode.dark);
    await tester.pumpAndSettle();

    final box = tester.widget<ColoredBox>(find.byKey(const Key('probe')));
    final dark = PorhiPalette.of(PorhiColorTheme.blue, Brightness.dark);
    expect(box.color, dark.brand);
    expect(find.text('1'), findsOneWidget);
    expect(
      Theme.of(tester.element(find.text('1'))).colorScheme.surface,
      dark.surface,
    );
  });
}

class _Probe extends StatefulWidget {
  const _Probe();

  @override
  State<_Probe> createState() => _ProbeState();
}

class _ProbeState extends State<_Probe> {
  int _count = 0;

  @override
  Widget build(BuildContext context) => Material(
    child: InkWell(
      onTap: () => setState(() => _count++),
      child: ColoredBox(
        key: const Key('probe'),
        color: PorhiTheme.indigo600,
        child: Center(child: Text('$_count')),
      ),
    ),
  );
}
