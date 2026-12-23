import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:porhi/core/theme/porhi_palette.dart';

export 'package:porhi/core/theme/porhi_palette.dart';

/// porhi's colours, shadows and widget styles, read from the active [palette].
///
/// The names below are older than the colour choices: `indigo` is the brand
/// colour, `slate` the neutrals, and `emerald`, `rose` and `amber` mean correct,
/// wrong and warning.
class PorhiTheme {
  /// Keeps a label that wraps at a large text size clear of the border.
  static const EdgeInsets _buttonPadding = EdgeInsets.symmetric(
    horizontal: 18,
    vertical: 10,
  );

  /// Set by the app when the student changes colour or light/dark mode.
  static PorhiPalette palette = PorhiPalette.of(
    PorhiColorTheme.evergreen,
    Brightness.light,
  );

  static Color get selectedSurface => palette.brandTint;
  static Color get selectedBorder => palette.brand;
  static Color get selectedForeground => palette.brandText;
  static Color get navigationSurface => palette.navigation;
  static Color get indigo600 => palette.brand;
  static Color get indigo700 => palette.brandText;
  static Color get indigo800 => palette.brandDeep;
  static Color get indigo900 => palette.brandDeepest;
  static Color get indigo50 => palette.brandTint;
  static Color get indigo100 => palette.brandTintStrong;
  static Color get indigo200 => palette.brandBorder;
  static Color get emerald600 => palette.success;
  static Color get emerald500 => palette.successBright;
  static Color get emerald50 => palette.successTint;
  static Color get emerald100 => palette.successTintStrong;
  static Color get emerald200 => palette.successBorder;
  static Color get emerald800 => palette.successText;
  static Color get amber500 => palette.warningBright;
  static Color get amber600 => palette.warning;
  static Color get amber50 => palette.warningTint;
  static Color get amber100 => palette.warningTintStrong;
  static Color get amber200 => palette.warningBorder;
  static Color get amber800 => palette.warningText;
  static Color get violet600 => palette.note;
  static Color get violet50 => palette.noteTint;
  static Color get violet200 => palette.noteBorder;
  static Color get sky600 => palette.info;
  static Color get sky50 => palette.infoTint;
  static Color get slate900 => palette.n900;
  static Color get slate800 => palette.n800;
  static Color get slate700 => palette.n700;
  static Color get slate600 => palette.n600;
  static Color get slate500 => palette.n500;
  static Color get slate400 => palette.n400;
  static Color get slate300 => palette.n300;
  static Color get slate200 => palette.n200;
  static Color get slate100 => palette.n100;
  static Color get slate50 => palette.n50;
  static Color get canvas => palette.canvas;
  static Color get surface => palette.surface;
  static Color get onBrand => palette.onBrand;
  static Color get inkPanel => palette.inkPanel;
  static Color get rose600 => palette.danger;
  static Color get rose50 => palette.dangerTint;
  static Color get rose200 => palette.dangerBorder;
  static Color get rose800 => palette.dangerText;
  static Color get citrus => palette.accent;
  static Color get onCitrus => palette.onAccent;

  /// Bundled, so Bangla looks the same on every phone and works offline.
  static const String fontFamily = 'NotoSansBengali';

  /// Secondary text on [heroGradient] and [brandGradient].
  static const Color onHeroMuted = Color(0xD9FFFFFF);
  static const Color terracotta = Color(0xFFC96340);

  // Modern soft shadows for depth & visual hierarchy
  static List<BoxShadow> get subtleShadow => const <BoxShadow>[
    BoxShadow(color: Color(0x080F172A), blurRadius: 10, offset: Offset(0, 3)),
  ];

  static List<BoxShadow> get cardShadow => const <BoxShadow>[
    BoxShadow(color: Color(0x0C0F172A), blurRadius: 16, offset: Offset(0, 4)),
  ];

  static List<BoxShadow> get elevatedShadow => const <BoxShadow>[
    BoxShadow(color: Color(0x140F172A), blurRadius: 24, offset: Offset(0, 8)),
  ];

