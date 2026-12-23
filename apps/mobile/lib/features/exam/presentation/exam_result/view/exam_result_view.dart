import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/app/env.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/rich_content/rich_content_view.dart';
import 'package:porhi/features/content_report/domain/entities/content_report_entity.dart';
import 'package:porhi/features/content_report/presentation/report_sheet/report_content_sheet.dart';
import 'package:porhi/features/exam/domain/entities/exam_entities.dart';
import 'package:porhi/features/exam/presentation/exam_result/controller/exam_result_controller.dart';
import 'package:porhi/features/practice/presentation/shared/explanation_layers_card.dart';

class ExamResultView extends GetView<ExamResultController> {
  const ExamResultView({super.key});

  String _formatScoreValue(double value, AppLanguage lang) {
    final rounded = (value * 100).round() / 100;
    final text = rounded == rounded.roundToDouble()
        ? rounded.toInt().toString()
        : rounded.toString();
    return AppStrings.formatNumber(text, lang);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Obx(() {
          final lang = controller.language.value;
          return Text(
            AppStrings.tr('পরীক্ষার ফলাফল', 'Exam Result', lang),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          );
        }),
      ),
      body: Obx(() {
        final lang = controller.language.value;
        final loading = controller.isLoading.value;
        final error = controller.errorMessage.value;
        final res = controller.result.value;

        if (loading && res == null) {
          return const Center(child: CircularProgressIndicator());
        }

        if (error != null && res == null) {
          return Center(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: <Widget>[
                  Icon(
                    Icons.error_outline,
                    size: 40,
                    color: PorhiTheme.rose600,
                  ),
                  const SizedBox(height: 10),
                  Text(error, textAlign: TextAlign.center),
                  const SizedBox(height: 14),
                  ElevatedButton(
                    onPressed: controller.loadSession,
                    child: Text(AppStrings.t('action.retry', lang)),
                  ),
                ],
              ),
            ),
          );
        }

        if (res == null) {
          return Center(child: Text(AppStrings.t('common.noData', lang)));
        }

        return RefreshIndicator(
          onRefresh: controller.loadSession,
          child: SingleChildScrollView(
            controller: controller.scrollController,
            physics: const AlwaysScrollableScrollPhysics(),
            padding: const EdgeInsets.fromLTRB(18, 16, 18, 32),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: <Widget>[
                if (error != null) ...<Widget>[
                  Container(
                    key: const Key('exam_result_refresh_error_banner'),
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: PorhiTheme.rose50,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: PorhiTheme.rose200),
                    ),
                    child: Row(
                      children: <Widget>[
                        Icon(
                          Icons.error_outline,
                          size: 18,
                          color: PorhiTheme.rose600,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            error,
                            style: TextStyle(
                              fontSize: 12.5,
                              fontWeight: FontWeight.w600,
                              color: PorhiTheme.rose600,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
                _ScoreSummaryCard(
                  result: res,
                  title: controller.headerTitle.value,
                  formattedScore: _formatScoreValue(res.score, lang),
                  formattedDeduction: _formatScoreValue(
                    res.negativeDeduction,
                    lang,
                  ),
                  formattedNegRatio: _formatScoreValue(res.negativeRatio, lang),
                  lang: lang,
                  onRetake: controller.retakeExam,
                  onBack: controller.goBackToChapterOrSubjects,
                ),
                const SizedBox(height: 18),
                Text(
                  AppStrings.tr(
                    'প্রশ্নভিত্তিক বিশ্লেষণ ও ব্যাখ্যা',
                    'Question-by-Question Review',
                    lang,
                  ),
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: PorhiTheme.slate900,
                  ),
                ),
                const SizedBox(height: 10),
                if (res.answersWithExplanation.isEmpty)
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Text(
                        AppStrings.tr(
                          'বিস্তারিত উত্তর পাওয়া যায়নি।',
                          'No question breakdown available.',
                          lang,
                        ),
                      ),
                    ),
                  )
                else
                  ...List<Widget>.generate(res.answersWithExplanation.length, (
                    index,
                  ) {
                    final item = res.answersWithExplanation[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: _ReviewedQuestionCard(
                        index: index,
                        item: item,
                        lang: lang,
                        envConfig: controller.envConfig,
                        isPendingServerGrading: res.isPendingServerGrading,
                        isExpanded: controller.expandedExplanationIds.contains(
                          item.questionId,
                        ),
                        onToggleExplanation: () =>
                            controller.toggleExplanation(item.questionId),
                      ),
                    );
                  }),
              ],
            ),
          ),
        );
      }),
    );
  }
}

