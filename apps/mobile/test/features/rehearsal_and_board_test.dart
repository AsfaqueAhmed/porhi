import 'dart:async';

import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:mocktail/mocktail.dart';
import 'package:network/network.dart';
import 'package:porhi/app/env.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/features/auth/domain/entities/auth_user_entity.dart';
import 'package:porhi/features/auth/domain/repositories/auth_repository.dart';
import 'package:porhi/features/auth/domain/usecases/auth_usecases.dart';
import 'package:porhi/features/board_archive/data/models/board_archive_models.dart';
import 'package:porhi/features/board_archive/domain/entities/board_archive_entities.dart';
import 'package:porhi/features/board_archive/domain/repositories/board_archive_repository.dart';
import 'package:porhi/features/board_archive/domain/usecases/board_archive_usecases.dart';
import 'package:porhi/features/board_archive/domain/utils/board_parser.dart';
import 'package:porhi/features/board_archive/presentation/board_archive/binding/board_archive_binding.dart';
import 'package:porhi/features/board_archive/presentation/board_archive/controller/board_archive_controller.dart';
import 'package:porhi/features/board_archive/presentation/board_archive/view/board_archive_view.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';
import 'package:porhi/features/curriculum/domain/repositories/curriculum_repository.dart';
import 'package:porhi/features/curriculum/domain/usecases/curriculum_usecases.dart';
import 'package:porhi/features/curriculum/presentation/curriculum/controller/chapter_index_controller.dart';
import 'package:porhi/features/curriculum/presentation/curriculum/view/chapter_index_view.dart';
import 'package:porhi/features/dashboard/domain/repositories/student_repository.dart';
import 'package:porhi/features/dashboard/domain/usecases/student_usecases.dart';
import 'package:porhi/features/exam/domain/entities/exam_entities.dart';
import 'package:porhi/features/exam/domain/repositories/exam_repository.dart';
import 'package:porhi/features/exam/domain/usecases/exam_usecases.dart';
import 'package:porhi/features/exam/presentation/exam_setup/controller/exam_setup_controller.dart';
import 'package:porhi/features/exam/presentation/exam_setup/view/exam_setup_view.dart';
import 'package:porhi/features/practice/domain/entities/practice_entities.dart';
import 'package:porhi/features/practice/domain/repositories/practice_repository.dart';
import 'package:porhi/features/practice/domain/usecases/practice_usecases.dart';
import 'package:porhi/features/practice/presentation/shared/cq_rubric_card.dart';
import 'package:porhi/features/practice/presentation/shared/explanation_layers_card.dart';
import 'package:porhi/features/rehearsal/data/models/rehearsal_models.dart';
import 'package:porhi/features/rehearsal/domain/entities/rehearsal_entities.dart';
import 'package:porhi/features/rehearsal/domain/repositories/rehearsal_repository.dart';
import 'package:porhi/features/rehearsal/domain/usecases/rehearsal_usecases.dart';
import 'package:porhi/features/rehearsal/presentation/rehearsal/binding/rehearsal_binding.dart';
import 'package:porhi/features/rehearsal/presentation/rehearsal/controller/rehearsal_controller.dart';
import 'package:porhi/features/rehearsal/presentation/rehearsal/view/rehearsal_view.dart';
import 'package:porhi/routes/app_pages.dart';
import 'package:porhi/routes/app_routes.dart';

class _MockRehearsalRepository extends Mock implements RehearsalRepository {}

class _MockBoardArchiveRepository extends Mock
    implements BoardArchiveRepository {}

class _MockCurriculumRepository extends Mock implements CurriculumRepository {}

class _MockPracticeRepository extends Mock implements PracticeRepository {}

class _MockStudentRepository extends Mock implements StudentRepository {}

class _MockAuthRepository extends Mock implements AuthRepository {}

class _MockExamRepository extends Mock implements ExamRepository {}

List<SubjectEntity> _sampleSubjects() => const <SubjectEntity>[
      SubjectEntity(
        id: 'sub_phy',
        code: 'ssc_physics',
        nameBangla: 'পদার্থবিজ্ঞান',
        program: StudentTrack.ssc,
        isReady: true,
      ),
      SubjectEntity(
        id: 'sub_chem',
        code: 'ssc_chemistry',
        nameBangla: 'রসায়ন',
        program: StudentTrack.ssc,
        isReady: true,
      ),
      SubjectEntity(
        id: 'sub_math',
        code: 'ssc_math',
        nameBangla: 'গণিত',
        program: StudentTrack.ssc,
        isReady: true,
      ),
    ];

ExamSessionStartEntity _samplePaperSession({
  required String sessionId,
  required String subjectId,
  int durationSeconds = 300,
}) {
  return ExamSessionStartEntity(
    sessionId: sessionId,
    testType: ExamTestType.subjectTest,
    subjectId: subjectId,
    totalQuestions: 2,
    durationSeconds: durationSeconds,
    negativeRatio: 0.25,
    questions: <ExamQuestionEntity>[
      ExamQuestionEntity(
        id: '${sessionId}_q1',
        topicId: 'top_1',
        stem: 'প্রশ্ন ১ ($subjectId): বেগের এসআই একক কী?',
        options: const <ExamOptionEntity>[
          ExamOptionEntity(id: 'opt_a', text: 'm/s'),
          ExamOptionEntity(id: 'opt_b', text: 'm/s²'),
          ExamOptionEntity(id: 'opt_c', text: 'N'),
          ExamOptionEntity(id: 'opt_d', text: 'J'),
        ],
      ),
      ExamQuestionEntity(
        id: '${sessionId}_q2',
        topicId: 'top_2',
        stem: 'প্রশ্ন ২ ($subjectId): বলের একক কোনটি?',
        options: const <ExamOptionEntity>[
          ExamOptionEntity(id: 'opt_a', text: 'নিউটন'),
          ExamOptionEntity(id: 'opt_b', text: 'জুল'),
          ExamOptionEntity(id: 'opt_c', text: 'ওয়াট'),
          ExamOptionEntity(id: 'opt_d', text: 'প্যাসকেল'),
        ],
      ),
    ],
  );
}

MultiExamRehearsalEntity _sampleRehearsal({
  required MultiRehearsalStatus status,
  int currentPaperIndex = 0,
  double? totalScore,
  int totalMarks = 4,
}) {
  return MultiExamRehearsalEntity(
    id: 'reh_1',
    titleBangla: 'SSC বিজ্ঞান ডাবল রিহার্সাল',
    program: 'SSC',
    currentPaperIndex: currentPaperIndex,
    status: status,
    totalScore: totalScore,
    totalMarks: totalMarks,
    startedAt: DateTime.utc(2026, 11, 12),
    submittedAt: status == MultiRehearsalStatus.completed
        ? DateTime.utc(2026, 11, 12, 1)
        : null,
    papers: <RehearsalPaperStateEntity>[
      RehearsalPaperStateEntity(
        paperIndex: 0,
        subjectId: 'sub_phy',
        subjectCode: 'ssc_physics',
        subjectNameBangla: 'পদার্থবিজ্ঞান',
        labelBangla: 'পত্র ১: পদার্থবিজ্ঞান',
        questionCount: 2,
        durationMinutes: 5,
        status: status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
            ? RehearsalPaperStatus.active
            : RehearsalPaperStatus.submitted,
        sessionId: 'sess_p1',
        score: status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
            ? null
            : 2.0,
        totalMarks: 2,
        correctCount:
            status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
                ? null
                : 2,
        wrongCount:
            status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
                ? null
                : 0,
        unansweredCount:
            status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
                ? null
                : 0,
        timeSpentSeconds:
            status == MultiRehearsalStatus.inProgress && currentPaperIndex == 0
                ? null
                : 45,
      ),
      RehearsalPaperStateEntity(
        paperIndex: 1,
        subjectId: 'sub_chem',
        subjectCode: 'ssc_chemistry',
        subjectNameBangla: 'রসায়ন',
        labelBangla: 'পত্র ২: রসায়ন',
        questionCount: 2,
        durationMinutes: 5,
        status: status == MultiRehearsalStatus.completed
            ? RehearsalPaperStatus.submitted
            : (status == MultiRehearsalStatus.inProgress &&
                    currentPaperIndex == 1
                ? RehearsalPaperStatus.active
                : RehearsalPaperStatus.pending),
        sessionId: status == MultiRehearsalStatus.intermission ? null : 'sess_p2',
        score: status == MultiRehearsalStatus.completed ? 1.5 : null,
        totalMarks: status == MultiRehearsalStatus.completed ? 2 : null,
        correctCount: status == MultiRehearsalStatus.completed ? 1 : null,
        wrongCount: status == MultiRehearsalStatus.completed ? 0 : null,
        unansweredCount: status == MultiRehearsalStatus.completed ? 1 : null,
        timeSpentSeconds: status == MultiRehearsalStatus.completed ? 30 : null,
      ),
    ],
  );
}

