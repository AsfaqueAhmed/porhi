import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/app/env.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/feature_intro_card.dart';
import 'package:porhi/core/widgets/rich_content/rich_content_view.dart';
import 'package:porhi/features/board_archive/domain/entities/board_archive_entities.dart';
import 'package:porhi/features/board_archive/domain/utils/board_parser.dart';
import 'package:porhi/features/board_archive/presentation/board_archive/controller/board_archive_controller.dart';
import 'package:porhi/features/content_report/domain/entities/content_report_entity.dart';
import 'package:porhi/features/content_report/presentation/report_sheet/report_content_sheet.dart';
import 'package:porhi/features/practice/domain/entities/practice_entities.dart';
import 'package:porhi/features/practice/presentation/shared/cq_rubric_card.dart';
import 'package:porhi/features/practice/presentation/shared/explanation_layers_card.dart';

class BoardArchiveView extends GetView<BoardArchiveController> {
  const BoardArchiveView({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Obx(() {
          final lang = controller.language.value;
          return Text(
            AppStrings.tr(
              'ভেরিফায়েড বোর্ড প্রশ্ন ব্যাংক',
              'Verified Board Archive',
              lang,
            ),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          );
        }),
      ),
      body: Obx(() {
        final lang = controller.language.value;
        final isLoading = controller.isLoading.value;
        final error = controller.errorMessage.value;
        final cqError = controller.cqErrorMessage.value;
        final items = controller.questions;

        return RefreshIndicator(
          onRefresh: controller.refreshAll,
          child: ListView(
            controller: controller.scrollController,
            padding: const EdgeInsets.fromLTRB(18, 16, 18, 28),
            children: <Widget>[
              FeatureIntroCard(
                icon: Icons.verified_rounded,
                eyebrow: AppStrings.tr(
                  'বোর্ড পরীক্ষার প্রস্তুতি',
                  'PAST PAPER PRACTICE',
                  lang,
                ),
                title: AppStrings.tr(
                  'বোর্ড প্রশ্নে প্রস্তুতি যাচাই করো',
                  'Practice with real board questions',
                  lang,
                ),
                description: AppStrings.tr(
                  'বোর্ড, বছর ও প্রশ্নের ধরন বেছে নিয়ে যাচাইকৃত প্রশ্ন সমাধান করো।',
                  'Filter verified questions by board, year, subject, and question type.',
                  lang,
                ),
              ),
              const SizedBox(height: 14),
              _BoardFilterPanel(controller: controller, lang: lang),
              const SizedBox(height: 10),
              if (cqError != null) ...<Widget>[
                _InlineErrorBanner(
                  key: const Key('board_cq_error_banner'),
                  message: cqError,
                ),
                const SizedBox(height: 10),
              ],
              if (isLoading && items.isEmpty)
                const Padding(
                  padding: EdgeInsets.symmetric(vertical: 40),
                  child: Center(child: CircularProgressIndicator()),
                )
              else if (error != null && items.isEmpty)
                _BoardErrorState(
                  message: error,
                  lang: lang,
                  onRetry: controller.loadQuestions,
                )
              else if (items.isEmpty)
                _BoardEmptyState(lang: lang)
              else ...<Widget>[
                if (error != null) ...<Widget>[
                  _InlineErrorBanner(message: error),
                  const SizedBox(height: 10),
                ],
                if (isLoading)
                  const Padding(
                    padding: EdgeInsets.only(bottom: 10),
                    child: LinearProgressIndicator(minHeight: 2),
                  ),
                for (var i = 0; i < items.length; i++)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: _BoardQuestionCard(
                      key: ValueKey<String>(items[i].id),
                      controller: controller,
                      question: items[i],
                      indexNumber:
                          (controller.currentPage.value - 1) *
                                  BoardArchiveController.defaultLimit +
                              i +
                              1,
                      lang: lang,
                    ),
                  ),
                if (controller.totalPages.value > 1)
                  _PaginationBar(
                    currentPage: controller.currentPage.value,
                    totalPages: controller.totalPages.value,
                    isLoading: isLoading,
                    lang: lang,
                    onPrevious: controller.previousPage,
                    onNext: controller.nextPage,
                  ),
              ],
            ],
          ),
        );
      }),
    );
  }
}

