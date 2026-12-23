import 'package:common/common.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/features/board_archive/domain/entities/board_archive_entities.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';
import 'package:porhi/features/curriculum/presentation/curriculum/controller/chapter_index_controller.dart';
import 'package:porhi/features/curriculum/presentation/curriculum/widgets/chapter_accordion_card.dart';
import 'package:porhi/features/exam/domain/entities/exam_entities.dart';
import 'package:porhi/features/lesson/domain/entities/lesson_entities.dart';
import 'package:porhi/features/practice/domain/entities/practice_entities.dart';
import 'package:porhi/routes/app_routes.dart';

class ChapterIndexView extends GetView<ChapterIndexController> {
  const ChapterIndexView({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Obx(() {
          final lang = controller.language.value;
          final isOffline = controller.isOfflineMode.value;
          return Row(
            children: <Widget>[
              Flexible(
                child: Text(
                  AppStrings.tr('কারিকুলাম সূচি', 'Curriculum Index', lang),
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (isOffline) ...<Widget>[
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
        actions: <Widget>[
          Obx(() {
            final lang = controller.language.value;
            return IconButton(
              key: const Key('collapse_all_chapters_btn'),
              tooltip: AppStrings.tr(
                'সব অধ্যায় বন্ধ করুন',
                'Collapse all chapters',
                lang,
              ),
              icon: const Icon(Icons.unfold_less_rounded),
              onPressed:
                  controller.allChapters.isEmpty || controller.allCollapsed
                  ? null
                  : controller.collapseAllChapters,
            );
          }),
        ],
      ),
      body: Obx(() {
        final lang = controller.language.value;
        final isLoading = controller.isLoading.value;
        final error = controller.errorMessage.value;
        final chapters = controller.filteredChapters;
        final totalCount = controller.allChapters.length;

        if (isLoading && totalCount == 0) {
          return const Center(child: CircularProgressIndicator());
        }

        if (error != null && totalCount == 0) {
          return Center(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: <Widget>[
                  Icon(
                    Icons.cloud_off_rounded,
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
                    onPressed: controller.loadChapters,
                    icon: const Icon(Icons.refresh_rounded),
                    label: Text(AppStrings.t('action.retry', lang)),
                  ),
                ],
              ),
            ),
          );
        }

        final statusMsg = controller.packStatusMessage.value;
        final isStatusErr = controller.isPackStatusError.value;

        return RefreshIndicator(
          onRefresh: controller.loadChapters,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(18, 18, 18, 28),
            children: <Widget>[
              if (statusMsg != null) ...<Widget>[
                Container(
                  key: const Key('offline_pack_status_banner'),
                  padding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 10,
                  ),
                  decoration: BoxDecoration(
                    color: isStatusErr
                        ? PorhiTheme.rose50
                        : PorhiTheme.emerald50,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: isStatusErr
                          ? PorhiTheme.rose200
                          : PorhiTheme.emerald200,
                    ),
                  ),
                  child: Row(
                    children: <Widget>[
                      Icon(
                        isStatusErr
                            ? Icons.error_outline_rounded
                            : Icons.check_circle_outline_rounded,
                        size: 18,
                        color: isStatusErr
                            ? PorhiTheme.rose600
                            : PorhiTheme.emerald600,
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          statusMsg,
                          style: TextStyle(
                            fontSize: 12.5,
                            fontWeight: FontWeight.w600,
                            color: isStatusErr
                                ? PorhiTheme.rose600
                                : PorhiTheme.slate900,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
              ],
              _CurriculumHeaderCard(
                language: lang,
                subjectId: controller.subjectId.value,
                completedCount: controller.completedTopicsCount,
                totalTopics: controller.totalTopics,
                progressPercent: controller.overallProgressPercent,
                searchController: controller.searchController,
                searchQuery: controller.searchQuery.value,
                filterMode: controller.filterMode.value,
                onSearchChanged: controller.onSearchQueryChanged,
                onClearSearch: controller.clearSearchQuery,
                onSelectFilter: controller.selectFilterMode,
                onOpenSubjectExam: () => _openNamedRouteOrNotice(
                  context,
                  AppRoutes.examForChapter(
                    'subject_${controller.subjectId.value}',
                  ),
                  lang,
                ),
                onOpenBoardArchive: !controller.hasBoardQuestions.value
                    ? null
                    : () => _openNamedRouteOrNotice(
                        context,
                        AppRoutes.boardArchive,
                        lang,
                        arguments: BoardArchiveRouteArgs(
                          subjectId: controller.subjectId.value,
                        ),
                      ),
              ),
              const SizedBox(height: 14),
              Row(
                children: <Widget>[
                  Icon(
                    Icons.layers_outlined,
                    size: 16,
                    color: PorhiTheme.indigo600,
                  ),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      lang == AppLanguage.bn
                          ? '${AppStrings.formatNumber(totalCount, lang)}টি অধ্যায় • ${AppStrings.formatNumber(controller.totalTopics, lang)}টি টপিক'
                          : '$totalCount Chapters • ${controller.totalTopics} Topics',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: PorhiTheme.slate700,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              if (chapters.isEmpty)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 32),
                  child: Center(
                    child: Text(
                      AppStrings.t('common.noData', lang),
                      style: TextStyle(color: PorhiTheme.slate600),
                    ),
                  ),
                )
              else
                ...chapters.map((chapter) {
                  final downloadedInfo =
                      controller.downloadedChaptersMap[chapter.id];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: ChapterAccordionCard(
                      chapter: chapter,
                      language: lang,
                      isCollapsed: controller.collapsedChapterIds.contains(
                        chapter.id,
                      ),
                      isDownloaded: downloadedInfo != null,
                      isDownloading: controller.isChapterDownloading(
                        chapter.id,
                      ),
                      downloadedSizeBytes: downloadedInfo?.sizeBytes,
                      completedTopicIds: controller.completedTopicIds.toSet(),
                      bookmarkedTopicIds: controller.bookmarkedTopicIds.toSet(),
                      onToggleExpand: () =>
                          controller.toggleChapterExpanded(chapter.id),
                      onToggleOfflinePack: () =>
                          controller.toggleOfflinePack(chapter),
                      onPracticeTap: () => _openNamedRouteOrNotice(
                        context,
                        AppRoutes.practiceForChapter(chapter.id),
                        lang,
                        arguments: PracticeRouteArgs(
                          chapterTitle: chapter.titleBangla,
                          subjectId: controller.subjectId.value,
                        ),
                      ),
                      onExamTap: () => _openNamedRouteOrNotice(
                        context,
                        AppRoutes.examForChapter(chapter.id),
                        lang,
                        arguments: ExamSetupRouteArgs(
                          subjectId: controller.subjectId.value,
                          chapterTitle: chapter.titleBangla,
                        ),
                      ),
                      onTopicTap: (topic) => _openTopicOrOfflinePreview(
                        context,
                        chapter,
                        topic,
                        lang,
                      ),
                      onToggleBookmark: (topic) =>
                          controller.toggleTopicBookmark(chapter, topic),
                    ),
                  );
                }),
              const SizedBox(height: 16),
            ],
          ),
        );
      }),
    );
  }

  Future<void> _openTopicOrOfflinePreview(
    BuildContext context,
    ChapterEntity chapter,
    TopicEntity topic,
    AppLanguage lang,
  ) async {
    final lessonRoute = AppRoutes.lessonForTopic(topic.id);
    if (_isRouteRegistered(lessonRoute)) {
      // A filter or search shortens the chapter shown here; previous/next in the
      // lesson must still go through the whole chapter.
      final fullChapter = controller.allChapters.firstWhere(
        (c) => c.id == chapter.id,
        orElse: () => chapter,
      );
      final siblingTopics = fullChapter.topics
          .map(
            (item) => LessonSiblingTopicEntity(
              id: item.id,
              chapterId: chapter.id,
              orderIndex: item.orderIndex,
              titleBangla: item.titleBangla,
              hasInteractiveLab: item.hasInteractiveLab,
            ),
          )
          .toList();
      await controller.runLessonNavigation(() async {
        await Get.toNamed(
          lessonRoute,
          arguments: LessonRouteArgs(
            subjectId: controller.subjectId.value,
            chapterId: chapter.id,
            chapterTitle: chapter.titleBangla,
            topicTitle: topic.titleBangla,
            siblingTopics: siblingTopics,
          ),
        );
        await controller.refreshOverviewStateFromCache();
      });
      return;
    }

    if (controller.isChapterDownloaded(chapter.id)) {
      final pack = await controller.loadOfflinePack(chapter.id);
      if (!context.mounted) return;
      if (pack != null) {
        await _showOfflineChapterPreviewSheet(context, pack, topic, lang);
        return;
      }
    }

    if (!context.mounted) return;
    _showUpcomingModuleNotice(context, lang);
  }

  Future<void> _openNamedRouteOrNotice(
    BuildContext context,
    String route,
    AppLanguage lang, {
    Object? arguments,
  }) async {
    if (_isRouteRegistered(route)) {
      await controller.runGuardedNavigation(() async {
        await Get.toNamed(route, arguments: arguments);
      });
      return;
    }
    _showUpcomingModuleNotice(context, lang);
  }

  bool _isRouteRegistered(String route) {
    return Get.routeTree.matchRoute(route).route != null;
  }

  void _showUpcomingModuleNotice(BuildContext context, AppLanguage lang) {
    CustomToast.info(
      AppStrings.tr(
        'এই মডিউলটি শীঘ্রই চালু হচ্ছে। অফলাইন প্যাক ডাউনলোড করে প্রস্তুত রাখো।',
        'This module is coming next. Save the offline pack to keep content ready.',
        lang,
      ),
      context: context,
    );
  }

  Future<void> _showOfflineChapterPreviewSheet(
    BuildContext context,
    OfflineChapterPackEntity pack,
    TopicEntity topic,
    AppLanguage lang,
  ) {
    final matchingLessons = pack.lessons
        .where((l) => l.topicId == topic.id)
        .toList();
    final matchingQuestions = pack.questions
        .where((q) => q.topicId == topic.id)
        .toList();

    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      backgroundColor: PorhiTheme.surface,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (sheetContext) {
        return SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              Row(
                children: <Widget>[
                  Icon(Icons.offline_pin_rounded, color: PorhiTheme.emerald600),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      topic.titleBangla,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: PorhiTheme.slate900,
                      ),
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.close_rounded),
                    onPressed: () => Navigator.of(sheetContext).pop(),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                lang == AppLanguage.bn
                    ? 'অফলাইন সংরক্ষিত: ${AppStrings.formatNumber(matchingLessons.length, lang)}টি লেসন • ${AppStrings.formatNumber(matchingQuestions.length, lang)}টি প্রশ্ন'
                    : 'Saved Offline: ${matchingLessons.length} lessons • ${matchingQuestions.length} questions',
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: PorhiTheme.emerald600,
                ),
              ),
              if (matchingLessons.isNotEmpty) ...<Widget>[
                const SizedBox(height: 12),
                Text(
                  matchingLessons.first.titleBangla,
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: PorhiTheme.slate900,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  matchingLessons.first.learningGoal,
                  style: TextStyle(
                    fontSize: 13,
                    color: PorhiTheme.slate600,
                    height: 1.4,
                  ),
                ),
              ],
              const SizedBox(height: 16),
            ],
          ),
        );
      },
    );
  }
}