ChapterIndexController _buildChapterIndex(
  _MockCurriculumRepository curriculumRepo,
  _MockStudentRepository studentRepo,
  _MockAuthRepository authRepo,
  _MockBoardArchiveRepository boardRepo,
) =>
    ChapterIndexController(
      getChaptersUseCase: GetChaptersUseCase(curriculumRepo),
      getCachedChaptersUseCase: GetCachedChaptersUseCase(curriculumRepo),
      filterChaptersUseCase: FilterChaptersUseCase(),
      downloadChapterPackUseCase:
          DownloadChapterPackUseCase(curriculumRepo),
      removeChapterPackUseCase: RemoveChapterPackUseCase(curriculumRepo),
      getDownloadedChaptersUseCase:
          GetDownloadedChaptersUseCase(curriculumRepo),
      getOfflineChapterPackUseCase:
          GetOfflineChapterPackUseCase(curriculumRepo),
      getActiveSubjectUseCase:
          GetActiveCurriculumSubjectUseCase(curriculumRepo),
      getCachedOverviewUseCase: GetCachedOverviewUseCase(studentRepo),
      toggleBookmarkUseCase: ToggleBookmarkUseCase(studentRepo),
      patchCachedBookmarkUseCase: PatchCachedBookmarkUseCase(studentRepo),
      getCachedUserUseCase: GetCachedUserUseCase(authRepo),
      getLanguageUseCase: GetLanguageUseCase(authRepo),
      getBoardArchiveFiltersUseCase: GetBoardArchiveFiltersUseCase(boardRepo),
    );

BoardArchiveFiltersEntity _sampleFilters() => const BoardArchiveFiltersEntity(
      boards: <BoardFacetItemEntity>[
        BoardFacetItemEntity(
          key: BoardKey.dhaka,
          labelBangla: 'ঢাকা বোর্ড',
          labelEnglish: 'Dhaka Board',
          count: 12,
        ),
        BoardFacetItemEntity(
          key: BoardKey.rajshahi,
          labelBangla: 'রাজশাহী বোর্ড',
          labelEnglish: 'Rajshahi Board',
          count: 8,
        ),
      ],
      years: <YearFacetItemEntity>[
        YearFacetItemEntity(year: 2025, count: 10),
        YearFacetItemEntity(year: 2024, count: 10),
      ],
      subjects: <BoardSubjectFacetEntity>[
        BoardSubjectFacetEntity(
          id: 'sub_phy',
          code: 'ssc_physics',
          nameBangla: 'পদার্থবিজ্ঞান',
          program: 'SSC',
          count: 15,
        ),
        BoardSubjectFacetEntity(
          id: 'sub_hsc_chem',
          code: 'hsc_chemistry',
          nameBangla: 'উচ্চমাধ্যমিক রসায়ন',
          program: 'HSC',
          count: 5,
        ),
      ],
      totalVerifiedQuestions: 20,
    );

BoardQuestionItemEntity _sampleBoardMcq({String id = 'bq_mcq_1'}) {
  return BoardQuestionItemEntity(
    id: id,
    topicId: 'top_1',
    type: 'MCQ',
    stem: 'নিচের কোনটি স্কেলার রাশি?',
    options: const <PracticeOptionEntity>[
      PracticeOptionEntity(id: 'opt_a', text: 'কাজ', isCorrect: true),
      PracticeOptionEntity(id: 'opt_b', text: 'বল', isCorrect: false),
      PracticeOptionEntity(id: 'opt_c', text: 'বেগ', isCorrect: false),
      PracticeOptionEntity(id: 'opt_d', text: 'ত্বরণ', isCorrect: false),
    ],
    correctOption: 'opt_a',
    explanation: const ExplanationLayersEntity(
      directAnswer: 'সঠিক উত্তর: কাজ।',
      coreConcept: 'যে রাশির কেবল মান আছে দিক নেই তাকে স্কেলার রাশি বলে।',
      stepDerivation: 'কাজ = বল ও সরণের ডট গুণফল, তাই এটি স্কেলার।',
      proTipShortcut: 'কাজ, শক্তি, ক্ষমতা — সব স্কেলার!',
    ),
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০২৪',
    boardKey: BoardKey.dhaka,
    boardKeys: const <BoardKey>[BoardKey.dhaka],
    boardLabelBangla: 'ঢাকা বোর্ড',
    boardYear: 2024,
    isVerifiedBoard: true,
    subjectId: 'sub_phy',
    subjectCode: 'ssc_physics',
    subjectNameBangla: 'পদার্থবিজ্ঞান',
    program: 'SSC',
    chapterId: 'ch_1',
    chapterTitleBangla: 'বল ও গতি',
    topicTitleBangla: 'স্কেলার ও ভেক্টর',
  );
}

BoardQuestionItemEntity _sampleBoardCq({String id = 'bq_cq_1'}) {
  return BoardQuestionItemEntity(
    id: id,
    topicId: 'top_2',
    type: 'CQ_CREATIVE',
    stem: r'একটি গাড়ি স্থিরাবস্থা থেকে $2\text{ m/s}^2$ ত্বরণে ১০ সেকেন্ড চলল।',
    cqRubric: const CqRubricEntity(
      ka: CqRubricPartEntity(mark: 1, criteria: 'ত্বরণের সংজ্ঞা লিখতে হবে।'),
      kha: CqRubricPartEntity(mark: 2, criteria: 'বেগ-সময় লেখচিত্রের ঢাল ব্যাখ্যা।'),
      ga: CqRubricPartEntity(mark: 3, criteria: 'সঠিক সূত্রে অতিক্রান্ত দূরত্ব 100m নির্ণয়।'),
      gha: CqRubricPartEntity(mark: 4, criteria: 'গাণিতিক বিশ্লেষণসহ তুলনামূলক সিদ্ধান্ত।'),
    ),
    explanation: const ExplanationLayersEntity(
      directAnswer: 'গ-এর উত্তর: 100 মিটার।',
      stepDerivation: 's = ut + 0.5 a t^2 = 0 + 0.5 * 2 * 100 = 100 m',
    ),
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড ২০২৫',
    boardKey: BoardKey.rajshahi,
    boardKeys: const <BoardKey>[BoardKey.rajshahi],
    boardLabelBangla: 'রাজশাহী বোর্ড',
    boardYear: 2025,
    isVerifiedBoard: true,
    subjectId: 'sub_phy',
    subjectCode: 'ssc_physics',
    subjectNameBangla: 'পদার্থবিজ্ঞান',
    program: 'SSC',
    chapterId: 'ch_1',
    chapterTitleBangla: 'বল ও গতি',
    topicTitleBangla: 'গতির সমীকরণ',
  );
}