class _BoardFilterPanel extends StatelessWidget {
  final BoardArchiveController controller;
  final AppLanguage lang;

  const _BoardFilterPanel({
    required this.controller,
    required this.lang,
  });

  // Its own Obx: the filter list can arrive after the questions, and the page's
  // Obx does not track what this child reads.
  @override
  Widget build(BuildContext context) => Obx(_buildPanel);

  Widget _buildPanel() {
    final filters = controller.filters.value;
    final track = controller.track.value;
    final count = controller.hasActiveFilters || controller.hasLoadedQuestions.value
        ? controller.totalQuestions.value
        : filters?.totalVerifiedQuestions ?? controller.totalQuestions.value;

    final subjects = <_FilterOption>[
      _FilterOption('ALL', AppStrings.tr('সকল বিষয়', 'All subjects', lang)),
      for (final s in controller.filteredSubjects)
        _FilterOption(s.id, s.nameBangla, count: s.count),
    ];
    final boards = <_FilterOption>[
      _FilterOption('ALL', AppStrings.tr('সকল বোর্ড', 'All boards', lang)),
      for (final b in filters?.boards ?? const <BoardFacetItemEntity>[])
        if (b.key != BoardKey.allBoards)
          _FilterOption(
            b.key.apiValue,
            lang == AppLanguage.en ? b.labelEnglish : b.labelBangla,
          ),
    ];
    final years = <_FilterOption>[
      _FilterOption('ALL', AppStrings.tr('সকল বছর', 'All years', lang)),
      _FilterOption(
        '2024+',
        AppStrings.tr('২০২৪ ও পরের', '2024 and later', lang),
      ),
      for (final y in controller.availableYears)
        _FilterOption('$y', AppStrings.formatNumber(y, lang)),
    ];

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            TextField(
              key: const Key('board_search_input'),
              controller: controller.searchController,
              onChanged: controller.onSearchChanged,
              onSubmitted: (_) => controller.submitSearch(),
              textInputAction: TextInputAction.search,
              decoration: InputDecoration(
                prefixIcon: const Icon(Icons.search_rounded),
                hintText: AppStrings.tr(
                  'প্রশ্ন বা টপিক খুঁজুন...',
                  'Search questions or topics...',
                  lang,
                ),
                suffixIcon: controller.searchQuery.value.isEmpty
                    ? null
                    : IconButton(
                        key: const Key('board_clear_search_btn'),
                        icon: const Icon(Icons.clear_rounded, size: 18),
                        onPressed: controller.clearSearch,
                      ),
              ),
            ),
            const SizedBox(height: 12),
            _TypeSwitch(
              selected: controller.selectedType.value,
              lang: lang,
              onSelect: controller.selectType,
            ),
            const SizedBox(height: 12),
            _FilterField(
              key: const Key('board_subject_field'),
              label: AppStrings.tr('বিষয়', 'Subject', lang),
              options: subjects,
              selected: controller.selectedSubjectId.value,
              lang: lang,
              onSelect: controller.selectSubject,
            ),
            const SizedBox(height: 8),
            Row(
              children: <Widget>[
                Expanded(
                  child: _FilterField(
                    key: const Key('board_board_field'),
                    label: AppStrings.tr('বোর্ড', 'Board', lang),
                    options: boards,
                    selected: controller.selectedBoard.value,
                    lang: lang,
                    onSelect: controller.selectBoard,
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: _FilterField(
                    key: const Key('board_year_field'),
                    label: AppStrings.tr('বছর', 'Year', lang),
                    options: years,
                    selected: controller.selectedYear.value,
                    lang: lang,
                    onSelect: controller.selectYear,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 4,
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: <Widget>[
                Text(
                  AppStrings.tr(
                    '${AppStrings.formatNumber(count, lang)}টি প্রশ্ন • ${track.labelBn}',
                    '$count questions • ${track.labelEn}',
                    lang,
                  ),
                  key: const Key('board_total_badge'),
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: PorhiTheme.slate700,
                  ),
                ),
                if (controller.hasActiveFilters)
                  TextButton.icon(
                    key: const Key('board_reset_filters_btn'),
                    onPressed: controller.resetFilters,
                    icon: const Icon(Icons.restart_alt_rounded, size: 18),
                    label: Text(
                      AppStrings.tr('ফিল্টার মুছুন', 'Clear filters', lang),
                    ),
                  ),
              ],
            ),
            SwitchListTile.adaptive(
              key: const Key('board_verified_toggle'),
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(
                AppStrings.tr('শুধু ভেরিফায়েড', 'Verified only', lang),
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: PorhiTheme.slate700,
                ),
              ),
              activeTrackColor: PorhiTheme.indigo600,
              value: controller.verifiedOnly.value,
              onChanged: controller.toggleVerifiedOnly,
            ),
          ],
        ),
      ),
    );
  }
}