class _ScoreSummaryCard extends StatelessWidget {
  final ExamResultEntity result;
  final String title;
  final String formattedScore;
  final String formattedDeduction;
  final String formattedNegRatio;
  final AppLanguage lang;
  final VoidCallback onRetake;
  final VoidCallback onBack;

  const _ScoreSummaryCard({
    required this.result,
    required this.title,
    required this.formattedScore,
    required this.formattedDeduction,
    required this.formattedNegRatio,
    required this.lang,
    required this.onRetake,
    required this.onBack,
  });

  @override
  Widget build(BuildContext context) {
    final totalStr = AppStrings.formatNumber(result.totalQuestions, lang);
    final accuracyStr = AppStrings.formatNumber(result.accuracyPercent, lang);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: <Widget>[
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: PorhiTheme.amber100,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Icon(
                Icons.emoji_events_rounded,
                size: 30,
                color: PorhiTheme.amber600,
              ),
            ),
            const SizedBox(height: 10),
            if (title.isNotEmpty) ...<Widget>[
              Text(
                title,
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 12.5,
                  fontWeight: FontWeight.w700,
                  color: PorhiTheme.slate600,
                ),
              ),
              const SizedBox(height: 4),
            ],
            Text(
              result.isPendingServerGrading
                  ? AppStrings.tr(
                      'সার্ভার মূল্যায়ন অপেক্ষমাণ',
                      'Pending Server Grading',
                      lang,
                    )
                  : '$formattedScore / $totalStr',
              key: const Key('exam_score_headline'),
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: result.isPendingServerGrading ? 20 : 26,
                fontWeight: FontWeight.w900,
                color: PorhiTheme.slate900,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              result.isPendingServerGrading
                  ? AppStrings.tr(
                      'উত্তর দেওয়া হয়েছে: ${AppStrings.formatNumber(result.totalQuestions - result.skippedCount, lang)} / $totalStr',
                      'Answered: ${result.totalQuestions - result.skippedCount} / ${result.totalQuestions}',
                      lang,
                    )
                  : AppStrings.tr(
                      'সঠিকতার হার: $accuracyStr%',
                      'Accuracy: $accuracyStr%',
                      lang,
                    ),
              style: TextStyle(
                fontSize: 13.5,
                fontWeight: FontWeight.w700,
                color: PorhiTheme.indigo600,
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              alignment: WrapAlignment.center,
              children: <Widget>[
                if (result.percentile != null)
                  Container(
                    key: const Key('exam_percentile_badge'),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: PorhiTheme.indigo50,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(color: PorhiTheme.indigo200),
                    ),
                    child: Text(
                      AppStrings.tr(
                        'পারসেন্টাইল: ${AppStrings.formatNumber(result.percentile!, lang)}%',
                        'Percentile: ${result.percentile}%',
                        lang,
                      ),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w800,
                        color: PorhiTheme.indigo700,
                      ),
                    ),
                  ),
                if (result.isPendingServerGrading)
                  Container(
                    key: const Key('exam_pending_grading_badge'),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 8,
                    ),
                    decoration: BoxDecoration(
                      color: PorhiTheme.amber50,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: PorhiTheme.amber200),
                    ),
                    child: Text(
                      AppStrings.tr(
                        'অফলাইন থাকায় উত্তরপত্র কিউতে জমা আছে। অনলাইন হলেই পূর্ণ নম্বর, পারসেন্টাইল ও ব্যাখ্যা আপডেট হবে।',
                        'Your answers are saved offline. Final score, percentile, and explanations will update once synced with the server.',
                        lang,
                      ),
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: PorhiTheme.amber800,
                      ),
                    ),
                  ),
                if (result.isQueuedOffline)
                  Container(
                    key: const Key('exam_offline_queued_badge'),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: PorhiTheme.amber100,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(color: PorhiTheme.amber200),
                    ),
                    child: Text(
                      AppStrings.tr(
                        'অফলাইন সিঙ্ক কিউতে সংরক্ষিত',
                        'Queued for Offline Sync',
                        lang,
                      ),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: PorhiTheme.amber800,
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 14),
            if (!result.isPendingServerGrading)
              Wrap(
                spacing: 8,
                runSpacing: 8,
                alignment: WrapAlignment.center,
                children: <Widget>[
                  _BreakdownPill(
                    label: AppStrings.tr(
                      'সঠিক: ${AppStrings.formatNumber(result.correctCount, lang)}',
                      'Correct: ${result.correctCount}',
                      lang,
                    ),
                    bg: PorhiTheme.emerald50,
                    fg: PorhiTheme.emerald600,
                  ),
                  _BreakdownPill(
                    label: AppStrings.tr(
                      'ভুল: ${AppStrings.formatNumber(result.wrongCount, lang)}',
                      'Wrong: ${result.wrongCount}',
                      lang,
                    ),
                    bg: PorhiTheme.rose50,
                    fg: PorhiTheme.rose600,
                  ),
                  _BreakdownPill(
                    label: AppStrings.tr(
                      'বাদ দেওয়া: ${AppStrings.formatNumber(result.skippedCount, lang)}',
                      'Skipped: ${result.skippedCount}',
                      lang,
                    ),
                    bg: PorhiTheme.slate100,
                    fg: PorhiTheme.slate700,
                  ),
                  _BreakdownPill(
                    label: result.negativeRatio > 0
                        ? AppStrings.tr(
                            'নেগেটিভ কাটা: -$formattedDeduction (-$formattedNegRatio/ভুল)',
                            'Negative: -$formattedDeduction (-$formattedNegRatio/wrong)',
                            lang,
                          )
                        : AppStrings.tr('নেগেটিভ কাটা: ০', 'Negative: 0', lang),
                    bg: PorhiTheme.amber50,
                    fg: PorhiTheme.amber800,
                  ),
                ],
              ),
            const SizedBox(height: 16),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              alignment: WrapAlignment.center,
              children: <Widget>[
                ElevatedButton.icon(
                  key: const Key('exam_retake_btn'),
                  onPressed: onRetake,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: PorhiTheme.indigo600,
                    foregroundColor: PorhiTheme.onBrand,
                  ),
                  icon: const Icon(Icons.replay_rounded, size: 18),
                  label: Text(
                    AppStrings.tr('পুনরায় পরীক্ষা দাও', 'Retake Exam', lang),
                  ),
                ),
                OutlinedButton.icon(
                  key: const Key('exam_back_btn'),
                  onPressed: onBack,
                  icon: const Icon(Icons.arrow_back_rounded, size: 18),
                  label: Text(
                    AppStrings.tr('অধ্যায়ে ফিরে যাও', 'Back to Chapter', lang),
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

class _BreakdownPill extends StatelessWidget {
  final String label;
  final Color bg;
  final Color fg;

  const _BreakdownPill({
    required this.label,
    required this.bg,
    required this.fg,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(10),
      ),
      child: Text(
        label,
        style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: fg),
      ),
    );
  }
}

