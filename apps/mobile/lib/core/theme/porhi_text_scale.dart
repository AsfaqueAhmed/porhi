import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';

/// Applies the student's text size to everything below it: pages, sheets and
/// dialogs. Goes in the app's `builder`, above the navigator.
class PorhiTextScale extends StatelessWidget {
  final Widget child;

  const PorhiTextScale({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final media = MediaQuery.of(context);
    final themeController = Get.find<AppThemeController>();
    return Obx(
      () => MediaQuery(
        data: media.copyWith(
          textScaler: themeController.textSize.value.applyTo(media.textScaler),
        ),
        child: child,
      ),
    );
  }
}
