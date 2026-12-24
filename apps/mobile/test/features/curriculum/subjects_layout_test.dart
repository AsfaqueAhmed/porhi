import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:mocktail/mocktail.dart';
import 'package:common/common.dart';
import 'package:porhi/features/auth/domain/usecases/auth_usecases.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';
import 'package:porhi/features/curriculum/domain/usecases/curriculum_usecases.dart';
import 'package:porhi/features/curriculum/presentation/subjects/controller/subjects_controller.dart';
import 'package:porhi/features/curriculum/presentation/subjects/view/subjects_view.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _GetSubjects extends Mock implements GetSubjectsUseCase {}

class _GetCachedSubjects extends Mock implements GetCachedSubjectsUseCase {}

class _GetDownloaded extends Mock implements GetDownloadedChaptersUseCase {}

class _GetActive extends Mock implements GetActiveCurriculumSubjectUseCase {}

class _SetActive extends Mock implements SetActiveCurriculumSubjectUseCase {}

class _GetUser extends Mock implements GetCachedUserUseCase {}

class _GetLanguage extends Mock implements GetLanguageUseCase {}

const _subjects = <SubjectEntity>[
  SubjectEntity(
    id: 'sub_ssc_ict',
    code: 'ssc_ict',
    nameBangla: 'তথ্য ও যোগাযোগ প্রযুক্তি',
    chapterCount: 6,
    topicCount: 35,
  ),
  SubjectEntity(
    id: 'sub_ssc_bgs',
    code: 'ssc_bgs',
    nameBangla: 'বাংলাদেশ ও বিশ্বপরিচয়',
    chapterCount: 16,
    topicCount: 80,
  ),
  SubjectEntity(id: 'sub_ssc_math', code: 'ssc_math', nameBangla: 'গণিত'),
];

SubjectsController _controller() {
  final getSubjects = _GetSubjects();
  final getCached = _GetCachedSubjects();
  final getDownloaded = _GetDownloaded();
  final getActive = _GetActive();
  final getUser = _GetUser();
  final getLanguage = _GetLanguage();
  when(
    () => getSubjects(program: any(named: 'program')),
  ).thenAnswer((_) async => const Right(_subjects));
  when(
    () => getCached(program: any(named: 'program')),
  ).thenAnswer((_) async => _subjects);
  when(() => getDownloaded()).thenAnswer((_) async => const []);
  when(() => getActive(any())).thenReturn('sub_ssc_ict');
  when(() => getUser()).thenReturn(null);
  when(() => getLanguage()).thenReturn('bn');
  return SubjectsController(
    getSubjectsUseCase: getSubjects,
    getCachedSubjectsUseCase: getCached,
    filterSubjectsUseCase: const FilterSubjectsUseCase(),
    getDownloadedChaptersUseCase: getDownloaded,
    getActiveSubjectUseCase: getActive,
    setActiveSubjectUseCase: _SetActive(),
    getCachedUserUseCase: getUser,
    getLanguageUseCase: getLanguage,
  );
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));
  tearDown(Get.reset);

  Future<void> open(
    WidgetTester tester, {
    double width = 393,
    double textScale = 1,
  }) async {
    tester.view.physicalSize = Size(width, 1400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    Get.put(_controller());
    await tester.pumpWidget(
      GetMaterialApp(
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: TextScaler.linear(textScale)),
          child: child!,
        ),
        home: const SubjectsView(),
      ),
    );
    await tester.pumpAndSettle();
  }

  Rect card(WidgetTester tester, String id) =>
      tester.getRect(find.byKey(Key('subject_card_$id')));

  testWidgets('starts as a grid with equally tall cards', (tester) async {
    await open(tester);
    final a = card(tester, 'sub_ssc_ict'), b = card(tester, 'sub_ssc_bgs');
    expect(a.top, b.top);
    expect(a.height, b.height);
    expect(b.left, greaterThan(a.right));
  });

  testWidgets('the switch shows a list and the choice is remembered', (
    tester,
  ) async {
    await open(tester);
    await tester.tap(find.byKey(const Key('subjects_layout_toggle')));
    await tester.pumpAndSettle();
    expect(
      card(tester, 'sub_ssc_bgs').top,
      greaterThan(card(tester, 'sub_ssc_ict').bottom),
    );

    final restarted = _controller();
    restarted.onInit();
    await tester.pumpAndSettle();
    expect(restarted.isGrid.value, isFalse);
  });

  testWidgets('large text on a small phone uses one column', (tester) async {
    await open(tester, width: 320, textScale: 1.6);
    expect(tester.takeException(), isNull);
    expect(
      card(tester, 'sub_ssc_bgs').top,
      greaterThan(card(tester, 'sub_ssc_ict').bottom),
    );
  });
}