class _CurriculumHeaderCard extends StatelessWidget {
  final AppLanguage language;
  final String subjectId;
  final int completedCount;
  final int totalTopics;
  final int progressPercent;
  final TextEditingController searchController;
  final String searchQuery;
  final TopicFilterMode filterMode;
  final ValueChanged<String> onSearchChanged;
  final VoidCallback onClearSearch;
  final ValueChanged<TopicFilterMode> onSelectFilter;
  final VoidCallback onOpenSubjectExam;

  /// Null hides the button: the bank has no question of this subject.
  final VoidCallback? onOpenBoardArchive;

  const _CurriculumHeaderCard({
    required this.language,
    required this.subjectId,
    required this.completedCount,
    required this.totalTopics,
    required this.progressPercent,
    required this.searchController,
    required this.searchQuery,
    required this.filterMode,
    required this.onSearchChanged,
    required this.onClearSearch,
    required this.onSelectFilter,
    required this.onOpenSubjectExam,
    required this.onOpenBoardArchive,
  });

  @override
  Widget build(BuildContext context) {
    final completedStr = AppStrings.formatNumber(completedCount, language);
    final totalStr = AppStrings.formatNumber(totalTopics, language);
    final pctStr = AppStrings.formatNumber(progressPercent, language);

    return Card(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: <Widget>[
                  Row(
                    children: <Widget>[
                      Expanded(
                        child: Text(
                          AppStrings.tr(
                            'অধ্যায় ও টপিক সিলেবাস',
                            'Chapter & Topic Syllabus',
                            language,
                          ),
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.w800,
                            color: PorhiTheme.slate900,
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Text(
                        '$pctStr%',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.w800,
                          color: PorhiTheme.indigo600,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  ClipRRect(
                    borderRadius: BorderRadius.circular(999),
                    child: LinearProgressIndicator(
                      value: (progressPercent / 100).clamp(0.0, 1.0),
                      minHeight: 8,
                      backgroundColor: PorhiTheme.indigo50,
                      valueColor: AlwaysStoppedAnimation<Color>(
                        PorhiTheme.indigo600,
                      ),
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    AppStrings.tr(
                      '$totalStrটি টপিকের মধ্যে $completedStrটি শেষ',
                      '$completedStr of $totalStr topics completed',
                      language,
                    ),
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: PorhiTheme.slate600,
                    ),
                  ),
                  const SizedBox(height: 14),
                  _HeaderActions(
                    first: FilledButton(
                      key: const Key('full_subject_exam_btn'),
                      onPressed: onOpenSubjectExam,
                      style: FilledButton.styleFrom(
                        padding: _HeaderActions.buttonPadding,
                        backgroundColor: PorhiTheme.inkPanel,
                        foregroundColor: Colors.white,
                      ),
                      child: _HeaderActionLabel(
                        icon: Icons.emoji_events_rounded,
                        iconColor: const Color(0xFFFBBF24),
                        label: AppStrings.tr(
                          'পূর্ণ বিষয় মডেল টেস্ট',
                          'Full Subject Model Test',
                          language,
                        ),
                      ),
                    ),
                    second: onOpenBoardArchive == null
                        ? null
                        : OutlinedButton(
                            key: const Key('board_archive_btn'),
                            onPressed: onOpenBoardArchive,
                            style: OutlinedButton.styleFrom(
                              padding: _HeaderActions.buttonPadding,
                              backgroundColor: PorhiTheme.indigo50,
                              foregroundColor: PorhiTheme.indigo600,
                              side: BorderSide(color: PorhiTheme.indigo200),
                            ),
                            child: _HeaderActionLabel(
                              icon: Icons.account_balance_outlined,
                              label: AppStrings.tr(
                                'বোর্ড প্রশ্ন ব্যাংক',
                                'Board Archive',
                                language,
                              ),
                            ),
                          ),
                  ),
                  const SizedBox(height: 14),
                  TextField(
                    key: const Key('chapter_search_input'),
                    controller: searchController,
                    onChanged: onSearchChanged,
                    decoration: InputDecoration(
                      prefixIcon: const Icon(Icons.search_rounded),
                      hintText: AppStrings.tr(
                        'অধ্যায় বা টপিক খুঁজুন...',
                        'Search chapters or topics...',
                        language,
                      ),
                      suffixIcon: searchQuery.isEmpty
                          ? null
                          : IconButton(
                              icon: const Icon(Icons.clear_rounded, size: 18),
                              onPressed: onClearSearch,
                            ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 8),
            // One row that scrolls to the card's edge, so the filters never
            // take a second line.
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                children: <Widget>[
                  _TopicFilterChip(
                    chipKey: const Key('topic_filter_all'),
                    label: AppStrings.tr('সব টপিক', 'All Topics', language),
                    selected: filterMode == TopicFilterMode.all,
                    onTap: () => onSelectFilter(TopicFilterMode.all),
                  ),
                  const SizedBox(width: 8),
                  _TopicFilterChip(
                    chipKey: const Key('topic_filter_incomplete'),
                    label: AppStrings.tr('অসম্পন্ন', 'Incomplete', language),
                    selected: filterMode == TopicFilterMode.incomplete,
                    onTap: () => onSelectFilter(TopicFilterMode.incomplete),
                  ),
                  const SizedBox(width: 8),
                  _TopicFilterChip(
                    chipKey: const Key('topic_filter_lab'),
                    icon: Icons.science_outlined,
                    label: AppStrings.tr('ল্যাব', 'Labs', language),
                    selected: filterMode == TopicFilterMode.lab,
                    onTap: () => onSelectFilter(TopicFilterMode.lab),
                  ),
                  const SizedBox(width: 8),
                  _TopicFilterChip(
                    chipKey: const Key('topic_filter_bookmarked'),
                    icon: Icons.bookmark_outline_rounded,
                    label: AppStrings.tr('বুকমার্ক', 'Bookmarked', language),
                    selected: filterMode == TopicFilterMode.bookmarked,
                    onTap: () => onSelectFilter(TopicFilterMode.bookmarked),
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

/// One full-width button, or two of the same size: side by side, or stacked when the
/// phone is narrow or the text is large.
class _HeaderActions extends StatelessWidget {
  static const EdgeInsets buttonPadding = EdgeInsets.symmetric(
    horizontal: 10,
    vertical: 10,
  );

  final Widget first;
  final Widget? second;

  const _HeaderActions({required this.first, required this.second});

  @override
  Widget build(BuildContext context) {
    final second = this.second;
    if (second == null) {
      return SizedBox(width: double.infinity, child: first);
    }
    return LayoutBuilder(
      builder: (context, constraints) {
        final textScale = MediaQuery.textScalerOf(context).scale(14) / 14;
        if (constraints.maxWidth / textScale < 270) {
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: <Widget>[first, const SizedBox(height: 8), second],
          );
        }
        return IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: <Widget>[
              Expanded(child: first),
              const SizedBox(width: 10),
              Expanded(child: second),
            ],
          ),
        );
      },
    );
  }
}

class _HeaderActionLabel extends StatelessWidget {
  final IconData icon;
  final Color? iconColor;
  final String label;

  const _HeaderActionLabel({
    required this.icon,
    required this.label,
    this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: <Widget>[
        Icon(icon, size: 20, color: iconColor),
        const SizedBox(width: 8),
        Flexible(
          child: Text(
            label,
            style: const TextStyle(
              fontSize: 13,
              height: 1.3,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
      ],
    );
  }
}

class _TopicFilterChip extends StatelessWidget {
  final Key chipKey;
  final String label;
  final IconData? icon;
  final bool selected;
  final VoidCallback onTap;

  const _TopicFilterChip({
    required this.chipKey,
    required this.label,
    required this.selected,
    required this.onTap,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final color = selected ? PorhiTheme.onBrand : PorhiTheme.slate700;
    return ChoiceChip(
      key: chipKey,
      avatar: icon == null ? null : Icon(icon, size: 16, color: color),
      labelPadding: icon == null
          ? null
          : const EdgeInsets.only(left: 2, right: 6),
      label: Text(label),
      selected: selected,
      // The fill already shows the choice; a tick would change the width.
      showCheckmark: false,
      selectedColor: PorhiTheme.indigo600,
      backgroundColor: PorhiTheme.surface,
      labelStyle: TextStyle(
        fontSize: 13,
        fontWeight: FontWeight.w700,
        color: color,
      ),
      onSelected: (_) => onTap(),
    );
  }
}
