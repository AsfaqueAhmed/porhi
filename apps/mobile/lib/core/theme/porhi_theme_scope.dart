import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:porhi/core/theme/porhi_theme.dart';

/// Keeps [PorhiTheme.palette] in step with the student's choice and the phone's
/// light/dark setting, and redraws everything below it when that changes.
class PorhiThemeScope extends StatefulWidget {
  final Widget Function(BuildContext context, ThemeData theme) builder;

  const PorhiThemeScope({super.key, required this.builder});

  @override
  State<PorhiThemeScope> createState() => _PorhiThemeScopeState();
}

class _PorhiThemeScopeState extends State<PorhiThemeScope>
    with WidgetsBindingObserver {
  late final AppThemeController _controller;
  late final Worker _worker;

  @override
  void initState() {
    super.initState();
    _controller = Get.isRegistered<AppThemeController>()
        ? Get.find<AppThemeController>()
        : Get.put<AppThemeController>(AppThemeController(), permanent: true);
    _usePalette(_wantedPalette);
    _worker = everAll(<RxInterface<dynamic>>[
      _controller.selected,
      _controller.mode,
    ], (_) => _refresh());
    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _worker.dispose();
    super.dispose();
  }

  @override
  void didChangePlatformBrightness() => _refresh();

  PorhiPalette get _wantedPalette => _controller.paletteFor(
    WidgetsBinding.instance.platformDispatcher.platformBrightness,
  );

  void _usePalette(PorhiPalette palette) {
    PorhiTheme.palette = palette;
    Common.updateStyles(
      primaryButtonStyle: PorhiTheme.primaryButtonStyle,
      appConfirmationDialogStyle: PorhiTheme.confirmationDialogStyle,
    );
  }

  void _refresh() {
    final palette = _wantedPalette;
    if (!mounted || identical(palette, PorhiTheme.palette)) return;
    _usePalette(palette);
    setState(() {});
    // Widgets read colours from PorhiTheme directly, so redraw all of them.
    // This keeps their state: open pages, scroll position and answers stay.
    void redraw(Element element) {
      element.markNeedsBuild();
      element.visitChildren(redraw);
    }

    context.visitChildElements(redraw);
  }

  @override
  Widget build(BuildContext context) =>
      widget.builder(context, PorhiTheme.current);
}
