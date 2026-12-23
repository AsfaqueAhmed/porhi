import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/app/env.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/content/rich_content_parser.dart';
import 'package:porhi/core/widgets/interactive_lab/interactive_lab_card.dart';
import 'package:porhi/core/widgets/lesson_audio_player.dart';
import 'package:porhi/core/widgets/rich_content/audio_player_tile.dart';
import 'package:porhi/core/widgets/rich_content/rich_content_view.dart';
import 'package:porhi/features/content_report/domain/entities/content_report_entity.dart';
import 'package:porhi/features/content_report/presentation/report_sheet/report_content_sheet.dart';
import 'package:porhi/features/lesson/domain/entities/lesson_entities.dart';
import 'package:porhi/features/lesson/presentation/lesson/controller/lesson_controller.dart';
import 'package:porhi/features/lesson/presentation/lesson/widgets/lesson_notes_sheet.dart';
import 'package:porhi/features/lesson/presentation/lesson/widgets/lesson_quick_check_card.dart';

class LessonView extends GetView<LessonController> {
  final EnvConfig? envConfig;
  final LessonAudioBackend Function()? audioBackendFactory;
  final LessonTtsBackend Function()? ttsBackendFactory;
  final InteractiveWebViewBuilder? webViewBuilder;

  const LessonView({
    super.key,
    this.envConfig,
    this.audioBackendFactory,
    this.ttsBackendFactory,
    this.webViewBuilder,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Obx(() {
          final lang = controller.language.value;
          final offline = controller.isOfflineMode.value;
          final title = controller.chapterTitle.value.isNotEmpty
              ? controller.chapterTitle.value
              : (controller.lesson.value?.titleBangla ??
                    AppStrings.tr('পাঠ', 'Lesson', lang));
          return Row(
            children: <Widget>[
              Flexible(
                child: Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (offline) ...<Widget>[
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 3,
                  ),
                  decoration: BoxDecoration(
                    color: PorhiTheme.amber100,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    AppStrings.t('common.offline', lang),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: PorhiTheme.amber800,
                    ),
                  ),
                ),
              ],
            ],
          );
        }),
      ),
      body: Obx(() {
        final lang = controller.language.value;
        final currentLesson = controller.lesson.value;
        final loading = controller.isLoading.value;
        final error = controller.errorMessage.value;

        if (loading && currentLesson == null) {
          return const Center(child: CircularProgressIndicator());
        }

        if (error != null && currentLesson == null) {
          return Center(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: <Widget>[
                  Icon(
                    Icons.menu_book_outlined,
                    size: 48,
                    color: PorhiTheme.slate400,
                  ),
                  const SizedBox(height: 12),
                  Text(
                    error,
                    textAlign: TextAlign.center,
                    style: TextStyle(color: PorhiTheme.slate700),
                  ),
                  const SizedBox(height: 16),
                  ElevatedButton.icon(
                    onPressed: () => controller.loadTopic(),
                    icon: const Icon(Icons.refresh_rounded),
                    label: Text(AppStrings.t('action.retry', lang)),
                  ),
                ],
              ),
            ),
          );
        }

        if (currentLesson == null) {
          return Center(
            child: Text(
              AppStrings.t('common.noData', lang),
              style: TextStyle(color: PorhiTheme.slate600),
            ),
          );
        }

        final statusMsg = controller.statusMessage.value;
        final isStatusErr = controller.isStatusError.value;
        final quickQuestion = controller.currentQuickQuestion;
        final prev = controller.prevTopic.value;
        final next = controller.nextTopic.value;

        return RefreshIndicator(
          onRefresh: () => controller.loadTopic(),
          child: ListView(
            // A new lesson starts at its top, even when the old one was scrolled.
            key: ValueKey<String>('lesson_scroll_${currentLesson.id}'),
            controller: controller.scrollController,
            // The floating lab button must not cover the previous/next buttons.
            padding: EdgeInsets.fromLTRB(
              18,
              16,
              18,
              _findLessonLab(currentLesson) == null ? 28 : 96,
            ),
            children: <Widget>[
              if (statusMsg != null) ...<Widget>[
                _StatusBanner(message: statusMsg, isError: isStatusErr),
                const SizedBox(height: 12),
              ],
              _LessonHeaderCard(
                lesson: currentLesson,
                chapterTitle: controller.chapterTitle.value.isNotEmpty
                    ? controller.chapterTitle.value
                    : currentLesson.chapterTitle,
                topicPosition: controller.topicPosition.value,
                totalTopics: controller.totalTopicsInChapter.value,
                language: lang,
              ),
              const SizedBox(height: 14),
              if (currentLesson.learningGoal.trim().isNotEmpty) ...<Widget>[
                _LearningGoalCard(
                  learningGoal: currentLesson.learningGoal,
                  language: lang,
                  envConfig: envConfig,
                ),
                const SizedBox(height: 12),
              ],
              _ExplanationCard(
                lesson: currentLesson,
                language: lang,
                envConfig: envConfig,
                feedbackChoice: controller.feedbackChoice.value,
                isSubmittingFeedback: controller.isSubmittingFeedback.value,
                onSubmitFeedback: controller.submitExplanationFeedback,
                interactiveBuilder: (_, _, _, _) => const SizedBox.shrink(),
              ),
              if (currentLesson.importantTerms.isNotEmpty) ...<Widget>[
                const SizedBox(height: 14),
                _ImportantTermsCard(
                  terms: currentLesson.importantTerms,
                  language: lang,
                  envConfig: envConfig,
                ),
              ],
              if (currentLesson.workedExample != null) ...<Widget>[
                const SizedBox(height: 14),
                _WorkedExampleCard(
                  example: currentLesson.workedExample!,
                  language: lang,
                  envConfig: envConfig,
                ),
              ],
              if (currentLesson.memoryAid != null &&
                  currentLesson.memoryAid!.trim().isNotEmpty) ...<Widget>[
                const SizedBox(height: 14),
                _MemoryAidCard(
                  memoryAid: currentLesson.memoryAid!,
                  language: lang,
                  envConfig: envConfig,
                ),
              ],
              if (quickQuestion != null ||
                  controller.isQuickCheckCompleted.value) ...<Widget>[
                const SizedBox(height: 16),
                LessonQuickCheckCard(
                  language: lang,
                  question: quickQuestion ?? controller.quickQuestions.first,
                  questionIndex: controller.currentQuestionIndex.value,
                  totalQuestions: controller.quickQuestions.length,
                  selectedOptionId: controller.selectedOptionId.value,
                  submitResult: controller.quickCheckResult.value,
                  isSubmitting: controller.isSubmittingQuickCheck.value,
                  isCompleted: controller.isQuickCheckCompleted.value,
                  correctCount: controller.quickCheckCorrectCount,
                  onSelectOption: controller.submitQuickCheckAnswer,
                  onNextQuestion: controller.nextQuickQuestion,
                  onRestart: controller.restartQuickCheck,
                  envConfig: envConfig,
                ),
              ],
              if (prev != null || next != null) ...<Widget>[
                const SizedBox(height: 16),
                _PrevNextTopicRow(
                  language: lang,
                  prevTopic: prev,
                  nextTopic: next,
                  onSelectTopic: controller.switchToTopic,
                ),
              ],
            ],
          ),
        );
      }),
      floatingActionButton: Obx(() {
        final currentLesson = controller.lesson.value;
        if (currentLesson == null || _findLessonLab(currentLesson) == null) {
          return const SizedBox.shrink();
        }
        final lang = controller.language.value;
        return FloatingActionButton.extended(
          key: const Key('lesson_lab_fab'),
          heroTag: 'lesson_lab_fab',
          onPressed: () => _openLessonLab(context, currentLesson, lang),
          icon: const Icon(Icons.science_rounded),
          label: Text(AppStrings.tr('ল্যাব দেখুন', 'Open lab', lang)),
        );
      }),
      bottomNavigationBar: Obx(() {
        final currentLesson = controller.lesson.value;
        if (currentLesson == null) return const SizedBox.shrink();
        final lang = controller.language.value;
        final completed = controller.isCompleted.value;
        final completing = controller.isCompleting.value;
        final next = controller.nextTopic.value;
        final bookmarked = controller.isBookmarked.value;
        final togglingBookmark = controller.isTogglingBookmark.value;
        final hasNote = controller.savedNote.value.trim().isNotEmpty;

        return SafeArea(
          top: false,
          child: Container(
            key: const Key('lesson_sticky_footer'),
            padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
            decoration: BoxDecoration(
              color: PorhiTheme.surface,
              border: Border(top: BorderSide(color: PorhiTheme.slate200)),
            ),
            child: Row(
              children: <Widget>[
                if (completed) ...<Widget>[
                  _LessonDoneBadge(
                    key: const Key('lesson_done_badge'),
                    label: AppStrings.tr('পাঠ সম্পন্ন', 'Completed', lang),
                    expanded: next == null,
                  ),
                  if (next != null) ...<Widget>[
                    const SizedBox(width: 8),
                    Expanded(
                      child: FilledButton(
                        key: const Key('lesson_footer_next_btn'),
                        onPressed: () => controller.switchToTopic(next.id),
                        style: FilledButton.styleFrom(
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: <Widget>[
                            Flexible(
                              child: Text(
                                AppStrings.tr(
                                  'পরের টপিক',
                                  'Next topic',
                                  lang,
                                ),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            const SizedBox(width: 6),
                            const Icon(Icons.arrow_forward_rounded, size: 18),
                          ],
                        ),
                      ),
                    ),
                  ],
                ] else
                  Expanded(
                    child: FilledButton.icon(
                      key: const Key('lesson_complete_btn'),
                      onPressed: completing ? null : controller.completeLesson,
                      style: FilledButton.styleFrom(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                      ),
                      icon: completing
                          ? SizedBox(
                              width: 16,
                              height: 16,
                              child: CircularProgressIndicator(
                                strokeWidth: 2,
                                color: PorhiTheme.slate500,
                              ),
                            )
                          : const Icon(Icons.task_alt_rounded, size: 18),
                      label: Text(
                        AppStrings.tr(
                          'পাঠ সম্পন্ন করো',
                          'Complete Lesson',
                          lang,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                  ),
                const SizedBox(width: 8),
                IconButton.outlined(
                  key: const Key('lesson_footer_bookmark_btn'),
                  tooltip: AppStrings.tr('বুকমার্ক', 'Bookmark', lang),
                  onPressed: togglingBookmark
                      ? null
                      : controller.toggleBookmark,
                  icon: Icon(
                    bookmarked
                        ? Icons.bookmark_rounded
                        : Icons.bookmark_border_rounded,
                    color: bookmarked
                        ? PorhiTheme.amber600
                        : PorhiTheme.slate700,
                  ),
                ),
                const SizedBox(width: 4),
                IconButton.outlined(
                  key: const Key('lesson_footer_notes_btn'),
                  tooltip: AppStrings.tr('আমার নোট', 'Notes', lang),
                  onPressed: () =>
                      LessonNotesSheet.show(context, controller: controller),
                  icon: Badge(
                    isLabelVisible: hasNote,
                    smallSize: 8,
                    child: Icon(
                      Icons.sticky_note_2_outlined,
                      color: PorhiTheme.slate700,
                    ),
                  ),
                ),
                const SizedBox(width: 4),
                IconButton.outlined(
                  key: const Key('lesson_footer_report_btn'),
                  tooltip: AppStrings.tr('ভুল রিপোর্ট', 'Report', lang),
                  onPressed: () =>
                      _openReportSheet(context, currentLesson, lang),
                  icon: Icon(Icons.flag_outlined, color: PorhiTheme.rose600),
                ),
              ],
            ),
          ),
        );
      }),
    );
  }

  Future<void> _openReportSheet(
    BuildContext context,
    LessonDetailEntity currentLesson,
    AppLanguage lang,
  ) {
    return ReportContentSheet.show(
      context,
      contentType: ReportContentType.lesson,
      contentId: currentLesson.id,
      topicId: currentLesson.topicId,
      contentLabel: currentLesson.titleBangla,
      language: lang,
    );
  }

  Future<void> _openLessonLab(
    BuildContext context,
    LessonDetailEntity lesson,
    AppLanguage language,
  ) async {
    final lab = _findLessonLab(lesson);
    if (lab == null) return;
    await Navigator.of(context).push<void>(
      MaterialPageRoute<void>(
        fullscreenDialog: true,
        builder: (screenContext) => Scaffold(
          backgroundColor: PorhiTheme.slate50,
          body: SafeArea(
            child: InteractiveLabCard(
              key: ValueKey<String>('lesson_lab_screen_${lesson.id}'),
              widgetUrl: lab.url,
              htmlContent: lab.html,
              title: lab.title.isEmpty ? lesson.titleBangla : lab.title,
              envConfig: envConfig,
              allowLocalFile: false,
              fullScreen: true,
              onCloseCallback: () => Navigator.of(screenContext).pop(),
              webViewBuilder: webViewBuilder,
            ),
          ),
        ),
      ),
    );
  }
}

/// Shows that the lesson is finished. It is a status, not a button.
class _LessonDoneBadge extends StatelessWidget {
  final String label;
  final bool expanded;

  const _LessonDoneBadge({
    super.key,
    required this.label,
    required this.expanded,
  });

  @override
  Widget build(BuildContext context) {
    final icon = Icon(
      Icons.check_circle_rounded,
      size: 22,
      color: PorhiTheme.emerald600,
    );
    final badge = Container(
      width: expanded ? null : 48,
      height: 48,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: PorhiTheme.emerald50,
        borderRadius: BorderRadius.circular(16),
      ),
      child: expanded
          ? Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: <Widget>[
                icon,
                const SizedBox(width: 8),
                Flexible(
                  child: Text(
                    label,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: PorhiTheme.emerald600,
                    ),
                  ),
                ),
              ],
            )
          : Tooltip(
              message: label,
              excludeFromSemantics: true,
              child: Semantics(label: label, child: icon),
            ),
    );
    return expanded ? Expanded(child: badge) : badge;
  }
}

