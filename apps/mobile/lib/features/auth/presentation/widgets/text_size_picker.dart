import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:porhi/core/theme/porhi_theme.dart';

/// Text size choices. The whole app changes at once, so the student sees the
/// result right here before leaving the screen.
class TextSizePicker extends StatelessWidget {
  final AppLanguage language;

  const TextSizePicker({super.key, required this.language});

  @override
  Widget build(BuildContext context) {
    final themeController = Get.isRegistered<AppThemeController>()
        ? Get.find<AppThemeController>()
        : Get.put<AppThemeController>(AppThemeController(), permanent: true);
    return Obx(() {
      final selected = themeController.textSize.value;
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: <Widget>[
          Row(
            children: <Widget>[
              Icon(
                Icons.format_size_rounded,
                color: PorhiTheme.indigo600,
                size: 17,
              ),
              const SizedBox(width: 7),
              Expanded(
                child: Text(
                  '${AppStrings.tr('লেখার আকার', 'Text size', language)}: '
                  '${_label(selected, language)}',
                  style: TextStyle(
                    color: PorhiTheme.slate800,
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: <Widget>[
              for (final size in PorhiTextSize.values) ...<Widget>[
                if (size != PorhiTextSize.values.first)
                  const SizedBox(width: 8),
                Expanded(
                  child: _TextSizeOption(
                    size: size,
                    language: language,
                    selected: size == selected,
                    onTap: () => themeController.selectTextSize(size),
                  ),
                ),
              ],
            ],
          ),
          const SizedBox(height: 10),
          Text(
            AppStrings.tr(
              'পাঠ আর প্রশ্নের লেখা এই আকারে দেখাবে।',
              'Lessons and questions will use this size.',
              language,
            ),
            style: TextStyle(
              color: PorhiTheme.slate700,
              fontSize: 16,
              height: 1.6,
            ),
          ),
        ],
      );
    });
  }

  static String _label(PorhiTextSize size, AppLanguage language) =>
      switch (size) {
        PorhiTextSize.normal => AppStrings.tr('স্বাভাবিক', 'Normal', language),
        PorhiTextSize.large => AppStrings.tr('বড়', 'Large', language),
        PorhiTextSize.larger => AppStrings.tr('আরও বড়', 'Larger', language),
        PorhiTextSize.largest => AppStrings.tr(
          'সবচেয়ে বড়',
          'Largest',
          language,
        ),
      };
}

class _TextSizeOption extends StatelessWidget {
  final PorhiTextSize size;
  final AppLanguage language;
  final bool selected;
  final VoidCallback onTap;

  const _TextSizeOption({
    required this.size,
    required this.language,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      selected: selected,
      label: TextSizePicker._label(size, language),
      onTap: onTap,
      excludeSemantics: true,
      child: Material(
        color: selected ? PorhiTheme.indigo50 : PorhiTheme.surface,
        borderRadius: BorderRadius.circular(14),
        child: InkWell(
          key: Key('text_size_${size.name}'),
          onTap: onTap,
          borderRadius: BorderRadius.circular(14),
          child: Container(
            height: 56,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              border: Border.all(
                color: selected ? PorhiTheme.indigo600 : PorhiTheme.slate200,
                width: selected ? 2 : 1,
              ),
            ),
            // Each letter shows its own size, whatever size is active now.
            child: Text(
              AppStrings.tr('অ', 'A', language),
              textScaler: TextScaler.noScaling,
              style: TextStyle(
                color: selected ? PorhiTheme.indigo700 : PorhiTheme.slate800,
                fontSize: 17 * size.factor,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
