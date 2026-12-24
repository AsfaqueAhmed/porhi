import 'dart:async';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:network/network.dart' show ErrorResponse;
import 'package:porhi/core/i18n/app_strings.dart';
import 'package:porhi/features/auth/domain/entities/auth_user_entity.dart';
import 'package:porhi/features/auth/domain/usecases/auth_usecases.dart';
import 'package:porhi/features/curriculum/domain/entities/curriculum_entities.dart';
import 'package:porhi/features/curriculum/domain/usecases/curriculum_usecases.dart';
import 'package:shared_preferences/shared_preferences.dart';

class SubjectsController extends GetxController {
  final GetSubjectsUseCase _getSubjectsUseCase;
  final GetCachedSubjectsUseCase _getCachedSubjectsUseCase;
  final FilterSubjectsUseCase _filterSubjectsUseCase;
  final GetDownloadedChaptersUseCase _getDownloadedChaptersUseCase;
  final GetActiveCurriculumSubjectUseCase _getActiveSubjectUseCase;
  final SetActiveCurriculumSubjectUseCase _setActiveSubjectUseCase;
  final GetCachedUserUseCase _getCachedUserUseCase;
  final GetLanguageUseCase _getLanguageUseCase;
  final VoidCallback? _onActiveSubjectChanged;

  SubjectsController({
    required this._getSubjectsUseCase,
    required this._getCachedSubjectsUseCase,
    required this._filterSubjectsUseCase,
    required this._getDownloadedChaptersUseCase,
    required this._getActiveSubjectUseCase,
    required this._setActiveSubjectUseCase,
    required this._getCachedUserUseCase,
    required this._getLanguageUseCase,
    this._onActiveSubjectChanged,
  });

  static const String _gridKey = 'porhi_subjects_grid';

  /// Whether subjects show as a grid of cards or as a list.
  final RxBool isGrid = true.obs;

  final TextEditingController searchController = TextEditingController();

  final Rx<AppLanguage> language = AppLanguage.bn.obs;
  final Rx<StudentTrack> selectedTrack = StudentTrack.ssc.obs;
  final RxString searchQuery = ''.obs;
  final RxString activeSubjectId = 'sub_ssc_physics'.obs;

  final RxList<SubjectEntity> allSubjects = <SubjectEntity>[].obs;
  final RxList<SubjectEntity> filteredSubjects = <SubjectEntity>[].obs;
  final RxList<DownloadedChapterEntity> downloadedChapters =
      <DownloadedChapterEntity>[].obs;

  final RxBool isLoading = false.obs;
  final RxBool isOfflineCache = false.obs;
  final RxnString errorMessage = RxnString();

  int _loadGeneration = 0;
  bool _isSelectingSubject = false;
  String? _loadedProgram;

  @override
  void onInit() {
    super.onInit();
    unawaited(_restoreLayout());
    refreshPreferences();
    loadSubjects();
  }

  Future<void> _restoreLayout() async {
    final prefs = await SharedPreferences.getInstance();
    if (isClosed) return;
    isGrid.value = prefs.getBool(_gridKey) ?? true;
  }