  static List<BoxShadow> get brandShadow => <BoxShadow>[
    BoxShadow(
      color: palette.heroStart.withValues(alpha: 0.2),
      blurRadius: 18,
      offset: const Offset(0, 6),
    ),
  ];

  static List<BoxShadow> get glowShadow => <BoxShadow>[
    BoxShadow(
      color: palette.heroStart.withValues(alpha: 0.15),
      blurRadius: 28,
      spreadRadius: -4,
      offset: const Offset(0, 10),
    ),
  ];

  static LinearGradient get heroGradient => LinearGradient(
    colors: <Color>[palette.heroStart, palette.heroEnd],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static LinearGradient get brandGradient => LinearGradient(
    colors: <Color>[
      palette.heroStart,
      Color.lerp(palette.heroStart, palette.heroEnd, 0.45)!,
    ],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static AppButtonStyle get primaryButtonStyle => AppButtonStyle(
    textColor: onBrand,
    textStyle: TextStyle(
      fontSize: 15,
      fontWeight: FontWeight.w700,
      color: onBrand,
    ),
    bgColor: indigo600,
    borderRadius: 16,
    buttonHeight: 50,
  );

  static AppButtonStyle get secondaryButtonStyle => AppButtonStyle(
    textColor: slate900,
    textStyle: TextStyle(
      fontSize: 15,
      fontWeight: FontWeight.w600,
      color: slate900,
    ),
    bgColor: slate50,
    borderColor: slate200,
    borderRadius: 12,
    buttonHeight: 48,
  );

  static AppButtonStyle get dangerButtonStyle => AppButtonStyle(
    textColor: rose600,
    textStyle: TextStyle(
      fontSize: 15,
      fontWeight: FontWeight.w700,
      color: rose600,
    ),
    bgColor: rose50,
    borderColor: rose200,
    borderRadius: 14,
    buttonHeight: 48,
  );

  static ConfirmationDialogStyle get confirmationDialogStyle =>
      ConfirmationDialogStyle(
        bgColor: surface,
        dialogBorderRadius: 22,
        iconSize: 40,
        titleStyle: TextStyle(
          fontSize: 18,
          fontWeight: FontWeight.w700,
          color: slate900,
        ),
        contentStyle: TextStyle(fontSize: 14, height: 1.5, color: slate600),
        rightButtonStyle: primaryButtonStyle,
        leftButtonStyle: secondaryButtonStyle,
      );

  /// Initializes the vendored `common` package with porhi's button and dialog styles.
  static Future<void> initCommon({
    bool enableLogger = false,
    GlobalKey<NavigatorState>? navigatorKey,
  }) async {
    await Common.init(
      enableLogger: enableLogger,
      primaryButtonStyle: primaryButtonStyle,
      appConfirmationDialogStyle: confirmationDialogStyle,
      navigatorKey: navigatorKey ?? Get.key,
    );
  }

  /// Light and dark versions of the student's current colour.
  static ThemeData get light => _withBrightness(Brightness.light);
  static ThemeData get dark => _withBrightness(Brightness.dark);

  static ThemeData _withBrightness(Brightness brightness) {
    final active = palette;
    if (active.brightness == brightness) return current;
    palette = PorhiPalette.of(active.theme, brightness);
    try {
      return current;
    } finally {
      palette = active;
    }
  }

  static ThemeData get current {
    final base = palette.isDark
        ? const ColorScheme.dark()
        : const ColorScheme.light();
    final colorScheme = base.copyWith(
      primary: indigo600,
      onPrimary: onBrand,
      primaryContainer: indigo50,
      onPrimaryContainer: indigo700,
      secondary: indigo600,
      onSecondary: onBrand,
      secondaryContainer: indigo50,
      onSecondaryContainer: indigo700,
      surface: surface,
      onSurface: slate900,
      onSurfaceVariant: slate600,
      surfaceContainerLowest: surface,
      surfaceContainerLow: surface,
      surfaceContainer: surface,
      surfaceContainerHigh: surface,
      surfaceContainerHighest: slate100,
      error: rose600,
      onError: onBrand,
      outline: slate200,
      outlineVariant: slate200,
    );

    return ThemeData(
      fontFamily: fontFamily,
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: canvas,
      visualDensity: VisualDensity.standard,
      textTheme: TextTheme(
        headlineSmall: TextStyle(
          fontFamily: fontFamily,
          fontSize: 24,
          height: 1.2,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.5,
          color: slate900,
        ),
        titleLarge: TextStyle(
          fontFamily: fontFamily,
          fontSize: 19,
          height: 1.25,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.25,
          color: slate900,
        ),
        titleMedium: TextStyle(
          fontFamily: fontFamily,
          fontSize: 15,
          height: 1.3,
          fontWeight: FontWeight.w700,
          color: slate900,
        ),
        bodyLarge: TextStyle(
          fontFamily: fontFamily,
          fontSize: 15,
          height: 1.5,
          color: slate700,
        ),
        bodyMedium: TextStyle(
          fontFamily: fontFamily,
          fontSize: 13.5,
          height: 1.45,
          color: slate600,
        ),
        labelLarge: TextStyle(
          fontFamily: fontFamily,
          fontSize: 14,
          fontWeight: FontWeight.w700,
        ),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: canvas,
        foregroundColor: slate900,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        systemOverlayStyle: palette.isDark
            ? SystemUiOverlayStyle.light
            : SystemUiOverlayStyle.dark,
        titleTextStyle: TextStyle(
          fontFamily: fontFamily,
          fontSize: 18,
          fontWeight: FontWeight.w700,
          color: slate900,
        ),
      ),
      cardTheme: CardThemeData(
        color: surface,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(24),
          side: BorderSide(color: slate200, width: 1),
        ),
      ),
      navigationBarTheme: NavigationBarThemeData(
        height: 72,
        backgroundColor: surface,
        elevation: 0,
        indicatorColor: indigo50,
        indicatorShape: const StadiumBorder(),
        labelBehavior: NavigationDestinationLabelBehavior.alwaysShow,
        iconTheme: WidgetStateProperty.resolveWith<IconThemeData>((states) {
          final selected = states.contains(WidgetState.selected);
          return IconThemeData(
            size: 22,
            color: selected ? indigo600 : slate500,
          );
        }),
        labelTextStyle: WidgetStateProperty.resolveWith<TextStyle>((states) {
          final selected = states.contains(WidgetState.selected);
          return TextStyle(
            fontFamily: fontFamily,
            fontSize: 12,
            fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
            color: selected ? indigo700 : slate500,
          );
        }),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: surface,
        selectedColor: indigo50,
        side: BorderSide(color: slate200),
        shape: const StadiumBorder(),
        labelStyle: TextStyle(
          fontFamily: fontFamily,
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: slate700,
        ),
        secondaryLabelStyle: TextStyle(
          fontFamily: fontFamily,
          fontSize: 12,
          fontWeight: FontWeight.w700,
          color: indigo700,
        ),
        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: slate50,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 14,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: slate200),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: slate200),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: indigo600, width: 1.6),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: indigo600,
          foregroundColor: onBrand,
          minimumSize: const Size(0, 50),
          padding: _buttonPadding,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
          ),
          textStyle: TextStyle(
            fontFamily: fontFamily,
            fontSize: 15,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: indigo600,
          foregroundColor: onBrand,
          minimumSize: const Size(0, 50),
          padding: _buttonPadding,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
          ),
          textStyle: TextStyle(
            fontFamily: fontFamily,
            fontSize: 15,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: slate900,
          minimumSize: const Size(0, 50),
          padding: _buttonPadding,
          side: BorderSide(color: slate200, width: 1.2),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          textStyle: TextStyle(
            fontFamily: fontFamily,
            fontSize: 15,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      dividerTheme: DividerThemeData(color: slate200, thickness: 1),
    );
  }
}
