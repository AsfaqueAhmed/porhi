import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:mocktail/mocktail.dart';
import 'package:porhi/core/theme/app_theme_controller.dart';
import 'package:porhi/core/theme/porhi_text_scale.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/features/auth/domain/entities/auth_user_entity.dart';
import 'package:porhi/features/auth/domain/repositories/auth_repository.dart';
import 'package:porhi/features/auth/domain/usecases/auth_usecases.dart';
import 'package:porhi/features/dashboard/domain/repositories/student_repository.dart';
import 'package:porhi/features/dashboard/domain/usecases/student_usecases.dart';
import 'package:porhi/features/shell/presentation/main_shell/binding/main_shell_binding.dart';
import 'package:porhi/features/shell/presentation/main_shell/view/main_shell_view.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _MockAuthRepository extends Mock implements AuthRepository {}

class _MockStudentRepository extends Mock implements StudentRepository {}

void _registerUseCases(AuthRepository auth, StudentRepository student) {
  Get.put(AppThemeController(), permanent: true);
  Get.put(GetMeUseCase(auth));
  Get.put(UpdateProfileUseCase(auth));
  Get.put(SignOutUseCase(auth));
  Get.put(GetCachedUserUseCase(auth));
  Get.put(GetLanguageUseCase(auth));
  Get.put(SetLanguageUseCase(auth));
  Get.put(ClearOfflineDataUseCase(auth));
  Get.put(GetPendingSyncCountUseCase(student));
  Get.put(WatchPendingSyncCountUseCase(student));
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late _MockAuthRepository auth;
  late _MockStudentRepository student;

  setUp(() {
    Get.reset();
    SharedPreferences.setMockInitialValues({});
    auth = _MockAuthRepository();
    student = _MockStudentRepository();
    const user = AuthUserEntity(
      id: 'user-1',
      fullName: 'Student User',
      phoneNumber: '+8801700000000',
      role: 'STUDENT',
      selectedClass: StudentTrack.ssc,
    );
    var language = 'bn';
    when(() => auth.getLanguage()).thenAnswer((_) => language);
    when(() => auth.setLanguage(any())).thenAnswer((call) async {
      language = call.positionalArguments.first as String;
    });
    when(() => auth.getCachedUser()).thenReturn(user);
    when(() => auth.getMe()).thenAnswer((_) async => const Right(user));
    when(() => student.pendingSyncCount).thenReturn(0);
    when(
      () => student.watchPendingSyncCount(),
    ).thenAnswer((_) => Stream<int>.value(0));
  });

  tearDown(Get.reset);

  Future<void> openAccountTab(WidgetTester tester) async {
    tester.view.physicalSize = const Size(320, 700);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    Widget empty(BuildContext _) => const SizedBox.shrink();
    _registerUseCases(auth, student);
    await tester.pumpWidget(
      GetMaterialApp(
        theme: PorhiTheme.light,
        builder: (context, child) => PorhiTextScale(child: child!),
        initialRoute: '/home',
        getPages: <GetPage<dynamic>>[
          GetPage<dynamic>(
            name: '/home',
            page: () => MainShellView(
              tabBuilders: MainShellTabBuilders(
                homeBuilder: empty,
                subjectsBuilder: empty,
                plannerBuilder: empty,
                progressBuilder: empty,
              ),
            ),
            binding: MainShellBinding(),
          ),
        ],
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('shell_nav_অ্যাকাউন্ট')));
    await tester.pumpAndSettle();
  }

  Future<void> tapSetting(WidgetTester tester, String key) async {
    final target = find.byKey(Key(key));
    await tester.ensureVisible(target);
    await tester.pumpAndSettle();
    await tester.tap(target);
    await tester.pumpAndSettle();
  }

  testWidgets('changing the language updates the navigation bar at once', (
    tester,
  ) async {
    await openAccountTab(tester);
    expect(find.byKey(const Key('shell_nav_হোম')), findsOneWidget);

    await tapSetting(tester, 'language_toggle_en');
    expect(find.byKey(const Key('shell_nav_Home')), findsOneWidget);
    expect(find.byKey(const Key('shell_nav_Planner')), findsOneWidget);
    expect(find.byKey(const Key('shell_nav_হোম')), findsNothing);

    await tapSetting(tester, 'language_toggle_bn');
    expect(find.byKey(const Key('shell_nav_হোম')), findsOneWidget);
  });

  testWidgets('every text size applies to the app and fits a 320dp phone', (
    tester,
  ) async {
    await openAccountTab(tester);
    for (final size in PorhiTextSize.values.reversed) {
      await tapSetting(tester, 'text_size_${size.name}');
      final context = tester.element(find.byKey(const Key('logout_button')));
      expect(
        MediaQuery.textScalerOf(context).scale(10),
        closeTo(10 * size.factor, 0.001),
      );
      expect(tester.takeException(), isNull, reason: size.name);
    }
  });
}