/// All, MCQ or CQ: three choices of equal width.
class _TypeSwitch extends StatelessWidget {
  final String selected;
  final AppLanguage lang;
  final ValueChanged<String> onSelect;

  const _TypeSwitch({
    required this.selected,
    required this.lang,
    required this.onSelect,
  });

  @override
  Widget build(BuildContext context) {
    final types = <(String, String)>[
      ('ALL', AppStrings.tr('সব', 'All', lang)),
      ('MCQ', 'MCQ'),
      ('CQ_CREATIVE', AppStrings.tr('সৃজনশীল', 'CQ', lang)),
    ];
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: PorhiTheme.slate100,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        children: <Widget>[
          for (final (value, label) in types)
            Expanded(
              child: Semantics(
                selected: selected == value,
                button: true,
                child: Material(
                  color: selected == value
                      ? PorhiTheme.indigo600
                      : Colors.transparent,
                  borderRadius: BorderRadius.circular(11),
                  child: InkWell(
                    key: Key('board_type_$value'),
                    borderRadius: BorderRadius.circular(11),
                    onTap: () => onSelect(value),
                    child: Container(
                      constraints: const BoxConstraints(minHeight: 44),
                      alignment: Alignment.center,
                      child: Text(
                        label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 13.5,
                          fontWeight: FontWeight.w700,
                          color: selected == value
                              ? PorhiTheme.onBrand
                              : PorhiTheme.slate700,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _FilterOption {
  final String value;
  final String label;
  final int? count;

  const _FilterOption(this.value, this.label, {this.count});
}

/// Shows the current choice; tapping it lists every option in a sheet.
class _FilterField extends StatelessWidget {
  final String label;
  final List<_FilterOption> options;
  final String selected;
  final AppLanguage lang;
  final ValueChanged<String> onSelect;

  const _FilterField({
    super.key,
    required this.label,
    required this.options,
    required this.selected,
    required this.lang,
    required this.onSelect,
  });

  Future<void> _open(BuildContext context) async {
    final value = await showModalBottomSheet<String>(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      backgroundColor: PorhiTheme.canvas,
      constraints: BoxConstraints(
        maxHeight: MediaQuery.sizeOf(context).height * 0.75,
      ),
      builder: (sheetContext) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
              child: Text(
                label,
                style: Theme.of(sheetContext).textTheme.titleLarge,
              ),
            ),
            Flexible(
              child: ListView(
                shrinkWrap: true,
                padding: const EdgeInsets.only(bottom: 12),
                children: <Widget>[
                  for (final o in options)
                    ListTile(
                      key: Key('board_option_${o.value}'),
                      selected: o.value == selected,
                      selectedColor: PorhiTheme.indigo600,
                      contentPadding:
                          const EdgeInsets.symmetric(horizontal: 20),
                      title: Text(
                        o.count == null
                            ? o.label
                            : '${o.label} (${AppStrings.formatNumber(o.count!, lang)})',
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                      trailing: o.value == selected
                          ? const Icon(Icons.check_rounded)
                          : null,
                      onTap: () => Navigator.of(sheetContext).pop(o.value),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
    if (value != null) onSelect(value);
  }

  @override
  Widget build(BuildContext context) {
    final current = options.firstWhere(
      (o) => o.value == selected,
      orElse: () => options.first,
    );
    final active = current.value != 'ALL';
    return Material(
      color: active ? PorhiTheme.indigo50 : PorhiTheme.slate50,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(
          color: active ? PorhiTheme.indigo200 : PorhiTheme.slate200,
        ),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: () => _open(context),
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 8, 8, 8),
          child: Row(
            children: <Widget>[
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    Text(
                      label,
                      style: TextStyle(fontSize: 12, color: PorhiTheme.slate600),
                    ),
                    Text(
                      current.label,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: active
                            ? PorhiTheme.indigo600
                            : PorhiTheme.slate900,
                      ),
                    ),
                  ],
                ),
              ),
              Icon(Icons.expand_more_rounded, color: PorhiTheme.slate600),
            ],
          ),
        ),
      ),
    );
  }
}

String _difficultyLabel(String difficulty, AppLanguage lang) =>
    switch (difficulty.toUpperCase()) {
      'EASY' => AppStrings.tr('সহজ', 'Easy', lang),
      'HARD' => AppStrings.tr('কঠিন', 'Hard', lang),
      _ => AppStrings.tr('মধ্যম', 'Medium', lang),
    };

class _BoardQuestionCard extends StatefulWidget {
  final BoardArchiveController controller;
  final BoardQuestionItemEntity question;
  final int indexNumber;
  final AppLanguage lang;

  const _BoardQuestionCard({
    super.key,
    required this.controller,
    required this.question,
    required this.indexNumber,
    required this.lang,
  });

  @override
  State<_BoardQuestionCard> createState() => _BoardQuestionCardState();
}

class _BoardQuestionCardState extends State<_BoardQuestionCard> {
  bool _isOpeningReportSheet = false;

  Future<void> _openReportSheet() async {
    if (_isOpeningReportSheet) return;
    _isOpeningReportSheet = true;
    try {
      final q = widget.question;
      await ReportContentSheet.show(
        context,
        contentType: ReportContentType.question,
        contentId: q.id,
        topicId: q.topicId.isNotEmpty ? q.topicId : null,
        contentLabel: q.stem.length > 80 ? q.stem.substring(0, 80) : q.stem,
        language: widget.lang,
      );
    } finally {
      if (mounted) {
        _isOpeningReportSheet = false;
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final q = widget.question;
    final lang = widget.lang;
    final controller = widget.controller;
    const labels = <String>['ক', 'খ', 'গ', 'ঘ'];

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Obx(() {
          final chosenOptionId = controller.selectedMcqOptions[q.id];
          final hasAnsweredMcq =
              chosenOptionId != null && chosenOptionId.isNotEmpty;
          final isExplanationExpanded =
              controller.expandedExplanations.contains(q.id);
          final isBookmarked = controller.bookmarkedIds.contains(q.id);
          final isTogglingBookmark =
              controller.togglingBookmarkIds.contains(q.id);
          final cqResult = controller.cqResults[q.id];
          final isSubmittingCq = controller.submittingCqIds.contains(q.id);

          final boardText = q.boardYear != null
              ? '${q.boardLabelBangla} ${AppStrings.formatNumber(q.boardYear!, lang)}'
              : q.boardLabelBangla;

          return LayoutBuilder(
            builder: (context, cardConstraints) {
              return Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: <Widget>[
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    alignment: WrapAlignment.spaceBetween,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: <Widget>[
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: <Widget>[
                          ConstrainedBox(
                            constraints: BoxConstraints(
                              maxWidth: cardConstraints.maxWidth,
                            ),
                            child: Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 9,
                                vertical: 4,
                              ),
                              decoration: BoxDecoration(
                                color: q.isVerifiedBoard
                                    ? PorhiTheme.emerald50
                                    : PorhiTheme.slate100,
                                borderRadius: BorderRadius.circular(999),
                              ),
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: <Widget>[
                                  if (q.isVerifiedBoard) ...<Widget>[
                                    Icon(
                                      Icons.verified_rounded,
                                      size: 13,
                                      color: PorhiTheme.emerald600,
                                    ),
                                    const SizedBox(width: 4),
                                  ],
                                  Flexible(
                                    child: Text(
                                      boardText,
                                      style: TextStyle(
                                        fontSize: 12,
                                        fontWeight: FontWeight.w800,
                                        color: q.isVerifiedBoard
                                            ? PorhiTheme.emerald600
                                            : PorhiTheme.slate700,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                          _SmallBadge(
                            text: q.isCq
                                ? AppStrings.tr('সৃজনশীল (CQ)', 'CQ', lang)
                                : 'MCQ',
                            bg: PorhiTheme.indigo50,
                            fg: PorhiTheme.indigo700,
                          ),
                          _SmallBadge(
                            text: _difficultyLabel(q.difficulty, lang),
                            bg: PorhiTheme.slate100,
                            fg: PorhiTheme.slate700,
                          ),
                        ],
                      ),
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: <Widget>[
                          IconButton(
                            key: Key('board_bookmark_btn_${q.id}'),
                            visualDensity: VisualDensity.compact,
                            tooltip:
                                AppStrings.tr('বুকমার্ক', 'Bookmark', lang),
                            onPressed: isTogglingBookmark
                                ? null
                                : () => controller.toggleBookmark(q),
                            icon: Icon(
                              isBookmarked
                                  ? Icons.bookmark_rounded
                                  : Icons.bookmark_border_rounded,
                              size: 20,
                              color: isBookmarked
                                  ? PorhiTheme.indigo600
                                  : PorhiTheme.slate600,
                            ),
                          ),
                          IconButton(
                            key: Key('board_report_btn_${q.id}'),
                            visualDensity: VisualDensity.compact,
                            tooltip: AppStrings.tr('ভুল রিপোর্ট', 'Report', lang),
                            onPressed: _openReportSheet,
                            icon: Icon(
                              Icons.flag_outlined,
                              size: 19,
                              color: PorhiTheme.slate600,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
              const SizedBox(height: 4),
              Text(
                '#${AppStrings.formatNumber(widget.indexNumber, lang)} • ${<String>[
                  if (q.subjectNameBangla.isNotEmpty) q.subjectNameBangla,
                  if (q.chapterTitleBangla.isNotEmpty) q.chapterTitleBangla,
                  if (q.topicTitleBangla.isNotEmpty) q.topicTitleBangla,
                ].join(' › ')}',
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: PorhiTheme.slate600,
                ),
              ),
              const SizedBox(height: 10),
              RichContentView(
                content: q.stem,
                envConfig: controller.envConfig,
                baseStyle: TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w600,
                  height: 1.5,
                  color: PorhiTheme.slate900,
                ),
              ),
              if (q.isMcq && q.options.isNotEmpty) ...<Widget>[
                const SizedBox(height: 12),
                for (var optIdx = 0; optIdx < q.options.length; optIdx++) ...<Widget>[
                  _BoardMcqOptionTile(
                    key: Key('board_mcq_opt_${q.id}_${q.options[optIdx].id}'),
                    label: optIdx < labels.length
                        ? labels[optIdx]
                        : '${optIdx + 1}',
                    option: q.options[optIdx],
                    hasAnswered: hasAnsweredMcq,
                    isChosen: chosenOptionId == q.options[optIdx].id,
                    isCorrect:
                        controller.isOptionCorrect(q, q.options[optIdx]),
                    envConfig: controller.envConfig,
                    onTap: () =>
                        controller.selectMcqOption(q, q.options[optIdx].id),
                  ),
                  const SizedBox(height: 8),
                ],
                if (hasAnsweredMcq &&
                    q.explanation != null &&
                    q.explanation!.hasAnyContent) ...<Widget>[
                  Align(
                    alignment: Alignment.centerLeft,
                    child: TextButton.icon(
                      key: Key('board_explanation_toggle_${q.id}'),
                      onPressed: () => controller.toggleExplanation(q.id),
                      icon: Icon(
                        isExplanationExpanded
                            ? Icons.keyboard_arrow_up_rounded
                            : Icons.keyboard_arrow_down_rounded,
                        size: 18,
                      ),
                      label: Text(
                        isExplanationExpanded
                            ? AppStrings.tr('ব্যাখ্যা লুকাও', 'Hide Explanation', lang)
                            : AppStrings.tr('ব্যাখ্যা দেখো', 'Show Explanation', lang),
                      ),
                    ),
                  ),
                  if (isExplanationExpanded)
                    ExplanationLayersCard(
                      explanation: q.explanation!,
                      envConfig: controller.envConfig,
                      languageCode: lang.code,
                    ),
                ],
              ],
              if (q.isCq) ...<Widget>[
                CqRubricCard(
                  question: q.toPracticeQuestionEntity(),
                  submittedResult: cqResult,
                  isSubmitting: isSubmittingCq,
                  languageCode: lang.code,
                  envConfig: controller.envConfig,
                  onSubmit: (scores) =>
                      controller.submitCqSelfAssess(q, scores),
                ),
                if (q.explanation != null &&
                    q.explanation!.hasAnyContent) ...<Widget>[
                  const SizedBox(height: 6),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: TextButton.icon(
                      key: Key('board_cq_explanation_toggle_${q.id}'),
                      onPressed: () => controller.toggleExplanation(q.id),
                      icon: Icon(
                        isExplanationExpanded
                            ? Icons.keyboard_arrow_up_rounded
                            : Icons.keyboard_arrow_down_rounded,
                        size: 18,
                      ),
                      label: Text(
                        isExplanationExpanded
                            ? AppStrings.tr(
                                '৬-স্তরের ব্যাখ্যা লুকাও',
                                'Hide 6-Layer Explanation',
                                lang,
                              )
                            : AppStrings.tr(
                                '৬-স্তরের ব্যাখ্যা দেখো',
                                'Show 6-Layer Explanation',
                                lang,
                              ),
                      ),
                    ),
                  ),
                  if (isExplanationExpanded)
                    ExplanationLayersCard(
                      explanation: q.explanation!,
                      envConfig: controller.envConfig,
                      languageCode: lang.code,
                    ),
                ],
              ],
            ],
          );
            },
          );
        }),
      ),
    );
  }
}

class _BoardMcqOptionTile extends StatelessWidget {
  final String label;
  final PracticeOptionEntity option;
  final bool hasAnswered;
  final bool isChosen;
  final bool isCorrect;
  final EnvConfig? envConfig;
  final VoidCallback onTap;

  const _BoardMcqOptionTile({
    super.key,
    required this.label,
    required this.option,
    required this.hasAnswered,
    required this.isChosen,
    required this.isCorrect,
    required this.envConfig,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    var bg = PorhiTheme.slate50;
    var border = PorhiTheme.slate200;
    Widget? trailing;

    if (hasAnswered) {
      if (isCorrect) {
        bg = PorhiTheme.emerald50;
        border = PorhiTheme.emerald600;
        trailing = Icon(
          Icons.check_circle_rounded,
          size: 18,
          color: PorhiTheme.emerald600,
        );
      } else if (isChosen) {
        bg = PorhiTheme.rose50;
        border = PorhiTheme.rose600;
        trailing = Icon(
          Icons.cancel_rounded,
          size: 18,
          color: PorhiTheme.rose600,
        );
      }
    }

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(
          color: bg,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: border,
            width: hasAnswered && (isCorrect || isChosen) ? 1.5 : 1,
          ),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Text(
              '$label.',
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w800,
                color: PorhiTheme.slate600,
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: RichContentView(
                content: option.text,
                envConfig: envConfig,
                baseStyle: TextStyle(
                  fontSize: 13.5,
                  height: 1.45,
                  color: PorhiTheme.slate900,
                ),
              ),
            ),
            if (trailing != null) ...<Widget>[
              const SizedBox(width: 8),
              trailing,
            ],
          ],
        ),
      ),
    );
  }
}

class _SmallBadge extends StatelessWidget {
  final String text;
  final Color bg;
  final Color fg;

  const _SmallBadge({
    required this.text,
    required this.bg,
    required this.fg,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        text,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w800,
          color: fg,
        ),
      ),
    );
  }
}

class _PaginationBar extends StatelessWidget {
  final int currentPage;
  final int totalPages;
  final bool isLoading;
  final AppLanguage lang;
  final VoidCallback onPrevious;
  final VoidCallback onNext;

  const _PaginationBar({
    required this.currentPage,
    required this.totalPages,
    required this.isLoading,
    required this.lang,
    required this.onPrevious,
    required this.onNext,
  });

  @override
  Widget build(BuildContext context) {
    return Wrap(
      spacing: 10,
      runSpacing: 8,
      alignment: WrapAlignment.center,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: <Widget>[
        OutlinedButton.icon(
          key: const Key('board_prev_page_btn'),
          onPressed: currentPage > 1 && !isLoading ? onPrevious : null,
          icon: const Icon(Icons.chevron_left_rounded, size: 18),
          label: Text(AppStrings.tr('পূর্ববর্তী', 'Previous', lang)),
        ),
        Text(
          AppStrings.tr(
            'পৃষ্ঠা ${AppStrings.formatNumber(currentPage, lang)} / ${AppStrings.formatNumber(totalPages, lang)}',
            'Page $currentPage / $totalPages',
            lang,
          ),
          style: TextStyle(
            fontSize: 12.5,
            fontWeight: FontWeight.w700,
            color: PorhiTheme.slate700,
          ),
        ),
        OutlinedButton.icon(
          key: const Key('board_next_page_btn'),
          onPressed: currentPage < totalPages && !isLoading ? onNext : null,
          icon: const Icon(Icons.chevron_right_rounded, size: 18),
          label: Text(AppStrings.tr('পরবর্তী', 'Next', lang)),
        ),
      ],
    );
  }
}

class _BoardEmptyState extends StatelessWidget {
  final AppLanguage lang;

  const _BoardEmptyState({required this.lang});

  @override
  Widget build(BuildContext context) {
    return Card(
      key: const Key('board_empty_state'),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: <Widget>[
            Icon(
              Icons.search_off_rounded,
              size: 40,
              color: PorhiTheme.slate400,
            ),
            const SizedBox(height: 10),
            Text(
              AppStrings.tr(
                'এই ফিল্টারে কোনো বোর্ড প্রশ্ন পাওয়া যায়নি',
                'No board questions found for these filters',
                lang,
              ),
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: PorhiTheme.slate900,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _BoardErrorState extends StatelessWidget {
  final String message;
  final AppLanguage lang;
  final VoidCallback onRetry;

  const _BoardErrorState({
    required this.message,
    required this.lang,
    required this.onRetry,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          children: <Widget>[
            Icon(
              Icons.cloud_off_rounded,
              size: 40,
              color: PorhiTheme.slate400,
            ),
            const SizedBox(height: 10),
            Text(
              message,
              textAlign: TextAlign.center,
              style: TextStyle(color: PorhiTheme.slate700),
            ),
            const SizedBox(height: 12),
            ElevatedButton.icon(
              key: const Key('board_retry_btn'),
              onPressed: onRetry,
              icon: const Icon(Icons.refresh_rounded),
              label: Text(AppStrings.t('action.retry', lang)),
            ),
          ],
        ),
      ),
    );
  }
}

class _InlineErrorBanner extends StatelessWidget {
  final String message;

  const _InlineErrorBanner({super.key, required this.message});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: PorhiTheme.rose50,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: PorhiTheme.rose200),
      ),
      child: Row(
        children: <Widget>[
          Icon(Icons.error_outline, size: 18, color: PorhiTheme.rose600),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              message,
              style: TextStyle(
                fontSize: 12.5,
                fontWeight: FontWeight.w600,
                color: PorhiTheme.rose600,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
