import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/core/theme/porhi_theme.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';
import 'package:porhi/features/curriculum/presentation/subjects/controller/subjects_controller.dart';
import 'package:porhi/features/curriculum/presentation/subjects/widgets/subject_card.dart';
import 'package:porhi/routes/app_routes.dart';

class SubjectsView extends GetView<SubjectsController> {
  final Future<void> Function()? onAccountTap;

  const SubjectsView({super.key, this.onAccountTap});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Obx(() {
          final lang = controller.language.value;
          final isCached = controller.isOfflineCache.value;
          return Row(
            children: <Widget>[
              Flexible(
                child: Text(
                  AppStrings.tr('বিষয় ক্যাটালগ', 'Subject Catalog', lang),
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (isCached) ...<Widget>[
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
            final isGrid = controller.isGrid.value;
            return IconButton(
              key: const Key('subjects_layout_toggle'),
              tooltip: isGrid
                  ? AppStrings.tr(
                      'তালিকা আকারে দেখাও',
                      'Show as list',
                      controller.language.value,
                    )
                  : AppStrings.tr(
                      'কার্ড আকারে দেখাও',
                      'Show as cards',
                      controller.language.value,
                    ),
              icon: Icon(
                isGrid ? Icons.view_agenda_outlined : Icons.grid_view_rounded,
              ),
              onPressed: () => controller.setGrid(!isGrid),
            );
          }),
          const SizedBox(width: 8),
        ],
      ),
      body: Obx(() {
        final lang = controller.language.value;
        final isLoading = controller.isLoading.value;
        final subjects = controller.filteredSubjects;
        final allCount = controller.allSubjects.length;
        final error = controller.errorMessage.value;
        final activeId = controller.activeSubjectId.value;
        final downloaded = controller.downloadedChapters;
        final isGrid = controller.isGrid.value;

        if (isLoading && allCount == 0 && downloaded.isEmpty) {
          return const Center(child: CircularProgressIndicator());
        }

        if (error != null && allCount == 0 && downloaded.isEmpty) {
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
                    onPressed: controller.loadSubjects,
                    icon: const Icon(Icons.refresh_rounded),
                    label: Text(AppStrings.t('action.retry', lang)),
                  ),
                ],
              ),
            ),
          );
        }

        return RefreshIndicator(
          onRefresh: controller.loadSubjects,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(18, 8, 18, 28),
            children: <Widget>[
              TextField(
                key: const Key('subjects_search_input'),
                controller: controller.searchController,
                onChanged: controller.onSearchQueryChanged,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.search_rounded),
                  hintText: AppStrings.tr(
                    'বিষয় খুঁজুন...',
                    'Search subjects...',
                    lang,
                  ),
                  suffixIcon: controller.searchQuery.value.isEmpty
                      ? null
                      : IconButton(
                          key: const Key('subjects_search_clear_btn'),
                          icon: const Icon(Icons.clear_rounded, size: 18),
                          onPressed: controller.clearSearchQuery,
                        ),
                ),
              ),
              const SizedBox(height: 12),
              if (downloaded.isNotEmpty) ...<Widget>[
                _DownloadedChaptersCard(
                  language: lang,
                  downloaded: downloaded,
                  onOpenSubject: (subjectId) => controller.openSubjectRoute(
                    () => _openCurriculumRoute(context, subjectId),
                  ),
                ),
              ],
              if (error != null && allCount == 0) ...<Widget>[
                const SizedBox(height: 14),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      children: <Widget>[
                        Text(
                          error,
                          textAlign: TextAlign.center,
                          style: TextStyle(color: PorhiTheme.slate700),
                        ),
                        const SizedBox(height: 10),
                        OutlinedButton.icon(
                          onPressed: controller.loadSubjects,
                          icon: const Icon(Icons.refresh_rounded, size: 18),
                          label: Text(AppStrings.t('action.retry', lang)),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
              const SizedBox(height: 14),
              if (subjects.isEmpty && allCount > 0)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 32),
                  child: Center(
                    child: Text(
                      AppStrings.t('common.noData', lang),
                      style: TextStyle(color: PorhiTheme.slate600),
                    ),
                  ),
                )
              else if (isGrid)
                _SubjectGrid(
                  children: <Widget>[
                    for (final subject in subjects)
                      SubjectCard(
                        subject: subject,
                        language: lang,
                        isActive: subject.id == activeId,
                        isGrid: true,
                        downloadedChapterCount: controller
                            .downloadedCountForSubject(subject.id),
                        onTap: () => _handleSelectSubject(context, subject),
                      ),
                  ],
                )
              else
                ...subjects.map(
                  (subject) => Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: SubjectCard(
                      subject: subject,
                      language: lang,
                      isActive: subject.id == activeId,
                      downloadedChapterCount: controller
                          .downloadedCountForSubject(subject.id),
                      onTap: () => _handleSelectSubject(context, subject),
                    ),
                  ),
                ),
              const SizedBox(height: 16),
            ],
          ),
        );
      }),
    );
  }

  Future<void> _handleSelectSubject(
    BuildContext context,
    SubjectEntity subject,
  ) async {
    await controller.openSubject(
      subject,
      () => _openCurriculumRoute(context, subject.id),
    );
  }

  Future<void> _openCurriculumRoute(
    BuildContext context,
    String subjectId,
  ) async {
    if (!context.mounted) return;
    final originRoute = Get.currentRoute;
    await Get.toNamed(AppRoutes.chaptersForSubject(subjectId));
    if (!context.mounted || Get.currentRoute != originRoute) {
      return;
    }
    if (Get.isRegistered<SubjectsController>()) {
      await Get.find<SubjectsController>().refreshDownloadedChapters();
    }
  }
}

