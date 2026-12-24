import 'package:flutter/material.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/core/widgets/subject_icon.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';

class SubjectCard extends StatelessWidget {
  final SubjectEntity subject;
  final AppLanguage language;
  final bool isActive;

  /// Upright card for the grid, instead of a wide list row.
  final bool isGrid;
  final int downloadedChapterCount;
  final VoidCallback? onTap;

  const SubjectCard({
    super.key,
    required this.subject,
    required this.language,
    required this.isActive,
    this.isGrid = false,
    this.downloadedChapterCount = 0,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final chapterText = AppStrings.formatNumber(subject.chapterCount, language);
    final topicText = AppStrings.formatNumber(subject.topicCount, language);
    final badges = <Widget>[
      if (isActive)
        _BadgeChip(
          label: AppStrings.tr('সক্রিয় বিষয়', 'Active', language),
          bgColor: PorhiTheme.indigo50,
          textColor: PorhiTheme.indigo700,
        ),
      if (!subject.isReady)
        _BadgeChip(
          label: AppStrings.tr('শীঘ্রই আসছে', 'Coming Soon', language),
          bgColor: PorhiTheme.slate100,
          textColor: PorhiTheme.slate600,
        ),
      if (downloadedChapterCount > 0)
        _BadgeChip(
          label: AppStrings.tr(
            '${AppStrings.formatNumber(downloadedChapterCount, language)}টি অফলাইন',
            '$downloadedChapterCount offline',
            language,
          ),
          bgColor: PorhiTheme.emerald50,
          textColor: PorhiTheme.emerald600,
        ),
    ];

    final icon = SubjectIcon(subjectId: subject.id, enabled: subject.isReady);
    final details = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        Text(
          subject.nameBangla,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
          style: TextStyle(
            fontSize: 17,
            height: 1.3,
            fontWeight: FontWeight.w700,
            color: subject.isReady ? PorhiTheme.slate900 : PorhiTheme.slate600,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          language == AppLanguage.bn
              ? '$chapterTextটি অধ্যায় • $topicTextটি টপিক'
              : '$chapterText chapters • $topicText topics',
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w500,
            color: PorhiTheme.slate600,
          ),
        ),
        if (badges.isNotEmpty) ...<Widget>[
          const SizedBox(height: 8),
          Wrap(spacing: 6, runSpacing: 4, children: badges),
        ],
      ],
    );

    return Material(
      key: Key('subject_card_${subject.id}'),
      color: PorhiTheme.surface,
      clipBehavior: Clip.antiAlias,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(20),
        side: BorderSide(
          color: isActive ? PorhiTheme.indigo600 : PorhiTheme.slate200,
          width: isActive ? 1.6 : 1,
        ),
      ),
      child: InkWell(
        onTap: subject.isReady ? onTap : null,
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: isGrid
              ? Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[icon, const SizedBox(height: 14), details],
                )
              : Row(
                  children: <Widget>[
                    icon,
                    const SizedBox(width: 14),
                    Expanded(child: details),
                    if (subject.isReady) ...<Widget>[
                      const SizedBox(width: 8),
                      Icon(
                        Icons.chevron_right_rounded,
                        color: PorhiTheme.slate500,
                        size: 22,
                      ),
                    ],
                  ],
                ),
        ),
      ),
    );
  }
}

class _BadgeChip extends StatelessWidget {
  final String label;
  final Color bgColor;
  final Color textColor;

  const _BadgeChip({
    required this.label,
    required this.bgColor,
    required this.textColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        label,
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w700,
          color: textColor,
        ),
      ),
    );
  }
}