class _LessonLabSource {
  final String? url;
  final String? html;
  final String title;

  const _LessonLabSource({this.url, this.html, this.title = ''});
}

_LessonLabSource? _findLessonLab(LessonDetailEntity lesson) {
  final url = lesson.interactiveWidgetUrl?.trim() ?? '';
  if (url.isNotEmpty) return _LessonLabSource(url: url);

  for (final token in parseRichTokens(lesson.explanation)) {
    if (token is InteractiveContentToken) {
      if (token.src.trim().isNotEmpty) {
        return _LessonLabSource(
          url: token.src.trim(),
          title: token.title.trim(),
        );
      }
      if (token.html.trim().isNotEmpty) {
        return _LessonLabSource(html: token.html, title: token.title.trim());
      }
    }
  }
  return null;
}

class _StatusBanner extends StatelessWidget {
  final String message;
  final bool isError;

  const _StatusBanner({required this.message, required this.isError});

  @override
  Widget build(BuildContext context) {
    return Container(
      key: const Key('lesson_status_banner'),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: isError ? PorhiTheme.rose50 : PorhiTheme.emerald50,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isError ? PorhiTheme.rose200 : PorhiTheme.emerald200,
        ),
      ),
      child: Row(
        children: <Widget>[
          Icon(
            isError
                ? Icons.error_outline_rounded
                : Icons.check_circle_outline_rounded,
            size: 18,
            color: isError ? PorhiTheme.rose600 : PorhiTheme.emerald600,
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              message,
              style: TextStyle(
                fontSize: 12.5,
                fontWeight: FontWeight.w600,
                color: isError ? PorhiTheme.rose600 : PorhiTheme.slate900,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _LessonHeaderCard extends StatelessWidget {
  final LessonDetailEntity lesson;
  final String chapterTitle;
  final int topicPosition;
  final int totalTopics;
  final AppLanguage language;

  const _LessonHeaderCard({
    required this.lesson,
    required this.chapterTitle,
    required this.topicPosition,
    required this.totalTopics,
    required this.language,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Row(
              children: <Widget>[
                Expanded(
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: PorhiTheme.indigo50,
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: <Widget>[
                        Icon(
                          Icons.menu_book_rounded,
                          size: 14,
                          color: PorhiTheme.indigo600,
                        ),
                        const SizedBox(width: 6),
                        Flexible(
                          child: Text(
                            chapterTitle.isNotEmpty
                                ? chapterTitle
                                : AppStrings.tr(
                                    'অধ্যায়ভিত্তিক পাঠ',
                                    'Chapter Lesson',
                                    language,
                                  ),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w700,
                              color: PorhiTheme.indigo700,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                if (topicPosition > 0 && totalTopics > 0) ...<Widget>[
                  const SizedBox(width: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: PorhiTheme.slate100,
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: Text(
                      language == AppLanguage.bn
                          ? 'টপিক ${AppStrings.formatNumber(topicPosition, language)}/${AppStrings.formatNumber(totalTopics, language)}'
                          : 'Topic $topicPosition/$totalTopics',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: PorhiTheme.slate700,
                      ),
                    ),
                  ),
                ],
              ],
            ),
            const SizedBox(height: 10),
            Text(
              lesson.titleBangla,
              style: TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.w800,
                height: 1.3,
                color: PorhiTheme.slate900,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _LearningGoalCard extends StatelessWidget {
  final String learningGoal;
  final AppLanguage language;
  final EnvConfig? envConfig;

  const _LearningGoalCard({
    required this.learningGoal,
    required this.language,
    this.envConfig,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: PorhiTheme.indigo50,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: PorhiTheme.indigo200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            children: <Widget>[
              Icon(
                Icons.track_changes_rounded,
                size: 18,
                color: PorhiTheme.indigo600,
              ),
              const SizedBox(width: 8),
              Flexible(
                child: Text(
                  AppStrings.tr('পাঠের শিখনফল', 'Learning Goals', language),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w800,
                    color: PorhiTheme.indigo600,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          RichContentView(
            content: learningGoal,
            envConfig: envConfig,
            baseStyle: TextStyle(
              fontSize: 13.5,
              height: 1.55,
              color: PorhiTheme.slate900,
            ),
          ),
        ],
      ),
    );
  }
}

class _ExplanationCard extends StatelessWidget {
  final LessonDetailEntity lesson;
  final AppLanguage language;
  final EnvConfig? envConfig;
  final bool? feedbackChoice;
  final bool isSubmittingFeedback;
  final ValueChanged<bool> onSubmitFeedback;
  final RichContentInteractiveBuilder? interactiveBuilder;

  const _ExplanationCard({
    required this.lesson,
    required this.language,
    this.envConfig,
    required this.feedbackChoice,
    required this.isSubmittingFeedback,
    required this.onSubmitFeedback,
    this.interactiveBuilder,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Row(
              children: <Widget>[
                Icon(
                  Icons.auto_stories_outlined,
                  size: 18,
                  color: PorhiTheme.indigo600,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    AppStrings.tr(
                      'মূল বিষয়বস্তু ও গাণিতিক প্রতিপাদন',
                      'Core Concept & Mathematical Derivation',
                      language,
                    ),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                      color: PorhiTheme.slate900,
                    ),
                  ),
                ),
              ],
            ),
            const Divider(height: 22),
            RichContentView(
              content: lesson.explanation,
              envConfig: envConfig,
              interactiveBuilder: interactiveBuilder,
            ),
            const Divider(height: 24),
            Text(
              AppStrings.tr(
                'এই বাংলা ব্যাখ্যাটি কি পরিষ্কার ও সহজবোধ্য?',
                'Was this Bengali explanation clear and helpful?',
                language,
              ),
              style: TextStyle(
                fontSize: 12.5,
                fontWeight: FontWeight.w700,
                color: PorhiTheme.slate700,
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: <Widget>[
                OutlinedButton.icon(
                  key: const Key('lesson_feedback_helpful_btn'),
                  onPressed: isSubmittingFeedback
                      ? null
                      : () => onSubmitFeedback(true),
                  style: OutlinedButton.styleFrom(
                    backgroundColor: feedbackChoice == true
                        ? PorhiTheme.emerald50
                        : PorhiTheme.surface,
                    foregroundColor: feedbackChoice == true
                        ? PorhiTheme.emerald600
                        : PorhiTheme.slate700,
                    side: BorderSide(
                      color: feedbackChoice == true
                          ? PorhiTheme.emerald600
                          : PorhiTheme.slate200,
                    ),
                  ),
                  icon: const Icon(Icons.thumb_up_outlined, size: 15),
                  label: Text(
                    AppStrings.tr('হ্যাঁ, পরিষ্কার', 'Yes, Clear', language),
                    style: const TextStyle(fontSize: 12),
                  ),
                ),
                OutlinedButton.icon(
                  key: const Key('lesson_feedback_unclear_btn'),
                  onPressed: isSubmittingFeedback
                      ? null
                      : () => onSubmitFeedback(false),
                  style: OutlinedButton.styleFrom(
                    backgroundColor: feedbackChoice == false
                        ? PorhiTheme.amber50
                        : PorhiTheme.surface,
                    foregroundColor: feedbackChoice == false
                        ? PorhiTheme.amber800
                        : PorhiTheme.slate700,
                    side: BorderSide(
                      color: feedbackChoice == false
                          ? PorhiTheme.amber500
                          : PorhiTheme.slate200,
                    ),
                  ),
                  icon: const Icon(Icons.thumb_down_outlined, size: 15),
                  label: Text(
                    AppStrings.tr(
                      'আরো সহজ দরকার',
                      'Needs Simplifying',
                      language,
                    ),
                    style: const TextStyle(fontSize: 12),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _ImportantTermsCard extends StatelessWidget {
  final List<ImportantTermEntity> terms;
  final AppLanguage language;
  final EnvConfig? envConfig;

  const _ImportantTermsCard({
    required this.terms,
    required this.language,
    this.envConfig,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Row(
              children: <Widget>[
                Icon(
                  Icons.bookmark_added_outlined,
                  size: 18,
                  color: PorhiTheme.indigo600,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    AppStrings.tr(
                      'জরুরি পারিভাষিক শব্দ ও সংজ্ঞাসমূহ',
                      'Essential Terminology & Definitions',
                      language,
                    ),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                      color: PorhiTheme.slate900,
                    ),
                  ),
                ),
              ],
            ),
            const Divider(height: 20),
            for (var i = 0; i < terms.length; i++) ...<Widget>[
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: PorhiTheme.slate50,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: PorhiTheme.slate200),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    Row(
                      children: <Widget>[
                        Expanded(
                          child: Text(
                            terms[i].termBangla,
                            style: TextStyle(
                              fontSize: 13.5,
                              fontWeight: FontWeight.w800,
                              color: PorhiTheme.slate900,
                            ),
                          ),
                        ),
                        if (terms[i].termEnglish.trim().isNotEmpty) ...<Widget>[
                          const SizedBox(width: 8),
                          Flexible(
                            child: Text(
                              terms[i].termEnglish,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                color: PorhiTheme.slate600,
                              ),
                            ),
                          ),
                        ],
                      ],
                    ),
                    if (terms[i].definition.trim().isNotEmpty) ...<Widget>[
                      const SizedBox(height: 6),
                      RichContentView(
                        content: terms[i].definition,
                        envConfig: envConfig,
                        baseStyle: TextStyle(
                          fontSize: 13,
                          height: 1.5,
                          color: PorhiTheme.slate700,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              if (i < terms.length - 1) const SizedBox(height: 10),
            ],
          ],
        ),
      ),
    );
  }
}

class _WorkedExampleCard extends StatelessWidget {
  final WorkedExampleEntity example;
  final AppLanguage language;
  final EnvConfig? envConfig;

  const _WorkedExampleCard({
    required this.example,
    required this.language,
    this.envConfig,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Row(
              children: <Widget>[
                Icon(
                  Icons.calculate_outlined,
                  size: 18,
                  color: PorhiTheme.violet600,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    AppStrings.tr(
                      'বাস্তব উদাহরণ ও ধাপে ধাপে সমাধান',
                      'Worked Example & Step-by-Step Solution',
                      language,
                    ),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                      color: PorhiTheme.slate900,
                    ),
                  ),
                ),
              ],
            ),
            const Divider(height: 20),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: PorhiTheme.violet50,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: PorhiTheme.violet200),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text(
                    AppStrings.tr('সমস্যা:', 'Problem:', language),
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      color: PorhiTheme.violet600,
                    ),
                  ),
                  const SizedBox(height: 6),
                  RichContentView(
                    content: example.problem,
                    envConfig: envConfig,
                    baseStyle: TextStyle(
                      fontSize: 13.5,
                      fontWeight: FontWeight.w600,
                      height: 1.55,
                      color: PorhiTheme.slate900,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 10),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: PorhiTheme.emerald50,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: PorhiTheme.emerald200),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text(
                    AppStrings.tr(
                      'ধাপে ধাপে সমাধান:',
                      'Step-by-Step Solution:',
                      language,
                    ),
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      color: PorhiTheme.emerald600,
                    ),
                  ),
                  const SizedBox(height: 6),
                  RichContentView(
                    content: example.stepByStepSolution,
                    envConfig: envConfig,
                    baseStyle: TextStyle(
                      fontSize: 13.5,
                      height: 1.55,
                      color: PorhiTheme.slate900,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _MemoryAidCard extends StatelessWidget {
  final String memoryAid;
  final AppLanguage language;
  final EnvConfig? envConfig;

  const _MemoryAidCard({
    required this.memoryAid,
    required this.language,
    this.envConfig,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: PorhiTheme.amber50,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: PorhiTheme.amber200),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Icon(Icons.lightbulb_rounded, size: 20, color: PorhiTheme.amber600),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: <Widget>[
                Text(
                  AppStrings.tr(
                    'মনে রাখার টিপস ও ট্রিকস',
                    'Memory Aids & Shortcuts',
                    language,
                  ),
                  style: TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w800,
                    color: PorhiTheme.amber800,
                  ),
                ),
                const SizedBox(height: 6),
                RichContentView(
                  content: memoryAid,
                  envConfig: envConfig,
                  baseStyle: TextStyle(
                    fontSize: 13,
                    height: 1.5,
                    color: PorhiTheme.amber800,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _PrevNextTopicRow extends StatelessWidget {
  final AppLanguage language;
  final LessonSiblingTopicEntity? prevTopic;
  final LessonSiblingTopicEntity? nextTopic;
  final ValueChanged<String> onSelectTopic;

  const _PrevNextTopicRow({
    required this.language,
    required this.prevTopic,
    required this.nextTopic,
    required this.onSelectTopic,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: <Widget>[
        if (prevTopic != null)
          Expanded(
            child: OutlinedButton(
              key: const Key('lesson_prev_topic_btn'),
              onPressed: () => onSelectTopic(prevTopic!.id),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.all(12),
                alignment: Alignment.centerLeft,
                backgroundColor: PorhiTheme.surface,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
              ),
              child: Row(
                children: <Widget>[
                  const Icon(Icons.arrow_back_rounded, size: 16),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: <Widget>[
                        Text(
                          AppStrings.tr(
                            'পূর্ববর্তী টপিক',
                            'Previous Topic',
                            language,
                          ),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                            color: PorhiTheme.slate600,
                          ),
                        ),
                        Text(
                          prevTopic!.titleBangla,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            fontSize: 12.5,
                            fontWeight: FontWeight.w800,
                            color: PorhiTheme.slate900,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          )
        else
          const Spacer(),
        if (prevTopic != null && nextTopic != null) const SizedBox(width: 10),
        if (nextTopic != null)
          Expanded(
            child: OutlinedButton(
              key: const Key('lesson_next_topic_btn'),
              onPressed: () => onSelectTopic(nextTopic!.id),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.all(12),
                alignment: Alignment.centerRight,
                backgroundColor: PorhiTheme.surface,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                ),
              ),
              child: Row(
                children: <Widget>[
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: <Widget>[
                        Text(
                          AppStrings.tr('পরবর্তী টপিক', 'Next Topic', language),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                            color: PorhiTheme.indigo600,
                          ),
                        ),
                        Text(
                          nextTopic!.titleBangla,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          textAlign: TextAlign.end,
                          style: TextStyle(
                            fontSize: 12.5,
                            fontWeight: FontWeight.w800,
                            color: PorhiTheme.slate900,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  Icon(
                    Icons.arrow_forward_rounded,
                    size: 16,
                    color: PorhiTheme.indigo600,
                  ),
                ],
              ),
            ),
          )
        else
          const Spacer(),
      ],
    );
  }
}