/// Rows of equally tall cards. Fewer columns when the text is large, so names
/// are never squeezed.
class _SubjectGrid extends StatelessWidget {
  static const double _gap = 12;

  final List<Widget> children;

  const _SubjectGrid({required this.children});

  @override
  Widget build(BuildContext context) {
    final textScale = MediaQuery.textScalerOf(context).scale(16) / 16;
    return LayoutBuilder(
      builder: (context, constraints) {
        final columns = (constraints.maxWidth / (136 * textScale))
            .floor()
            .clamp(1, constraints.maxWidth >= 560 ? 4 : 2);
        return Column(
          children: <Widget>[
            for (var i = 0; i < children.length; i += columns)
              Padding(
                padding: const EdgeInsets.only(bottom: _gap),
                child: IntrinsicHeight(
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: <Widget>[
                      for (var c = 0; c < columns; c++) ...<Widget>[
                        if (c > 0) const SizedBox(width: _gap),
                        Expanded(
                          child: i + c < children.length
                              ? children[i + c]
                              : const SizedBox.shrink(),
                        ),
                      ],
                    ],
                  ),
                ),
              ),
          ],
        );
      },
    );
  }
}

class _DownloadedChaptersCard extends StatelessWidget {
  final AppLanguage language;
  final List<DownloadedChapterEntity> downloaded;
  final ValueChanged<String> onOpenSubject;

  const _DownloadedChaptersCard({
    required this.language,
    required this.downloaded,
    required this.onOpenSubject,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      key: const Key('downloaded_chapters_summary'),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: PorhiTheme.indigo50,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: PorhiTheme.indigo200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            children: <Widget>[
              Icon(
                Icons.offline_pin_rounded,
                size: 18,
                color: PorhiTheme.indigo600,
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  AppStrings.tr(
                    'অফলাইনে সংরক্ষিত অধ্যায় (${AppStrings.formatNumber(downloaded.length, language)})',
                    'Saved Offline Chapters (${downloaded.length})',
                    language,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: PorhiTheme.slate900,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: downloaded.take(4).map((chapter) {
              return ActionChip(
                key: Key('offline_chapter_shortcut_${chapter.chapterId}'),
                avatar: Icon(
                  Icons.download_done_rounded,
                  size: 15,
                  color: PorhiTheme.indigo600,
                ),
                label: Text(
                  chapter.titleBangla,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                backgroundColor: PorhiTheme.surface,
                side: BorderSide(color: PorhiTheme.indigo200),
                onPressed: () => onOpenSubject(chapter.subjectId),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }
}
