import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/subject_icon.dart';

void main() {
  tearDown(() {
    PorhiTheme.palette = PorhiPalette.of(
      PorhiColorTheme.evergreen,
      Brightness.light,
    );
  });

  test('each subject id gets its own look', () {
    expect(SubjectLook.of('sub_hsc_physics_1'), SubjectLook.physics);
    expect(SubjectLook.of('sub_ssc_higher_math'), SubjectLook.higherMath);
    expect(SubjectLook.of('sub_ssc_math'), SubjectLook.math);
    expect(SubjectLook.of('sub_class8_science'), SubjectLook.science);
    expect(SubjectLook.of('sub_unknown'), SubjectLook.other);
  });

  for (final theme in PorhiColorTheme.values) {
    for (final brightness in Brightness.values) {
      test('icons are readable in ${theme.name} ${brightness.name}', () {
        PorhiTheme.palette = PorhiPalette.of(theme, brightness);
        for (final look in SubjectLook.values) {
          final a = look.foreground.computeLuminance() + 0.05;
          final b = look.background.computeLuminance() + 0.05;
          expect(a > b ? a / b : b / a, greaterThan(4.5), reason: look.name);
        }
      });
    }
  }
}
