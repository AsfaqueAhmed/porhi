import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/feature_intro_card.dart';

void main() {
  tearDown(() {
    PorhiTheme.palette = PorhiPalette.of(
      PorhiColorTheme.evergreen,
      Brightness.light,
    );
  });

  double contrast(Color a, Color b) {
    final x = a.computeLuminance() + 0.05;
    final y = b.computeLuminance() + 0.05;
    return x > y ? x / y : y / x;
  }

  for (final theme in PorhiColorTheme.values) {
    for (final brightness in Brightness.values) {
      testWidgets('banner is readable in ${theme.name} ${brightness.name}', (
        tester,
      ) async {
        final palette = PorhiPalette.of(theme, brightness);
        PorhiTheme.palette = palette;
        await tester.pumpWidget(
          const MaterialApp(
            home: FeatureIntroCard(
              icon: Icons.book,
              eyebrow: 'eyebrow',
              title: 'title',
              description: 'description',
            ),
          ),
        );
        final colors = <Color>[
          for (final text in tester.widgetList<Text>(find.byType(Text)))
            text.style!.color!,
          tester.widget<Icon>(find.byType(Icon)).color!,
        ];
        expect(colors, hasLength(4));
        for (final background in <Color>[palette.heroStart, palette.heroEnd]) {
          for (final color in colors) {
            expect(
              contrast(Color.alphaBlend(color, background), background),
              greaterThanOrEqualTo(4.5),
            );
          }
        }
      });
    }
  }
}