class _ReviewedQuestionCard extends StatefulWidget {
  final int index;
  final ExamReviewedAnswerEntity item;
  final AppLanguage lang;
  final EnvConfig? envConfig;
  final bool isPendingServerGrading;
  final bool isExpanded;
  final VoidCallback onToggleExplanation;

  const _ReviewedQuestionCard({
    required this.index,
    required this.item,
    required this.lang,
    required this.envConfig,
    this.isPendingServerGrading = false,
    required this.isExpanded,
    required this.onToggleExplanation,
  });

  @override
  State<_ReviewedQuestionCard> createState() => _ReviewedQuestionCardState();
}

class _ReviewedQuestionCardState extends State<_ReviewedQuestionCard> {
  bool _isOpeningReportSheet = false;

  Future<void> _handleOpenReport() async {
    if (_isOpeningReportSheet || !mounted) return;
    _isOpeningReportSheet = true;
    final item = widget.item;
    try {
      await ReportContentSheet.show(
        context,
        contentType: ReportContentType.question,
        contentId: item.questionId,
        topicId: item.topicId,
        contentLabel: item.stem.length > 80
            ? item.stem.substring(0, 80)
            : item.stem,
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
    final index = widget.index;
    final item = widget.item;
    final lang = widget.lang;
    final envConfig = widget.envConfig;
    final isExpanded = widget.isExpanded;
    final isSkipped =
        item.selectedOptionId == null || item.selectedOptionId!.isEmpty;
    final hasLocalAnswerKey =
        item.correctOptionId != null ||
        item.options.any((opt) => opt.isCorrect != null);
    final isUngraded = widget.isPendingServerGrading && !hasLocalAnswerKey;

    final statusColor = isSkipped
        ? PorhiTheme.slate600
        : isUngraded
        ? PorhiTheme.indigo700
        : (item.isCorrect ? PorhiTheme.emerald600 : PorhiTheme.rose600);
    final statusBg = isSkipped
        ? PorhiTheme.slate100
        : isUngraded
        ? PorhiTheme.indigo50
        : (item.isCorrect ? PorhiTheme.emerald50 : PorhiTheme.rose50);
    final statusLabel = isSkipped
        ? AppStrings.tr('বাদ দেওয়া হয়েছে', 'Skipped', lang)
        : isUngraded
        ? AppStrings.tr('উত্তরিত', 'Answered', lang)
        : (item.isCorrect
              ? AppStrings.tr('সঠিক', 'Correct', lang)
              : AppStrings.tr('ভুল', 'Wrong', lang));

    final hasExplanation =
        item.explanation != null && item.explanation!.hasAnyContent;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: <Widget>[
            Wrap(
              spacing: 8,
              runSpacing: 6,
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: <Widget>[
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: statusBg,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    '${AppStrings.tr('প্রশ্ন', 'Q', lang)} ${AppStrings.formatNumber(index + 1, lang)} • $statusLabel',
                    style: TextStyle(
                      fontSize: 11.5,
                      fontWeight: FontWeight.w800,
                      color: statusColor,
                    ),
                  ),
                ),
                IconButton(
                  key: Key('exam_report_q_${item.questionId}'),
                  tooltip: AppStrings.tr('রিপোর্ট করুন', 'Report Issue', lang),
                  onPressed: _handleOpenReport,
                  icon: Icon(
                    Icons.flag_outlined,
                    size: 18,
                    color: PorhiTheme.slate600,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            RichContentView(
              content: item.stem,
              envConfig: envConfig,
              baseStyle: TextStyle(
                fontSize: 14.5,
                fontWeight: FontWeight.w700,
                height: 1.45,
                color: PorhiTheme.slate900,
              ),
            ),
            const SizedBox(height: 10),
            ...item.options.map((opt) {
              final isSelected = opt.id == item.selectedOptionId;
              final isCorrect =
                  opt.id == item.correctOptionId || opt.isCorrect == true;

              Color bg = PorhiTheme.slate50;
              Color border = PorhiTheme.slate200;
              IconData? icon;
              Color? iconColor;

              if (isUngraded) {
                if (isSelected) {
                  bg = PorhiTheme.indigo50;
                  border = PorhiTheme.indigo600;
                  icon = Icons.radio_button_checked_rounded;
                  iconColor = PorhiTheme.indigo600;
                }
              } else if (isCorrect) {
                bg = PorhiTheme.emerald50;
                border = PorhiTheme.emerald600;
                icon = Icons.check_circle_rounded;
                iconColor = PorhiTheme.emerald600;
              } else if (isSelected && !item.isCorrect) {
                bg = PorhiTheme.rose50;
                border = PorhiTheme.rose600;
                icon = Icons.cancel_rounded;
                iconColor = PorhiTheme.rose600;
              }

              return Container(
                margin: const EdgeInsets.only(bottom: 8),
                padding: const EdgeInsets.symmetric(
                  horizontal: 10,
                  vertical: 9,
                ),
                decoration: BoxDecoration(
                  color: bg,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: border),
                ),
                child: Row(
                  children: <Widget>[
                    Expanded(
                      child: RichContentView(
                        content: opt.text,
                        envConfig: envConfig,
                        baseStyle: TextStyle(
                          fontSize: 13.5,
                          color: PorhiTheme.slate900,
                        ),
                      ),
                    ),
                    if (icon != null) ...<Widget>[
                      const SizedBox(width: 8),
                      Icon(icon, size: 18, color: iconColor),
                    ],
                  ],
                ),
              );
            }),
            if (hasExplanation) ...<Widget>[
              const SizedBox(height: 4),
              Align(
                alignment: Alignment.centerLeft,
                child: TextButton.icon(
                  key: Key('exam_toggle_exp_${item.questionId}'),
                  onPressed: widget.onToggleExplanation,
                  icon: Icon(
                    isExpanded
                        ? Icons.keyboard_arrow_up_rounded
                        : Icons.lightbulb_outline_rounded,
                    size: 18,
                  ),
                  label: Text(
                    isExpanded
                        ? AppStrings.tr(
                            'ব্যাখ্যা লুকাও',
                            'Hide Explanation',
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
              if (isExpanded)
                ExplanationLayersCard(
                  key: ValueKey<String>('exam_exp_card_${item.questionId}'),
                  explanation: item.explanation!,
                  envConfig: envConfig,
                  languageCode: lang.code,
                ),
            ],
          ],
        ),
      ),
    );
  }
}
