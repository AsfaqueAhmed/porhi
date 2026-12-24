import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:mocktail/mocktail.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/features/auth/domain/entities/auth_user_entity.dart';
import 'package:porhi/features/auth/domain/repositories/auth_repository.dart';
import 'package:porhi/features/auth/domain/usecases/auth_usecases.dart';
import 'package:porhi/features/auth/presentation/account/controller/account_controller.dart';
import 'package:porhi/features/auth/presentation/account/view/account_view.dart';
import 'package:porhi/routes/app_routes.dart';
import 'package:shared_preferences/shared_preferences.dart';

class MockAuthRepository extends Mock implements AuthRepository {}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late MockAuthRepository mockRepository;
  late AppThemeController themeController;

  setUp(() {
    Get.reset();
    SharedPreferences.setMockInitialValues({});
    mockRepository = MockAuthRepository();
    themeController = Get.put<AppThemeController>(
      AppThemeController(),
      permanent: true,
    );

    const user = AuthUserEntity(
      id: 'user-1',
      fullName: 'Student User',
      phoneNumber: '+8801700000000',
      role: 'STUDENT',
      selectedClass: StudentTrack.ssc,
    );

    when(() => mockRepository.getCachedUser()).thenReturn(user);
    when(
      () => mockRepository.getMe(),
    ).thenAnswer((_) async => const Right(user));
  });

  tearDown(() {
    Get.reset();
  });

  AccountController makeController(AppLanguage lang) {
    when(
      () => mockRepository.getLanguage(),
    ).thenReturn(lang == AppLanguage.bn ? 'bn' : 'en');
    return AccountController(
      getMeUseCase: GetMeUseCase(mockRepository),
      updateProfileUseCase: UpdateProfileUseCase(mockRepository),
      signOutUseCase: SignOutUseCase(mockRepository),
      getCachedUserUseCase: GetCachedUserUseCase(mockRepository),
      getLanguageUseCase: GetLanguageUseCase(mockRepository),
      setLanguageUseCase: SetLanguageUseCase(mockRepository),
      clearOfflineDataUseCase: ClearOfflineDataUseCase(mockRepository),
    );
  }

  testWidgets(
    'theme picker bottom sheet shows colours and modes in Bangla and selects Blue',
    (tester) async {
      final accountController = makeController(AppLanguage.bn);
      Get.put<AccountController>(accountController);

      await tester.pumpWidget(
        GetMaterialApp(
          theme: PorhiTheme.light,
          initialRoute: AppRoutes.account,
          getPages: <GetPage<dynamic>>[
            GetPage<dynamic>(
              name: AppRoutes.account,
              page: () => const AccountView(),
            ),
          ],
        ),
      );
      await tester.pumpAndSettle();

      // Scroll until theme picker tile is visible
      final themeTile = find.byKey(const Key('account_theme_tile'));
      await tester.scrollUntilVisible(
        themeTile,
        100,
        scrollable: find.byType(Scrollable).first,
      );
      await tester.pumpAndSettle();
      expect(themeTile, findsOneWidget);

      await tester.tap(themeTile);
      await tester.pumpAndSettle();

      final sheetFinder = find.byType(BottomSheet);
      expect(sheetFinder, findsOneWidget);

      for (final label in <String>[
        'সবুজ',
        'সমুদ্র',
        'বেরি',
        'গ্রাফাইট',
        'নীল',
        'বেগুনি',
        'কমলা',
        'আলো',
        'ডার্ক',
        'অটো',
      ]) {
        expect(
          find.descendant(of: sheetFinder, matching: find.text(label)),
          findsOneWidget,
        );
      }

      await tester.ensureVisible(find.byKey(const Key('color_theme_blue')));
      await tester.tap(find.byKey(const Key('color_theme_blue')));
      await tester.pumpAndSettle();

      expect(themeController.selected.value, PorhiColorTheme.blue);
      expect(find.text('নীল • আলো'), findsOneWidget);
    },
  );

  testWidgets(
    'theme picker displays English labels when app language is EN and selects Blue',
    (tester) async {
      final accountController = makeController(AppLanguage.en);
      accountController.language.value = AppLanguage.en;
      Get.put<AccountController>(accountController);

      await tester.pumpWidget(
        GetMaterialApp(
          theme: PorhiTheme.light,
          initialRoute: AppRoutes.account,
          getPages: <GetPage<dynamic>>[
            GetPage<dynamic>(
              name: AppRoutes.account,
              page: () => const AccountView(),
            ),
          ],
        ),
      );
      await tester.pumpAndSettle();

      final themeTile = find.byKey(const Key('account_theme_tile'));
      await tester.scrollUntilVisible(
        themeTile,
        100,
        scrollable: find.byType(Scrollable).first,
      );
      await tester.pumpAndSettle();

      await tester.tap(themeTile);
      await tester.pumpAndSettle();

      final sheetFinder = find.byType(BottomSheet);
      expect(sheetFinder, findsOneWidget);

      // Check English labels
      for (final label in <String>[
        'Green',
        'Ocean',
        'Berry',
        'Graphite',
        'Blue',
        'Purple',
        'Orange',
        'Light',
        'Dark',
        'Auto',
      ]) {
        expect(
          find.descendant(of: sheetFinder, matching: find.text(label)),
          findsOneWidget,
        );
      }

      // Choices apply at once and the sheet stays open to compare them.
      await tester.ensureVisible(find.byKey(const Key('color_theme_blue')));
      await tester.tap(find.byKey(const Key('color_theme_blue')));
      await tester.pumpAndSettle();
      await tester.ensureVisible(find.text('Dark'));
      await tester.tap(find.text('Dark'));
      await tester.pumpAndSettle();

      expect(sheetFinder, findsOneWidget);
      expect(themeController.selected.value, PorhiColorTheme.blue);
      expect(themeController.mode.value, ThemeMode.dark);
      expect(find.text('Blue • Dark'), findsOneWidget);
    },
  );
}
