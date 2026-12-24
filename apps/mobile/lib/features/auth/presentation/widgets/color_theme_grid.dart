import 'package:flutter/material.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';

String colorThemeLabel(PorhiColorTheme theme, AppLanguage language) =>
    switch (theme) {
      PorhiColorTheme.evergreen => AppStrings.tr('সবুজ', 'Green', language),
      PorhiColorTheme.ocean => AppStrings.tr('সমুদ্র', 'Ocean', language),
      PorhiColorTheme.blue => AppStrings.tr('নীল', 'Blue', language),
      PorhiColorTheme.purple => AppStrings.tr('বেগুনি', 'Purple', language),
      PorhiColorTheme.berry => AppStrings.tr('বেরি', 'Berry', language),
      PorhiColorTheme.orange => AppStrings.tr('কমলা', 'Orange', language),
      PorhiColorTheme.graphite => AppStrings.tr(
        'গ্রাফাইট',
        'Graphite',
        language,
      ),
    };

/// Every colour theme as a small picture of the app, in the current light or
/// dark mode.
class ColorThemeGrid extends StatelessWidget {
  final AppLanguage language;
  final PorhiColorTheme selected;
  final ValueChanged<PorhiColorTheme> onSelected;

  const ColorThemeGrid({
    super.key,
    required this.language,
    required this.selected,
    required this.onSelected,
  });

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final columns = constraints.maxWidth >= 480 ? 4 : 3;
        final width = (constraints.maxWidth - 10 * (columns - 1)) / columns;
        return Wrap(
          spacing: 10,
          runSpacing: 10,
          children: <Widget>[
            for (final theme in PorhiColorTheme.values)
              SizedBox(
                width: width.floorToDouble(),
                child: _ThemeTile(
                  theme: theme,
                  label: colorThemeLabel(theme, language),
                  selected: theme == selected,
                  onTap: () => onSelected(theme),
                ),
              ),
          ],
        );
      },
    );
  }
}

class _ThemeTile extends StatelessWidget {
  final PorhiColorTheme theme;
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _ThemeTile({
    required this.theme,
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final preview = PorhiPalette.of(theme, PorhiTheme.palette.brightness);
    return Semantics(
      button: true,
      selected: selected,
      child: Material(
        color: PorhiTheme.surface,
        clipBehavior: Clip.antiAlias,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(
            color: selected ? PorhiTheme.indigo600 : PorhiTheme.slate200,
            width: selected ? 2 : 1,
          ),
        ),
        child: InkWell(
          key: Key('color_theme_${theme.name}'),
          onTap: onTap,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: <Widget>[
              ExcludeSemantics(child: _MiniScreen(palette: preview)),
              Padding(
                padding: const EdgeInsets.fromLTRB(8, 8, 8, 10),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: <Widget>[
                    if (selected) ...<Widget>[
                      Icon(
                        Icons.check_circle_rounded,
                        size: 16,
                        color: PorhiTheme.indigo600,
                      ),
                      const SizedBox(width: 4),
                    ],
                    Flexible(
                      child: Text(
                        label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w600,
                          color: PorhiTheme.slate900,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Banner, card and button drawn in [palette].
class _MiniScreen extends StatelessWidget {
  final PorhiPalette palette;

  const _MiniScreen({required this.palette});

  @override
  Widget build(BuildContext context) {
    Widget bar(Color color, double width, double height) => Container(
      width: width,
      height: height,
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(height),
      ),
    );
    return Container(
      height: 84,
      color: palette.canvas,
      padding: const EdgeInsets.all(8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: <Widget>[
          Container(
            height: 30,
            padding: const EdgeInsets.symmetric(horizontal: 7),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: <Color>[palette.heroStart, palette.heroEnd],
              ),
              borderRadius: BorderRadius.circular(7),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: <Widget>[
                bar(Colors.white, 24, 5),
                bar(palette.accent, 12, 8),
              ],
            ),
          ),
          const SizedBox(height: 6),
          Expanded(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 7),
              decoration: BoxDecoration(
                color: palette.surface,
                borderRadius: BorderRadius.circular(7),
                border: Border.all(color: palette.n200),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: <Widget>[
                  bar(palette.n400, 28, 4),
                  bar(palette.brand, 20, 11),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