  Future<void> setGrid(bool value) async {
    isGrid.value = value;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_gridKey, value);
  }

  void refreshPreferences() {
    language.value = AppLanguage.fromCode(_getLanguageUseCase());
    final user = _getCachedUserUseCase();
    activeSubjectId.value = _getActiveSubjectUseCase(user?.selectedClass);
    selectedTrack.value = user?.selectedClass ?? StudentTrack.ssc;
  }

  Future<void> refreshDownloadedChapters() async {
    final chapters = await _getDownloadedChaptersUseCase();
    if (isClosed) return;
    downloadedChapters.assignAll(chapters);
  }

  Future<void> refreshFromAccount() async {
    final previousProgram = selectedTrack.value;
    final previousActive = activeSubjectId.value;
    refreshPreferences();
    if (previousProgram != selectedTrack.value) {
      await loadSubjects();
      return;
    }
    if (previousActive != activeSubjectId.value && allSubjects.isNotEmpty) {
      _applyFilters();
    }
    await refreshDownloadedChapters();
  }

  Future<void> loadSubjects() async {
    final generation = ++_loadGeneration;
    refreshPreferences();
    final program = selectedTrack.value.apiValue;
    if (_loadedProgram != null && _loadedProgram != program) {
      allSubjects.clear();
      filteredSubjects.clear();
      _loadedProgram = null;
    }
    isLoading.value = true;
    errorMessage.value = null;

    try {
      await refreshDownloadedChapters();
      if (isClosed || generation != _loadGeneration) return;

      if (allSubjects.isEmpty) {
        final cachedSubjects = await _getCachedSubjectsUseCase(
          program: program,
        );
        if (isClosed || generation != _loadGeneration) return;
        if (cachedSubjects.isNotEmpty) {
          allSubjects.assignAll(cachedSubjects);
          _loadedProgram = program;
          isOfflineCache.value = true;
          _applyFilters();
        }
      }

      final result = await _getSubjectsUseCase(program: program);
      if (isClosed || generation != _loadGeneration) return;

      result.fold(
        (err) {
          if (allSubjects.isNotEmpty) {
            isOfflineCache.value = true;
          } else {
            errorMessage.value = _resolveErrorMessage(
              err,
              fallbackBn: 'বিষয়ের তালিকা লোড করা যায়নি। আবার চেষ্টা করুন।',
              fallbackEn: 'Could not load subject catalog. Please try again.',
            );
          }
        },
        (subjects) {
          allSubjects.assignAll(subjects);
          _loadedProgram = program;
          isOfflineCache.value =
              subjects.isNotEmpty && subjects.every((s) => s.isFromCache);
          _applyFilters();
        },
      );
    } finally {
      if (!isClosed && generation == _loadGeneration) {
        isLoading.value = false;
      }
    }
  }

  void onSearchQueryChanged(String value) {
    searchQuery.value = value;
    _applyFilters();
  }

  void clearSearchQuery() {
    if (searchController.text.isNotEmpty) {
      searchController.clear();
    }
    if (searchQuery.value.isNotEmpty) {
      searchQuery.value = '';
      _applyFilters();
    }
  }

  void _applyFilters() {
    final filtered = _filterSubjectsUseCase(
      subjects: allSubjects,
      trackFilter: selectedTrack.value,
      query: searchQuery.value,
      activeSubjectId: activeSubjectId.value,
    );
    filteredSubjects.assignAll(filtered);
  }

  /// Persists [subject] as active and notifies listeners before navigation.
  Future<bool> selectSubject(SubjectEntity subject) async {
    if (!subject.isReady || _isSelectingSubject) return false;
    _isSelectingSubject = true;
    try {
      await _setActiveSubjectUseCase(subject.id);
      if (isClosed) return false;
      activeSubjectId.value = subject.id;
      _applyFilters();
      _onActiveSubjectChanged?.call();
      return true;
    } finally {
      _isSelectingSubject = false;
    }
  }

  /// Selects [subject] and runs [navigate] while guarding against rapid double-taps.
  Future<void> openSubject(
    SubjectEntity subject,
    Future<void> Function() navigate,
  ) async {
    if (!subject.isReady || _isSelectingSubject) return;
    _isSelectingSubject = true;
    try {
      await _setActiveSubjectUseCase(subject.id);
      if (isClosed) return;
      activeSubjectId.value = subject.id;
      _applyFilters();
      _onActiveSubjectChanged?.call();
      await navigate();
    } finally {
      _isSelectingSubject = false;
    }
  }

  /// Runs [navigate] for an already-known subject shortcut while preventing
  /// duplicate route pushes from rapid double-taps.
  Future<void> openSubjectRoute(Future<void> Function() navigate) async {
    if (_isSelectingSubject) return;
    _isSelectingSubject = true;
    try {
      await navigate();
    } finally {
      _isSelectingSubject = false;
    }
  }

  int downloadedCountForSubject(String subjectId) {
    return downloadedChapters.where((c) => c.subjectId == subjectId).length;
  }

  String _resolveErrorMessage(
    ErrorResponse err, {
    required String fallbackBn,
    required String fallbackEn,
  }) {
    final message = err.message?.trim();
    if (message != null && message.isNotEmpty) {
      return message;
    }
    return AppStrings.tr(fallbackBn, fallbackEn, language.value);
  }

  @override
  void onClose() {
    searchController.dispose();
    super.onClose();
  }
}