void main() {
  setUpAll(() {
    registerFallbackValue(const BoardArchiveQueryParams());
    registerFallbackValue(const CqSelfScoresEntity());
    registerFallbackValue(<RehearsalPaperInputEntity>[]);
    registerFallbackValue(<ExamAnswerInputEntity>[]);
  });

  setUp(() {
    Get.testMode = true;
    Get.reset();
  });

  tearDown(() {
    Get.reset();
  });

  group('Dart parseBoardSource & matchesBoardYearFilter parity', () {
    test('parses Bangla board name & Bangla digits', () {
      final parsed = parseBoardSource('ঢাকা বোর্ড ২০২৪');
      expect(parsed.boardKey, BoardKey.dhaka);
      expect(parsed.boardKeys, <BoardKey>[BoardKey.dhaka]);
      expect(parsed.boardLabelBangla, 'ঢাকা বোর্ড');
      expect(parsed.year, 2024);
      expect(parsed.isVerifiedBoard, isTrue);
    });

    test('supports Mymensingh spellings and legacy English board spellings', () {
      final mym1 = parseBoardSource('ময়মনসিংহ বোর্ড ২০২৩');
      final mym2 = parseBoardSource('ময়মনসিংহ বোর্ড ২০২৩');
      expect(mym1.boardKey, BoardKey.mymensingh);
      expect(mym2.boardKey, BoardKey.mymensingh);
      expect(mym1.year, 2023);

      expect(parseBoardSource('Chittagong Board 2022').boardKey,
          BoardKey.chattogram);
      expect(parseBoardSource('Chattogram Board 2024').boardKey,
          BoardKey.chattogram);
      expect(parseBoardSource('Comilla Board 2021').boardKey, BoardKey.cumilla);
      expect(parseBoardSource('Cumilla Board 2024').boardKey, BoardKey.cumilla);
      expect(parseBoardSource('Jessore Board 2020').boardKey, BoardKey.jashore);
      expect(parseBoardSource('Jashore Board 2024').boardKey, BoardKey.jashore);
      expect(parseBoardSource('Barisal Board 2021').boardKey, BoardKey.barishal);
      expect(parseBoardSource('Barishal Board 2024').boardKey, BoardKey.barishal);
    });

    test('parses multi-board strings and rejects explicit practice/model tags', () {
      final multi = parseBoardSource('ঢাকা ও সিলেট বোর্ড ২০২৪');
      expect(multi.boardKey, BoardKey.dhaka);
      expect(multi.boardKeys, <BoardKey>[BoardKey.dhaka, BoardKey.sylhet]);
      expect(multi.isVerifiedBoard, isTrue);

      final banglaModel = parseBoardSource('ঢাকা বোর্ড মডেল ২০২৪');
      expect(banglaModel.boardKey, BoardKey.dhaka);
      expect(banglaModel.isVerifiedBoard, isFalse);

      final englishPractice = parseBoardSource('Rajshahi Practice 2023');
      expect(englishPractice.boardKey, BoardKey.rajshahi);
      expect(englishPractice.isVerifiedBoard, isFalse);

      final empty = parseBoardSource('   ');
      expect(empty.boardKey, BoardKey.other);
      expect(empty.isVerifiedBoard, isFalse);
      expect(empty.year, isNull);
    });

    test('matchesBoardYearFilter handles ALL, 2024+, exact year, and Bangla digits', () {
      expect(matchesBoardYearFilter(null, 'ALL'), isTrue);
      expect(matchesBoardYearFilter(null, '2024+'), isFalse);
      expect(matchesBoardYearFilter(2024, '2024+'), isTrue);
      expect(matchesBoardYearFilter(2025, '2024+'), isTrue);
      expect(matchesBoardYearFilter(2023, '2024+'), isFalse);
      expect(matchesBoardYearFilter(2024, '২০২৪'), isTrue);
      expect(matchesBoardYearFilter(2024, '2024.5'), isFalse);
      expect(matchesBoardYearFilter(2023, '২০২৪'), isFalse);
    });
  });

  group('MultiExamRehearsalListModel BaseWrapperModel unwrapping', () {
    test('unwraps BaseWrapperModel json array cleanly', () {
      final model = MultiExamRehearsalListModel.fromJson(<String, dynamic>{
        'json': <Map<String, dynamic>>[
          <String, dynamic>{
            'id': 'reh_hist_1',
            'titleBangla': 'মডেল রিহার্সাল ১',
            'program': 'SSC',
            'currentPaperIndex': 1,
            'status': 'COMPLETED',
            'totalScore': 18.5,
            'totalMarks': 20,
            'startedAt': '2026-11-12T10:00:00.000Z',
            'submittedAt': '2026-11-12T10:30:00.000Z',
            'papers': const <Map<String, dynamic>>[],
          },
        ],
      });

      final items = model.toEntities();
      expect(items, hasLength(1));
      expect(items.first.id, 'reh_hist_1');
      expect(items.first.status, MultiRehearsalStatus.completed);
      expect(items.first.totalScore, 18.5);
    });
  });

  group('RehearsalController & RehearsalView', () {
    late _MockRehearsalRepository rehearsalRepo;
    late _MockCurriculumRepository curriculumRepo;
    late _MockAuthRepository authRepo;

    setUp(() {
      rehearsalRepo = _MockRehearsalRepository();
      curriculumRepo = _MockCurriculumRepository();
      authRepo = _MockAuthRepository();

      when(() => authRepo.getLanguage()).thenReturn('bn');
      when(() => curriculumRepo.getSubjects())
          .thenAnswer((_) async => Right(_sampleSubjects()));
      when(() => curriculumRepo.getCachedSubjects())
          .thenAnswer((_) async => _sampleSubjects());
      when(() => rehearsalRepo.getRehearsalHistory())
          .thenAnswer((_) async => const Right(<MultiExamRehearsalEntity>[]));
    });

    RehearsalController buildController() {
      return RehearsalController(
        startRehearsalUseCase: StartRehearsalUseCase(rehearsalRepo),
        getRehearsalHistoryUseCase: GetRehearsalHistoryUseCase(rehearsalRepo),
        getRehearsalUseCase: GetRehearsalUseCase(rehearsalRepo),
        startRehearsalPaperUseCase: StartRehearsalPaperUseCase(rehearsalRepo),
        submitRehearsalPaperUseCase: SubmitRehearsalPaperUseCase(rehearsalRepo),
        getSubjectsUseCase: GetSubjectsUseCase(curriculumRepo),
        getCachedSubjectsUseCase: GetCachedSubjectsUseCase(curriculumRepo),
        getLanguageUseCase: GetLanguageUseCase(authRepo),
        envConfig: const EnvConfig(apiBaseUrl: 'http://localhost:3001'),
      );
    }

    test('validates paper count <2 and >5 and normalizes Bangla numerals', () async {
      final useCase = StartRehearsalUseCase(rehearsalRepo);
      final tooFew = await useCase(
        titleBangla: 'টেস্ট',
        papers: const <RehearsalPaperInputEntity>[
          RehearsalPaperInputEntity(
            subjectId: 'sub_phy',
            questionCount: 5,
            durationMinutes: 5,
          ),
        ],
      );
      expect(tooFew.isLeft(), isTrue);

      final tooMany = await useCase(
        titleBangla: 'টেস্ট',
        papers: List<RehearsalPaperInputEntity>.generate(
          6,
          (i) => RehearsalPaperInputEntity(
            subjectId: 'sub_$i',
            questionCount: 5,
            durationMinutes: 5,
          ),
        ),
      );
      expect(tooMany.isLeft(), isTrue);

      final controller = Get.put(buildController());
      await Future<void>.delayed(Duration.zero);

      expect(controller.papers.length, 2);
      // Cannot remove below 2
      controller.removePaper(0);
      expect(controller.papers.length, 2);

      // Can add up to 5 and not beyond 5
      controller.addPaper();
      controller.addPaper();
      controller.addPaper();
      expect(controller.papers.length, 5);
      controller.addPaper();
      expect(controller.papers.length, 5);

      // Bangla numeral normalization
      controller.updatePaperQuestionCount(0, '১৫');
      controller.updatePaperDurationMinutes(0, '২০');
      expect(controller.papers[0].questionCount, 15);
      expect(controller.papers[0].durationMinutes, 20);
    });

    testWidgets(
      'full multi-paper flow: start -> Paper 1 solve -> submit -> INTERMISSION -> start Paper 2 -> COMPLETED summary',
      (tester) async {
        final p1Rehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.inProgress,
          currentPaperIndex: 0,
        );
        final p1Session = _samplePaperSession(
          sessionId: 'sess_p1',
          subjectId: 'sub_phy',
          durationSeconds: 120,
        );
        final intermissionRehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.intermission,
          currentPaperIndex: 1,
        );
        final p2Rehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.inProgress,
          currentPaperIndex: 1,
        );
        final p2Session = _samplePaperSession(
          sessionId: 'sess_p2',
          subjectId: 'sub_chem',
          durationSeconds: 120,
        );
        final completedRehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.completed,
          currentPaperIndex: 1,
          totalScore: 3.5,
          totalMarks: 4,
        );

        const paper1Result = ExamResultEntity(
          sessionId: 'sess_p1',
          testType: ExamTestType.subjectTest,
          subjectId: 'sub_phy',
          score: 2.0,
          totalQuestions: 2,
          correctCount: 2,
          wrongCount: 0,
          skippedCount: 0,
          durationSeconds: 120,
          negativeRatio: 0.25,
          negativeDeduction: 0,
        );
        const paper2Result = ExamResultEntity(
          sessionId: 'sess_p2',
          testType: ExamTestType.subjectTest,
          subjectId: 'sub_chem',
          score: 1.5,
          totalQuestions: 2,
          correctCount: 1,
          wrongCount: 0,
          skippedCount: 1,
          durationSeconds: 120,
          negativeRatio: 0.25,
          negativeDeduction: 0,
        );

        when(
          () => rehearsalRepo.startRehearsal(
            titleBangla: any(named: 'titleBangla'),
            program: any(named: 'program'),
            negativeRatio: any(named: 'negativeRatio'),
            papers: any(named: 'papers'),
          ),
        ).thenAnswer(
          (_) async => Right(
            RehearsalSessionEnvelopeEntity(
              rehearsal: p1Rehearsal,
              activeSession: p1Session,
            ),
          ),
        );

        when(
          () => rehearsalRepo.submitRehearsalPaper(
            rehearsalId: 'reh_1',
            paperIndex: 0,
            answers: any(named: 'answers'),
          ),
        ).thenAnswer(
          (_) async => Right(
            RehearsalPaperSubmitResultEntity(
              rehearsal: intermissionRehearsal,
              paperResult: paper1Result,
            ),
          ),
        );

        when(
          () => rehearsalRepo.startRehearsalPaper(
            rehearsalId: 'reh_1',
            paperIndex: 1,
          ),
        ).thenAnswer(
          (_) async => Right(
            RehearsalSessionEnvelopeEntity(
              rehearsal: p2Rehearsal,
              activeSession: p2Session,
            ),
          ),
        );

        when(
          () => rehearsalRepo.submitRehearsalPaper(
            rehearsalId: 'reh_1',
            paperIndex: 1,
            answers: any(named: 'answers'),
          ),
        ).thenAnswer(
          (_) async => Right(
            RehearsalPaperSubmitResultEntity(
              rehearsal: completedRehearsal,
              paperResult: paper2Result,
            ),
          ),
        );

        final controller = Get.put(buildController());

        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const RehearsalView(),
          ),
        );
        await tester.pumpAndSettle();

        // Stage 1: Setup view
        expect(find.byKey(const Key('rehearsal_start_btn')), findsOneWidget);
        await tester.ensureVisible(find.byKey(const Key('rehearsal_start_btn')));
        await tester.tap(find.byKey(const Key('rehearsal_start_btn')));
        await tester.pumpAndSettle();

        // Stage 2: Paper 1 active runner
        expect(controller.hasActiveTimer, isTrue);
        expect(find.textContaining('পত্র ১: পদার্থবিজ্ঞান'), findsWidgets);
        await tester.tap(find.byKey(const Key('rehearsal_option_opt_a')));
        await tester.pump();
        await tester.ensureVisible(
          find.byKey(const Key('rehearsal_submit_paper_btn')),
        );
        await tester.tap(find.byKey(const Key('rehearsal_submit_paper_btn')));
        await tester.pumpAndSettle();

        // Stage 3: Intermission
        expect(controller.hasActiveTimer, isFalse);
        expect(
          find.byKey(const Key('rehearsal_start_next_paper_btn')),
          findsOneWidget,
        );
        await tester.ensureVisible(
          find.byKey(const Key('rehearsal_start_next_paper_btn')),
        );
        await tester.tap(find.byKey(const Key('rehearsal_start_next_paper_btn')));
        await tester.pumpAndSettle();

        // Stage 2: Paper 2 active runner
        expect(controller.hasActiveTimer, isTrue);
        expect(find.textContaining('পত্র ২: রসায়ন'), findsWidgets);
        await tester.ensureVisible(
          find.byKey(const Key('rehearsal_submit_paper_btn')),
        );
        await tester.tap(find.byKey(const Key('rehearsal_submit_paper_btn')));
        await tester.pumpAndSettle();

        // Stage 4: Final COMPLETED summary
        expect(controller.hasActiveTimer, isFalse);
        expect(find.byKey(const Key('rehearsal_summary_view')), findsOneWidget);
        expect(find.byKey(const Key('rehearsal_new_btn')), findsOneWidget);
      },
    );

    testWidgets(
      'countdown auto-submits at 0, recovers on submit error, and disposes timer onClose',
      (tester) async {
        final p1Rehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.inProgress,
          currentPaperIndex: 0,
        );
        final shortSession = _samplePaperSession(
          sessionId: 'sess_short',
          subjectId: 'sub_phy',
          durationSeconds: 2,
        );
        final intermissionRehearsal = _sampleRehearsal(
          status: MultiRehearsalStatus.intermission,
          currentPaperIndex: 1,
        );
        const paper1Result = ExamResultEntity(
          sessionId: 'sess_short',
          testType: ExamTestType.subjectTest,
          subjectId: 'sub_phy',
          score: 0,
          totalQuestions: 2,
          correctCount: 0,
          wrongCount: 0,
          skippedCount: 2,
          durationSeconds: 2,
          negativeRatio: 0.25,
          negativeDeduction: 0,
        );

        var submitAttempts = 0;
        when(
          () => rehearsalRepo.startRehearsal(
            titleBangla: any(named: 'titleBangla'),
            program: any(named: 'program'),
            negativeRatio: any(named: 'negativeRatio'),
            papers: any(named: 'papers'),
          ),
        ).thenAnswer(
          (_) async => Right(
            RehearsalSessionEnvelopeEntity(
              rehearsal: p1Rehearsal,
              activeSession: shortSession,
            ),
          ),
        );
        when(
          () => rehearsalRepo.submitRehearsalPaper(
            rehearsalId: 'reh_1',
            paperIndex: 0,
            answers: any(named: 'answers'),
          ),
        ).thenAnswer((_) async {
          submitAttempts++;
          if (submitAttempts == 1) {
            return Left(
              ErrorResponse(
                message: 'Temporary network error',
                data: ApiResponseErrorType.noInternet,
              ),
            );
          }
          return Right(
            RehearsalPaperSubmitResultEntity(
              rehearsal: intermissionRehearsal,
              paperResult: paper1Result,
            ),
          );
        });

        final controller = Get.put(buildController());
        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const RehearsalView(),
          ),
        );
        await tester.pumpAndSettle();

        await controller.startRehearsal();
        await tester.pump();
        expect(controller.hasActiveTimer, isTrue);

        // Advance 2 seconds to hit 0 and trigger autosubmit (fails first time)
        await tester.pump(const Duration(seconds: 2));
        await tester.pump();
        expect(submitAttempts, 1);
        expect(controller.errorMessage.value, isNotNull);
        expect(controller.isSubmitting.value, isFalse);

        // Retry manually after error recovery
        await controller.submitActivePaper();
        await tester.pump();
        expect(submitAttempts, 2);
        expect(
          controller.rehearsal.value?.status,
          MultiRehearsalStatus.intermission,
        );

        // Dispose via Get.delete verifies timer & controllers dispose cleanly
        await Get.delete<RehearsalController>(force: true);
        expect(controller.hasActiveTimer, isFalse);
      },
    );

    testWidgets('RehearsalView renders cleanly at 320dp without overflow', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(320, 760);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);

      Get.put(buildController());
      await tester.pumpWidget(
        GetMaterialApp(
          theme: PorhiTheme.light,
          home: const RehearsalView(),
        ),
      );
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    });
  });

  group('BoardArchiveController & BoardArchiveView', () {
    late _MockBoardArchiveRepository boardRepo;
    late _MockPracticeRepository practiceRepo;
    late _MockStudentRepository studentRepo;
    late _MockAuthRepository authRepo;

    setUp(() {
      boardRepo = _MockBoardArchiveRepository();
      practiceRepo = _MockPracticeRepository();
      studentRepo = _MockStudentRepository();
      authRepo = _MockAuthRepository();

      when(() => authRepo.getLanguage()).thenReturn('bn');
      when(() => boardRepo.getFilters())
          .thenAnswer((_) async => Right(_sampleFilters()));
    });

    BoardArchiveController buildController() {
      return BoardArchiveController(
        getFiltersUseCase: GetBoardArchiveFiltersUseCase(boardRepo),
        getQuestionsUseCase: GetBoardArchiveQuestionsUseCase(boardRepo),
        submitCqSelfAssessUseCase: SubmitCqSelfAssessUseCase(practiceRepo),
        toggleBookmarkUseCase: ToggleBookmarkUseCase(studentRepo),
        getLanguageUseCase: GetLanguageUseCase(authRepo),
        getCachedUserUseCase: GetCachedUserUseCase(authRepo),
        envConfig: const EnvConfig(apiBaseUrl: 'http://localhost:3001'),
      );
    }

    test('loadQuestions guards stale responses with generation counter', () async {
      final firstCompleter =
          Completer<Either<ErrorResponse, BoardArchivePageEntity>>();
      final secondCompleter =
          Completer<Either<ErrorResponse, BoardArchivePageEntity>>();

      var callCount = 0;
      when(() => boardRepo.getQuestions(any())).thenAnswer((_) {
        callCount++;
        if (callCount == 1) return firstCompleter.future;
        return secondCompleter.future;
      });

      final controller = Get.put(buildController());
      // Let onInit fire call 1, then immediately trigger a new filter load (call 2)
      await Future<void>.delayed(Duration.zero);
      controller.selectBoard('DHAKA');

      // Resolve newer call 2 first
      secondCompleter.complete(
        Right(
          BoardArchivePageEntity(
            items: <BoardQuestionItemEntity>[_sampleBoardMcq(id: 'bq_new')],
            total: 1,
            page: 1,
            limit: 15,
            totalPages: 1,
          ),
        ),
      );
      await Future<void>.delayed(Duration.zero);

      expect(controller.questions.map((e) => e.id).toList(), <String>['bq_new']);
      expect(controller.isLoading.value, isFalse);

      // Now resolve stale call 1 with different item — must be ignored!
      firstCompleter.complete(
        Right(
          BoardArchivePageEntity(
            items: <BoardQuestionItemEntity>[_sampleBoardMcq(id: 'bq_stale')],
            total: 1,
            page: 1,
            limit: 15,
            totalPages: 1,
          ),
        ),
      );
      await Future<void>.delayed(Duration.zero);

      expect(controller.questions.map((e) => e.id).toList(), <String>['bq_new']);
    });

    testWidgets(
      'MCQ interactive solve hides answer before selection then reveals ExplanationLayersCard, CQ reveals CqRubricCard, and pagination works',
      (tester) async {
        final page1 = BoardArchivePageEntity(
          items: <BoardQuestionItemEntity>[
            _sampleBoardMcq(id: 'bq_mcq_1'),
            _sampleBoardCq(id: 'bq_cq_1'),
          ],
          total: 3,
          page: 1,
          limit: 2,
          totalPages: 2,
        );
        final page2 = BoardArchivePageEntity(
          items: <BoardQuestionItemEntity>[
            _sampleBoardMcq(id: 'bq_mcq_2'),
          ],
          total: 3,
          page: 2,
          limit: 2,
          totalPages: 2,
        );

        when(() => boardRepo.getQuestions(any())).thenAnswer((inv) async {
          final q = inv.positionalArguments.first as BoardArchiveQueryParams;
          if (q.page == 2) return Right(page2);
          return Right(page1);
        });

        when(
          () => practiceRepo.submitCqSelfAssess(
            questionId: any(named: 'questionId'),
            selfScores: any(named: 'selfScores'),
            topicId: any(named: 'topicId'),
          ),
        ).thenAnswer(
          (_) async => const Right(
            CqSelfAssessResultEntity(
              questionId: 'bq_cq_1',
              selfScores: CqSelfScoresEntity(ka: 1, kha: 1),
              totalScore: 2,
            ),
          ),
        );

        Get.put(buildController());
        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const BoardArchiveView(),
          ),
        );
        await tester.pumpAndSettle();

        // Answer & ExplanationLayersCard must NOT be visible before MCQ option selection
        expect(find.byType(ExplanationLayersCard), findsNothing);
        expect(find.textContaining('সঠিক উত্তর: কাজ'), findsNothing);

        // Tap MCQ option
        final mcqOptFinder =
            find.byKey(const Key('board_mcq_opt_bq_mcq_1_opt_a'));
        await tester.scrollUntilVisible(
          mcqOptFinder,
          200,
          scrollable: find.byType(Scrollable).first,
        );
        await tester.pumpAndSettle();
        await tester.tap(mcqOptFinder);
        await tester.pumpAndSettle();

        // Explanation remains collapsed until user chooses to view it.
        expect(find.byType(ExplanationLayersCard), findsNothing);
        final explainToggle = find.text('ব্যাখ্যা দেখো').first;
        expect(explainToggle, findsOneWidget);
        await tester.ensureVisible(explainToggle);
        await tester.tap(explainToggle);
        await tester.pumpAndSettle();

        // Now ExplanationLayersCard is revealed
        expect(find.byType(ExplanationLayersCard), findsOneWidget);
        expect(find.textContaining('সঠিক উত্তর: কাজ'), findsOneWidget);

        // CQ item renders shared CqRubricCard and expands rubric on tap
        final cqToggleFinder = find.byKey(const Key('cq_toggle_rubric_btn'));
        await tester.scrollUntilVisible(
          cqToggleFinder,
          200,
          scrollable: find.byType(Scrollable).first,
        );
        await tester.pumpAndSettle();
        expect(find.byType(CqRubricCard), findsOneWidget);
        await tester.tap(cqToggleFinder);
        await tester.pumpAndSettle();
        expect(find.byKey(const Key('cq_rubric_revealed_box')), findsOneWidget);

        // Pagination to page 2
        final nextPageFinder = find.byKey(const Key('board_next_page_btn'));
        await tester.scrollUntilVisible(
          nextPageFinder,
          200,
          scrollable: find.byType(Scrollable).first,
        );
        await tester.pumpAndSettle();
        await tester.tap(nextPageFinder);
        await tester.pumpAndSettle();

        verify(
          () => boardRepo.getQuestions(
            any(that: isA<BoardArchiveQueryParams>().having((p) => p.page, 'page', 2)),
          ),
        ).called(1);
      },
    );

    testWidgets('shows error+retry state and empty state cleanly', (tester) async {
      var attempt = 0;
      when(() => boardRepo.getQuestions(any())).thenAnswer((_) async {
        attempt++;
        if (attempt == 1) {
          return Left(
            ErrorResponse(
              message: 'Server unreachable',
              data: ApiResponseErrorType.noInternet,
            ),
          );
        }
        return const Right(
          BoardArchivePageEntity(
            items: <BoardQuestionItemEntity>[],
            total: 0,
            page: 1,
            limit: 15,
            totalPages: 1,
          ),
        );
      });

      Get.put(buildController());
      await tester.pumpWidget(
        GetMaterialApp(
          theme: PorhiTheme.light,
          home: const BoardArchiveView(),
        ),
      );
      await tester.pumpAndSettle();

      await tester.scrollUntilVisible(
        find.byKey(const Key('board_retry_btn')),
        200,
        scrollable: find.byType(Scrollable).first,
      );
      expect(find.byKey(const Key('board_retry_btn')), findsOneWidget);
      expect(find.text('Server unreachable'), findsOneWidget);
      await tester.ensureVisible(find.byKey(const Key('board_retry_btn')));
      await tester.pumpAndSettle();
      clearInteractions(boardRepo);
      await tester.tap(find.byKey(const Key('board_retry_btn')));
      await tester.pumpAndSettle();

      expect(find.byKey(const Key('board_empty_state')), findsOneWidget);
      // The subject names come with the filters, which failed as well.
      verify(() => boardRepo.getFilters()).called(1);
    });

    testWidgets('BoardArchiveView renders cleanly at 320dp without overflow', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(320, 760);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);

      when(() => boardRepo.getQuestions(any())).thenAnswer(
        (_) async => Right(
          BoardArchivePageEntity(
            items: <BoardQuestionItemEntity>[
              _sampleBoardMcq(),
              _sampleBoardCq(),
            ],
            total: 2,
            page: 1,
            limit: 15,
            totalPages: 1,
          ),
        ),
      );

      Get.put(buildController());
      await tester.pumpWidget(
        GetMaterialApp(
          theme: PorhiTheme.light,
          home: const BoardArchiveView(),
        ),
      );
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    });
  });

  group('Route registration, ordering, and clean disposal', () {
    testWidgets(
      'AppRoutes.examRehearsal resolves to RehearsalView before /exam/:chapterId and AppRoutes.boardArchive resolves to BoardArchiveView, disposing controllers on pop',
      (tester) async {
        final rehearsalRepo = _MockRehearsalRepository();
        final boardRepo = _MockBoardArchiveRepository();
        final curriculumRepo = _MockCurriculumRepository();
        final practiceRepo = _MockPracticeRepository();
        final studentRepo = _MockStudentRepository();
        final authRepo = _MockAuthRepository();

        when(() => authRepo.getLanguage()).thenReturn('bn');
        when(() => curriculumRepo.getSubjects())
            .thenAnswer((_) async => Right(_sampleSubjects()));
        when(() => curriculumRepo.getCachedSubjects())
            .thenAnswer((_) async => _sampleSubjects());
        when(() => rehearsalRepo.getRehearsalHistory())
            .thenAnswer((_) async => const Right(<MultiExamRehearsalEntity>[]));
        when(() => boardRepo.getFilters())
            .thenAnswer((_) async => Right(_sampleFilters()));
        when(() => boardRepo.getQuestions(any())).thenAnswer(
          (_) async => const Right(
            BoardArchivePageEntity(
              items: <BoardQuestionItemEntity>[],
              total: 0,
              page: 1,
              limit: 15,
              totalPages: 1,
            ),
          ),
        );

        Get.put(StartRehearsalUseCase(rehearsalRepo));
        Get.put(GetRehearsalHistoryUseCase(rehearsalRepo));
        Get.put(GetRehearsalUseCase(rehearsalRepo));
        Get.put(StartRehearsalPaperUseCase(rehearsalRepo));
        Get.put(SubmitRehearsalPaperUseCase(rehearsalRepo));
        Get.put(GetSubjectsUseCase(curriculumRepo));
        Get.put(GetCachedSubjectsUseCase(curriculumRepo));
        Get.put(GetBoardArchiveFiltersUseCase(boardRepo));
        Get.put(GetBoardArchiveQuestionsUseCase(boardRepo));
        Get.put(SubmitCqSelfAssessUseCase(practiceRepo));
        Get.put(ToggleBookmarkUseCase(studentRepo));
        Get.put(GetLanguageUseCase(authRepo));
        Get.put(GetCachedUserUseCase(authRepo));

        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            initialRoute: '/root',
            getPages: <GetPage<dynamic>>[
              GetPage(
                name: '/root',
                page: () => const Scaffold(body: Center(child: Text('Root'))),
              ),
              ...AppPages.routes,
            ],
          ),
        );
        await tester.pumpAndSettle();

        // 1. Navigate to /exam/rehearsal -> must open RehearsalView (NOT ExamSetupView!)
        unawaited(Get.toNamed(AppRoutes.examRehearsal));
        await tester.pumpAndSettle();
        expect(find.byType(RehearsalView), findsOneWidget);
        expect(Get.isRegistered<RehearsalController>(), isTrue);

        // Pop -> RehearsalController must be disposed (no fenix: true)
        Get.back<void>();
        await tester.pumpAndSettle();
        expect(Get.isRegistered<RehearsalController>(), isFalse);

        // 2. Navigate to /board-archive -> must open BoardArchiveView
        unawaited(Get.toNamed(AppRoutes.boardArchive));
        await tester.pumpAndSettle();
        expect(find.byType(BoardArchiveView), findsOneWidget);
        expect(Get.isRegistered<BoardArchiveController>(), isTrue);

        // Pop -> BoardArchiveController must be disposed (no fenix: true)
        Get.back<void>();
        await tester.pumpAndSettle();
        expect(Get.isRegistered<BoardArchiveController>(), isFalse);

        // Verify binding types exist cleanly
        expect(RehearsalBinding(), isA<Bindings>());
        expect(BoardArchiveBinding(), isA<Bindings>());
      },
    );
  });

  group('Fix Round 1: Model parsing & CQ subQuestions', () {
    test(
      'MultiExamRehearsalListModel unwraps {json: {items: [...]}} and {json: [...]} cleanly',
      () {
        final mapWrapped = MultiExamRehearsalListModel.fromJson(<String, dynamic>{
          'json': <String, dynamic>{
            'items': <Map<String, dynamic>>[
              <String, dynamic>{
                'id': 'reh_wrap_1',
                'titleBangla': 'Wrapped Rehearsal',
                'papers': <Map<String, dynamic>>[],
              },
            ],
          },
        });
        expect(mapWrapped.items.length, 1);
        expect(mapWrapped.items.first.id, 'reh_wrap_1');

        final listWrapped = MultiExamRehearsalListModel.fromJson(<String, dynamic>{
          'json': <Map<String, dynamic>>[
            <String, dynamic>{
              'id': 'reh_wrap_2',
              'titleBangla': 'Array Wrapped',
              'papers': <Map<String, dynamic>>[],
            },
          ],
        });
        expect(listWrapped.items.length, 1);
        expect(listWrapped.items.first.id, 'reh_wrap_2');
      },
    );

    test(
      'RehearsalSessionEnvelopeModel & RehearsalPaperSubmitResultModel parse wrapped responses',
      () {
        final env = RehearsalSessionEnvelopeModel.fromJson(<String, dynamic>{
          'json': <String, dynamic>{
            'rehearsal': <String, dynamic>{
              'id': 'reh_m1',
              'titleBangla': 'মডেল রিহার্সাল',
              'status': 'IN_PROGRESS',
              'currentPaperIndex': 0,
              'totalMarks': 2,
              'papers': <Map<String, dynamic>>[
                <String, dynamic>{
                  'paperIndex': 0,
                  'subjectId': 'sub_phy',
                  'labelBangla': 'পত্র ১',
                  'questionCount': 2,
                  'durationMinutes': 5,
                  'status': 'ACTIVE',
                  'sessionId': 'sess_1',
                },
              ],
            },
            'activeSession': <String, dynamic>{
              'sessionId': 'sess_1',
              'durationSeconds': 300,
              'questions': <Map<String, dynamic>>[
                <String, dynamic>{
                  'id': 'q_1',
                  'stem': 'প্রশ্ন ১',
                  'options': <Map<String, dynamic>>[
                    <String, dynamic>{'id': 'a', 'text': 'উত্তর ক'},
                  ],
                },
              ],
            },
          },
        }).toEntity();

        expect(env.rehearsal.id, 'reh_m1');
        expect(env.activeSession, isNotNull);
        expect(env.activeSession!.questions.first.id, 'q_1');

        final submit = RehearsalPaperSubmitResultModel.fromJson(<String, dynamic>{
          'json': <String, dynamic>{
            'rehearsal': <String, dynamic>{
              'id': 'reh_m1',
              'titleBangla': 'মডেল রিহার্সাল',
              'status': 'INTERMISSION',
              'currentPaperIndex': 1,
              'totalMarks': 2,
              'papers': <Map<String, dynamic>>[
                <String, dynamic>{
                  'paperIndex': 0,
                  'subjectId': 'sub_phy',
                  'labelBangla': 'পত্র ১',
                  'questionCount': 2,
                  'durationMinutes': 5,
                  'status': 'SUBMITTED',
                  'sessionId': 'sess_1',
                  'score': 2,
                  'totalMarks': 2,
                },
              ],
            },
            'paperResult': <String, dynamic>{
              'score': 2,
              'totalMarks': 2,
              'correctCount': 2,
              'wrongCount': 0,
              'unansweredCount': 0,
              'results': <Map<String, dynamic>>[],
            },
          },
        }).toEntity(paperIndex: 0);

        expect(submit.rehearsal.status, MultiRehearsalStatus.intermission);
        expect(submit.paperResult.score, 2);
      },
    );

    test(
      'BoardArchiveResponseModel preserves questionText and modelAnswer alongside criteria in CQ subQuestions',
      () {
        final model = BoardArchiveResponseModel.fromJson(<String, dynamic>{
          'json': <String, dynamic>{
            'total': 1,
            'page': 1,
            'limit': 15,
            'totalPages': 1,
            'items': <Map<String, dynamic>>[
              <String, dynamic>{
                'id': 'bq_cq_merge',
                'type': 'CQ_CREATIVE',
                'stem': 'উদ্দীপক',
                'boardSource': 'ঢাকা বোর্ড ২০২৪',
                'cqRubric': <String, dynamic>{
                  'subQuestions': <Map<String, dynamic>>[
                    <String, dynamic>{
                      'marks': 1,
                      'questionText': 'বেগ কাকে বলে?',
                      'modelAnswer': 'নির্দিষ্ট দিকে সরণের হার।',
                      'criteria': 'সংজ্ঞা সঠিক হতে হবে।',
                    },
                    <String, dynamic>{
                      'marks': 2,
                      'criteria': 'ব্যাখ্যা থাকতে হবে।',
                    },
                  ],
                },
              },
            ],
          },
        });
        final item = model.toEntity().items.first;
        expect(item.cqRubric, isNotNull);
        expect(item.cqRubric!.ka, isNotNull);
        expect(item.cqRubric!.ka!.mark, 1);
        expect(item.cqRubric!.ka!.criteria, contains('বেগ কাকে বলে?'));
        expect(item.cqRubric!.ka!.criteria, contains('নির্দিষ্ট দিকে সরণের হার।'));
        expect(item.cqRubric!.ka!.criteria, contains('সংজ্ঞা সঠিক হতে হবে।'));
        expect(item.cqRubric!.kha!.criteria, 'ব্যাখ্যা থাকতে হবে।');
      },
    );
  });

  group('Fix Round 1: BoardArchiveController edge cases & program filter', () {
    late _MockBoardArchiveRepository boardRepo;
    late _MockPracticeRepository practiceRepo;
    late _MockStudentRepository studentRepo;
    late _MockAuthRepository authRepo;

    setUp(() {
      boardRepo = _MockBoardArchiveRepository();
      practiceRepo = _MockPracticeRepository();
      studentRepo = _MockStudentRepository();
      authRepo = _MockAuthRepository();

      when(() => authRepo.getLanguage()).thenReturn('bn');
      when(() => boardRepo.getFilters())
          .thenAnswer((_) async => Right(_sampleFilters()));
      when(() => boardRepo.getQuestions(any())).thenAnswer(
        (_) async => Right(
          BoardArchivePageEntity(
            items: <BoardQuestionItemEntity>[
              _sampleBoardMcq(),
              _sampleBoardCq(),
            ],
            total: 2,
            page: 1,
            limit: 15,
            totalPages: 2,
          ),
        ),
      );
    });

    BoardArchiveController buildController() => BoardArchiveController(
          getFiltersUseCase: GetBoardArchiveFiltersUseCase(boardRepo),
          getQuestionsUseCase: GetBoardArchiveQuestionsUseCase(boardRepo),
          submitCqSelfAssessUseCase: SubmitCqSelfAssessUseCase(practiceRepo),
          toggleBookmarkUseCase: ToggleBookmarkUseCase(studentRepo),
          getLanguageUseCase: GetLanguageUseCase(authRepo),
          getCachedUserUseCase: GetCachedUserUseCase(authRepo),
          envConfig: const EnvConfig(
            apiBaseUrl: 'https://example.test',
          ),
        );

    test(
      'uses the account track as program and keeps it after resetFilters',
      () async {
        when(() => authRepo.getCachedUser()).thenReturn(
          const AuthUserEntity(id: 'stu_1', selectedClass: StudentTrack.hsc),
        );
        final c = Get.put(buildController());
        await Future<void>.delayed(const Duration(milliseconds: 20));

        c.selectBoard('DHAKA');
        c.resetFilters();
        await Future<void>.delayed(const Duration(milliseconds: 20));

        final programs = verify(() => boardRepo.getQuestions(captureAny()))
            .captured
            .cast<BoardArchiveQueryParams>()
            .map((q) => q.program)
            .toSet();
        expect(programs, <String>{'HSC'});
        expect(c.filteredSubjects.every((s) => s.program == 'HSC'), isTrue);
        expect(c.hasActiveFilters, isFalse);
      },
    );

    test(
      'search debounce is cancelled when selectBoard/goToPage runs',
      () async {
        final c = Get.put(buildController());
        await Future<void>.delayed(const Duration(milliseconds: 20));
        clearInteractions(boardRepo);

        c.onSearchChanged('ভেক্টর');
        c.selectBoard('DHAKA');
        await Future<void>.delayed(const Duration(milliseconds: 420));

        // Only the explicit selectBoard load ran, debounce did NOT double-fire
        verify(() => boardRepo.getQuestions(any())).called(1);
      },
    );

    test(
      'submitSearch, clearSearch, toggleBookmark double-tap guard, and submitCqSelfAssess error surfacing',
      () async {
        final bookmarkCompleter = Completer<Either<ErrorResponse, bool>>();
        final cqCompleter =
            Completer<Either<ErrorResponse, CqSelfAssessResultEntity>>();

        when(
          () => studentRepo.toggleBookmark(
            itemId: any(named: 'itemId'),
            itemType: any(named: 'itemType'),
            titleBangla: any(named: 'titleBangla'),
            subtitleBangla: any(named: 'subtitleBangla'),
            href: any(named: 'href'),
          ),
        ).thenAnswer((_) => bookmarkCompleter.future);

        when(
          () => practiceRepo.submitCqSelfAssess(
            questionId: any(named: 'questionId'),
            selfScores: any(named: 'selfScores'),
            topicId: any(named: 'topicId'),
          ),
        ).thenAnswer((_) => cqCompleter.future);

        final c = Get.put(buildController());
        await Future<void>.delayed(const Duration(milliseconds: 20));

        c.searchController.text = 'তরঙ্গ';
        c.submitSearch();
        await Future<void>.delayed(const Duration(milliseconds: 10));
        expect(c.searchQuery.value, 'তরঙ্গ');

        c.clearSearch();
        await Future<void>.delayed(const Duration(milliseconds: 10));
        expect(c.searchQuery.value, isEmpty);

        final mcq = _sampleBoardMcq();
        final b1 = c.toggleBookmark(mcq);
        final b2 = c.toggleBookmark(mcq);
        bookmarkCompleter.complete(const Right(true));
        await Future.wait(<Future<void>>[b1, b2]);
        expect(c.bookmarkedIds.contains(mcq.id), isTrue);
        verify(
          () => studentRepo.toggleBookmark(
            itemId: mcq.id,
            itemType: 'QUESTION',
            titleBangla: any(named: 'titleBangla'),
            subtitleBangla: any(named: 'subtitleBangla'),
            href: any(named: 'href'),
          ),
        ).called(1);

        final cq = _sampleBoardCq();
        final s1 = c.submitCqSelfAssess(
          cq,
          const CqSelfScoresEntity(ka: 1, kha: 0, ga: 0, gha: 0),
        );
        final s2 = c.submitCqSelfAssess(
          cq,
          const CqSelfScoresEntity(ka: 1, kha: 0, ga: 0, gha: 0),
        );
        cqCompleter.complete(
          Left(
            ErrorResponse(
              message: '   ',
              data: ApiResponseErrorType.serverError,
            ),
          ),
        );
        await Future.wait(<Future<void>>[s1, s2]);
        verify(
          () => practiceRepo.submitCqSelfAssess(
            questionId: cq.id,
            selfScores: any(named: 'selfScores'),
            topicId: cq.topicId,
          ),
        ).called(1);
        expect(c.cqErrorMessage.value, isNotNull);
        expect(c.cqErrorMessage.value!.trim(), isNotEmpty);
        expect(c.cqResults[cq.id]?.totalScore, 1);
      },
    );

    test(
      'goToPage rolls back / keeps previous currentPage on error and clears interaction state on success',
      () async {
        var page2ShouldFail = true;
        when(() => boardRepo.getQuestions(any())).thenAnswer((invocation) async {
          final q =
              invocation.positionalArguments.first as BoardArchiveQueryParams;
          if (q.page == 2 && page2ShouldFail) {
            return Left(
              ErrorResponse(
                message: '   ',
                data: ApiResponseErrorType.serverError,
              ),
            );
          }
          return Right(
            BoardArchivePageEntity(
              items: <BoardQuestionItemEntity>[
                _sampleBoardMcq(id: 'bq_p${q.page}'),
              ],
              total: 30,
              page: q.page,
              limit: 15,
              totalPages: 2,
            ),
          );
        });

        final c = Get.put(buildController());
        await Future<void>.delayed(const Duration(milliseconds: 20));
        c.selectMcqOption(_sampleBoardMcq(id: 'bq_p1'), 'opt_a');
        expect(c.selectedMcqOptions['bq_p1'], 'opt_a');

        c.goToPage(2);
        await Future<void>.delayed(const Duration(milliseconds: 20));
        expect(c.currentPage.value, 1);
        expect(c.errorMessage.value, isNotNull);
        expect(c.errorMessage.value!.trim(), isNotEmpty);
        expect(c.selectedMcqOptions['bq_p1'], 'opt_a');

        page2ShouldFail = false;
        c.goToPage(2);
        await Future<void>.delayed(const Duration(milliseconds: 20));
        expect(c.currentPage.value, 2);
        expect(c.selectedMcqOptions, isEmpty);
      },
    );

    testWidgets(
      'BoardArchiveView picks filters from sheets, shows the account track instead of program chips, updates total badge to totalQuestions, and has zero 320dp + 1.3x textScale overflow',
      (tester) async {
        tester.view.physicalSize = const Size(320, 760);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);

        when(() => boardRepo.getQuestions(any())).thenAnswer(
          (_) async => Right(
            BoardArchivePageEntity(
              items: <BoardQuestionItemEntity>[
                _sampleBoardMcq(),
                _sampleBoardCq(),
              ],
              total: 7,
              page: 1,
              limit: 15,
              totalPages: 1,
            ),
          ),
        );

        Get.put(buildController());
        await tester.pumpWidget(
          MediaQuery(
            data: const MediaQueryData(
              size: Size(320, 760),
              textScaler: TextScaler.linear(1.3),
            ),
            child: GetMaterialApp(
              theme: PorhiTheme.light,
              home: const BoardArchiveView(),
            ),
          ),
        );
        await tester.pumpAndSettle();

        expect(find.textContaining('HSC'), findsNothing);
        expect(find.textContaining('এসএসসি (SSC)'), findsOneWidget);

        await tester.ensureVisible(find.byKey(const Key('board_board_field')));
        await tester.pumpAndSettle();
        await tester.tap(find.byKey(const Key('board_board_field')));
        await tester.pumpAndSettle();
        expect(find.text('সকল বোর্ড'), findsNWidgets(2)); // field and sheet
        await tester.tap(find.byKey(const Key('board_option_RAJSHAHI')));
        await tester.pumpAndSettle();
        expect(Get.find<BoardArchiveController>().selectedBoard.value, 'RAJSHAHI');
        expect(find.text('রাজশাহী বোর্ড'), findsOneWidget);
        expect(find.textContaining('৭'), findsWidgets);
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      'shows the subject name when the filter list arrives after the questions',
      (tester) async {
        final pending = Completer<Either<ErrorResponse, BoardArchiveFiltersEntity>>();
        when(() => boardRepo.getFilters()).thenAnswer((_) => pending.future);

        final controller = Get.put(buildController());
        controller.selectedSubjectId.value = 'sub_ssc_physics';
        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const BoardArchiveView(),
          ),
        );
        await tester.pumpAndSettle();
        expect(find.text('সকল বিষয়'), findsOneWidget);

        pending.complete(
          const Right(
            BoardArchiveFiltersEntity(
              subjects: <BoardSubjectFacetEntity>[
                BoardSubjectFacetEntity(
                  id: 'sub_ssc_physics',
                  nameBangla: 'পদার্থবিজ্ঞান',
                  count: 6,
                ),
              ],
            ),
          ),
        );
        await tester.pumpAndSettle();
        expect(find.text('সকল বিষয়'), findsNothing);
        expect(find.text('পদার্থবিজ্ঞান'), findsOneWidget);
      },
    );
  });

  group('Fix Round 1: RehearsalController & RehearsalView fixes', () {
    late _MockRehearsalRepository rehearsalRepo;
    late _MockCurriculumRepository curriculumRepo;
    late _MockAuthRepository authRepo;

    setUp(() {
      rehearsalRepo = _MockRehearsalRepository();
      curriculumRepo = _MockCurriculumRepository();
      authRepo = _MockAuthRepository();

      when(() => authRepo.getLanguage()).thenReturn('bn');
      when(() => curriculumRepo.getCachedSubjects())
          .thenAnswer((_) async => _sampleSubjects());
      when(() => curriculumRepo.getSubjects())
          .thenAnswer((_) async => Right(_sampleSubjects()));
      when(() => rehearsalRepo.getRehearsalHistory())
          .thenAnswer((_) async => const Right(<MultiExamRehearsalEntity>[]));
    });

    RehearsalController buildController() => RehearsalController(
          startRehearsalUseCase: StartRehearsalUseCase(rehearsalRepo),
          getRehearsalHistoryUseCase:
              GetRehearsalHistoryUseCase(rehearsalRepo),
          getRehearsalUseCase: GetRehearsalUseCase(rehearsalRepo),
          startRehearsalPaperUseCase:
              StartRehearsalPaperUseCase(rehearsalRepo),
          submitRehearsalPaperUseCase:
              SubmitRehearsalPaperUseCase(rehearsalRepo),
          getSubjectsUseCase: GetSubjectsUseCase(curriculumRepo),
          getCachedSubjectsUseCase: GetCachedSubjectsUseCase(curriculumRepo),
          getLanguageUseCase: GetLanguageUseCase(authRepo),
          envConfig: const EnvConfig(
            apiBaseUrl: 'https://example.test',
          ),
        );

    testWidgets(
      'PaperConfigCard preserves Bangla numeral typing, blocks empty field on Start, and preset card applies template',
      (tester) async {
        final controller = Get.put(buildController());
        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const RehearsalView(),
          ),
        );
        await tester.pumpAndSettle();

        // Tap preset chip
        await tester.ensureVisible(
          find.byKey(const Key('rehearsal_preset_hsc_triple_mock')),
        );
        await tester.tap(
          find.byKey(const Key('rehearsal_preset_hsc_triple_mock')),
        );
        await tester.pumpAndSettle();
        expect(controller.papers.length, 3);
        expect(controller.papers.first.questionCount, 25);

        // Type Bangla numeral '১৫' into paper 0 question count -> must stay '১৫'
        final qFieldFinder = find.byKey(const Key('rehearsal_paper_qcount_0'));
        await tester.ensureVisible(qFieldFinder);
        await tester.enterText(qFieldFinder, '১৫');
        await tester.pump();
        final qField = tester.widget<TextField>(qFieldFinder);
        expect(qField.controller?.text, '১৫');
        expect(controller.papers.first.questionCount, 15);
        expect(controller.papers.first.hasValidQuestionCount, isTrue);

        // Clear field -> must mark invalid and block startRehearsal()
        await tester.enterText(qFieldFinder, '');
        await tester.pump();
        expect(controller.papers.first.hasValidQuestionCount, isFalse);

        await controller.startRehearsal();
        await tester.pump();
        expect(controller.errorMessage.value, isNotNull);
        verifyNever(
          () => rehearsalRepo.startRehearsal(
            titleBangla: any(named: 'titleBangla'),
            program: any(named: 'program'),
            negativeRatio: any(named: 'negativeRatio'),
            papers: any(named: 'papers'),
          ),
        );
      },
    );

    testWidgets(
      'inProgress with activeSession == null renders recovery card instead of summary, resetToSetup clears busy flags, and stepper + stages fit 320dp',
      (tester) async {
        tester.view.physicalSize = const Size(320, 760);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);

        final controller = Get.put(buildController());
        await tester.pumpWidget(
          MediaQuery(
            data: const MediaQueryData(textScaler: TextScaler.linear(1.3)),
            child: GetMaterialApp(
              theme: PorhiTheme.light,
              home: const RehearsalView(),
            ),
          ),
        );
        await tester.pumpAndSettle();

        // 1. inProgress with activeSession == null -> recovery view, NOT summary
        controller.rehearsal.value = _sampleRehearsal(
          status: MultiRehearsalStatus.inProgress,
          currentPaperIndex: 0,
        );
        controller.activeSession.value = null;
        await tester.pumpAndSettle();
        expect(find.byKey(const Key('rehearsal_recovery_view')), findsOneWidget);
        expect(find.byKey(const Key('rehearsal_summary_view')), findsNothing);
        expect(tester.takeException(), isNull);

        // 2. Active runner with stepper at 320dp
        controller.activeSession.value = _samplePaperSession(
          sessionId: 'sess_p1',
          subjectId: 'sub_phy',
        );
        await tester.pumpAndSettle();
        expect(find.byKey(const Key('rehearsal_active_stepper')), findsOneWidget);
        expect(find.byKey(const Key('rehearsal_step_chip_0')), findsOneWidget);
        expect(find.byKey(const Key('rehearsal_step_chip_1')), findsOneWidget);
        expect(tester.takeException(), isNull);

        // 3. Intermission at 320dp
        controller.rehearsal.value = _sampleRehearsal(
          status: MultiRehearsalStatus.intermission,
          currentPaperIndex: 1,
        );
        controller.activeSession.value = null;
        await tester.pumpAndSettle();
        expect(
          find.byKey(const Key('rehearsal_intermission_view')),
          findsOneWidget,
        );
        expect(tester.takeException(), isNull);

        // 4. Final Summary at 320dp + resetToSetup clears stuck busy flags
        controller.rehearsal.value = _sampleRehearsal(
          status: MultiRehearsalStatus.completed,
          currentPaperIndex: 1,
          totalScore: 3.5,
        );
        controller.isStarting.value = true;
        controller.isSubmitting.value = true;
        await tester.pumpAndSettle();
        expect(find.byKey(const Key('rehearsal_summary_view')), findsOneWidget);
        expect(tester.takeException(), isNull);

        controller.resetToSetup();
        expect(controller.isStarting.value, isFalse);
        expect(controller.isSubmitting.value, isFalse);
        expect(controller.rehearsal.value, isNull);
      },
    );
  });

  group('Entry navigation & double-tap guards', () {
    testWidgets(
      'ExamSetupController.openMultiSubjectRehearsal and ChapterIndexView board_archive_btn guard against double-tap',
      (tester) async {
        final examRepo = _MockExamRepository();
        final curriculumRepo = _MockCurriculumRepository();
        final studentRepo = _MockStudentRepository();
        final authRepo = _MockAuthRepository();
        final rehearsalRepo = _MockRehearsalRepository();
        final boardRepo = _MockBoardArchiveRepository();
        final practiceRepo = _MockPracticeRepository();

        when(() => authRepo.getLanguage()).thenReturn('bn');
        when(() => authRepo.getCachedUser()).thenReturn(null);
        when(() => curriculumRepo.getSubjects())
            .thenAnswer((_) async => Right(_sampleSubjects()));
        when(() => curriculumRepo.getCachedSubjects())
            .thenAnswer((_) async => _sampleSubjects());
        when(() => curriculumRepo.getCachedChapters(any()))
            .thenAnswer((_) async => const <ChapterEntity>[]);
        when(() => curriculumRepo.getChapters(any()))
            .thenAnswer((_) async => const Right(<ChapterEntity>[]));
        when(() => curriculumRepo.getActiveSubjectId(any()))
            .thenReturn('sub_phy');
        when(
          () => curriculumRepo.getDownloadedChapters(
            subjectId: any(named: 'subjectId'),
          ),
        ).thenAnswer((_) async => const <DownloadedChapterEntity>[]);
        when(
          () => studentRepo.getCachedOverview(
            subjectId: any(named: 'subjectId'),
          ),
        ).thenAnswer((_) async => null);
        when(() => studentRepo.getActiveSubjectId(any()))
            .thenReturn('sub_phy');
        when(() => examRepo.getLatestExamDraft())
            .thenAnswer((_) async => null);
        when(() => rehearsalRepo.getRehearsalHistory())
            .thenAnswer((_) async => const Right(<MultiExamRehearsalEntity>[]));
        when(() => boardRepo.getFilters())
            .thenAnswer((_) async => Right(_sampleFilters()));
        when(() => boardRepo.getQuestions(any())).thenAnswer(
          (_) async => const Right(
            BoardArchivePageEntity(
              items: <BoardQuestionItemEntity>[],
              total: 0,
              page: 1,
              limit: 15,
              totalPages: 1,
            ),
          ),
        );

        Get.put(StartRehearsalUseCase(rehearsalRepo));
        Get.put(GetRehearsalHistoryUseCase(rehearsalRepo));
        Get.put(GetRehearsalUseCase(rehearsalRepo));
        Get.put(StartRehearsalPaperUseCase(rehearsalRepo));
        Get.put(SubmitRehearsalPaperUseCase(rehearsalRepo));
        Get.put(GetSubjectsUseCase(curriculumRepo));
        Get.put(GetCachedSubjectsUseCase(curriculumRepo));
        Get.put(GetBoardArchiveFiltersUseCase(boardRepo));
        Get.put(GetBoardArchiveQuestionsUseCase(boardRepo));
        Get.put(SubmitCqSelfAssessUseCase(practiceRepo));
        Get.put(ToggleBookmarkUseCase(studentRepo));
        Get.put(GetLanguageUseCase(authRepo));
        Get.put(GetCachedUserUseCase(authRepo));

        final examSetup = Get.put(
          ExamSetupController(
            startExamUseCase: StartExamUseCase(examRepo),
            getLatestExamDraftUseCase: GetLatestExamDraftUseCase(examRepo),
            deleteExamDraftUseCase: DeleteExamDraftUseCase(examRepo),
            resumeExamSessionUseCase: ResumeExamSessionUseCase(examRepo),
            getCachedChaptersUseCase: GetCachedChaptersUseCase(curriculumRepo),
            getCachedSubjectsUseCase: GetCachedSubjectsUseCase(curriculumRepo),
            getCachedUserUseCase: GetCachedUserUseCase(authRepo),
            getActiveSubjectIdUseCase:
                GetActiveSubjectIdUseCase(studentRepo),
            getLanguageUseCase: GetLanguageUseCase(authRepo),
          ),
        );

        Get.put(
          _buildChapterIndex(curriculumRepo, studentRepo, authRepo, boardRepo),
        );

        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            initialRoute: '/chapter-entry',
            getPages: <GetPage<dynamic>>[
              GetPage(
                name: '/chapter-entry',
                page: () => const ChapterIndexView(),
              ),
              GetPage(
                name: '/exam-setup-entry',
                page: () => const ExamSetupView(),
              ),
              ...AppPages.routes,
            ],
          ),
        );
        await tester.pumpAndSettle();

        // Double-tap board_archive_btn in ChapterIndexView -> navigates once
        final boardBtn = find.byKey(const Key('board_archive_btn'));
        expect(boardBtn, findsOneWidget);
        await tester.tap(boardBtn);
        await tester.tap(boardBtn, warnIfMissed: false);
        await tester.pumpAndSettle();
        expect(find.byType(BoardArchiveView), findsOneWidget);
        final opened = verify(() => boardRepo.getQuestions(captureAny()))
          ..called(1);
        expect(
          (opened.captured.single as BoardArchiveQueryParams).subjectId,
          'sub_phy',
        );

        Get.back<void>();
        await tester.pumpAndSettle();

        // Test ExamSetupController.openMultiSubjectRehearsal double-tap guard
        unawaited(examSetup.openMultiSubjectRehearsal());
        unawaited(examSetup.openMultiSubjectRehearsal());
        await tester.pumpAndSettle();
        expect(find.byType(RehearsalView), findsOneWidget);
        verify(() => rehearsalRepo.getRehearsalHistory()).called(1);
      },
    );

    testWidgets(
      'ChapterIndexView hides the board bank button when the bank has nothing for the subject',
      (tester) async {
        final curriculumRepo = _MockCurriculumRepository();
        final studentRepo = _MockStudentRepository();
        final authRepo = _MockAuthRepository();
        final boardRepo = _MockBoardArchiveRepository();
        when(() => authRepo.getLanguage()).thenReturn('bn');
        when(() => authRepo.getCachedUser()).thenReturn(null);
        when(() => curriculumRepo.getCachedChapters(any()))
            .thenAnswer((_) async => const <ChapterEntity>[]);
        when(() => curriculumRepo.getChapters(any()))
            .thenAnswer((_) async => const Right(<ChapterEntity>[]));
        when(() => curriculumRepo.getActiveSubjectId(any()))
            .thenReturn('sub_without_board_questions');
        when(
          () => curriculumRepo.getDownloadedChapters(
            subjectId: any(named: 'subjectId'),
          ),
        ).thenAnswer((_) async => const <DownloadedChapterEntity>[]);
        when(
          () => studentRepo.getCachedOverview(
            subjectId: any(named: 'subjectId'),
          ),
        ).thenAnswer((_) async => null);
        when(() => boardRepo.getFilters())
            .thenAnswer((_) async => Right(_sampleFilters()));

        Get.put(
          _buildChapterIndex(curriculumRepo, studentRepo, authRepo, boardRepo),
        );
        await tester.pumpWidget(
          GetMaterialApp(
            theme: PorhiTheme.light,
            home: const ChapterIndexView(),
          ),
        );
        await tester.pumpAndSettle();

        expect(find.byType(ChapterIndexView), findsOneWidget);
        expect(find.byKey(const Key('board_archive_btn')), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );
  });
}
