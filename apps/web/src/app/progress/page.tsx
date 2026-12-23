'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  TrendingDown,
  AlertOctagon,
  BookOpen,
  RotateCcw,
  Layers,
  Trophy,
  CheckCircle2,
  Share2,
  Copy,
  Trash2,
} from 'lucide-react';
import { useUserStore, ServerOverviewPayload } from '@/store/user-store';
import { useLanguageStore } from '@/store/language-store';
import { toBanglaDigits } from '@/lib/formatters';
import { LatexRenderer } from '@/components/math/latex-renderer';
import { ChapterItem, countCompletedTopics, findTopicHierarchy } from '@/lib/curriculum-data';
import { apiClient } from '@/lib/api-client';
import { ensureGuestSession } from '@/lib/guest-session';
import type {
  ExamHistoryResponseDTO,
  ExamHistoryItemDTO,
  GuardianShareLinkDTO,
} from '@pori/shared';

export default function ProgressPage() {
  const {
    activeSubject,
    completedTopics,
    topicMastery,
    savedMistakes,
    examHistory,
    resolveMistake,
    hydrateFromServerOverview,
  } = useUserStore();
  const { tr, language } = useLanguageStore();
  const subjectName = activeSubject?.nameBangla || 'পদার্থবিজ্ঞান';
  const subjectId = activeSubject?.id || 'sub_ssc_physics';

  const [mistakeTab, setMistakeTab] = useState<'UNRESOLVED' | 'RESOLVED'>('UNRESOLVED');
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [serverTotalTopics, setServerTotalTopics] = useState<number | null>(null);
  const [serverHistory, setServerHistory] = useState<ExamHistoryResponseDTO | null>(null);
  const [examFilter, setExamFilter] = useState<'ALL' | 'CHAPTER_TEST' | 'SUBJECT_TEST'>('ALL');
  const [shareLinks, setShareLinks] = useState<GuardianShareLinkDTO[]>([]);
  const [shareAudience, setShareAudience] = useState<'PARENT' | 'TEACHER'>('PARENT');
  const [shareRecipientLabel, setShareRecipientLabel] = useState('');
  const [creatingShareLink, setCreatingShareLink] = useState(false);
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);

  useEffect(() => {
    async function loadServerProgress() {
      try {
        await Promise.resolve(ensureGuestSession()).catch(() => {});
        const [overviewRes, historyRes, shareLinksRes, chaptersRes] = await Promise.all([
          Promise.resolve(
            apiClient.get<ServerOverviewPayload>(
              `/student/overview?subjectId=${encodeURIComponent(subjectId)}`
            )
          ).catch(() => null),
          Promise.resolve(
            apiClient.get<ExamHistoryResponseDTO>(
              `/exam/history?subjectId=${encodeURIComponent(subjectId)}`
            )
          ).catch(() => null),
          Promise.resolve(
            apiClient.get<GuardianShareLinkDTO[]>('/student/share-links')
          ).catch(() => []),
          Promise.resolve(
            apiClient.get<ChapterItem[]>(`/curriculum/subjects/${encodeURIComponent(subjectId)}/chapters`)
          ).catch(() => []),
        ]);
        if (overviewRes) {
          hydrateFromServerOverview(overviewRes);
          if (typeof overviewRes.curriculumTotals?.totalTopics === 'number') {
            setServerTotalTopics(overviewRes.curriculumTotals.totalTopics);
          }
        }
        if (historyRes && Array.isArray(historyRes.items)) {
          setServerHistory(historyRes);
        }
        if (Array.isArray(shareLinksRes)) {
          setShareLinks(shareLinksRes);
        }
        if (Array.isArray(chaptersRes)) {
          setChapters(chaptersRes);
        }
      } catch {
        // Offline / local fallback
      }
    }
    loadServerProgress();
  }, [subjectId, hydrateFromServerOverview]);

  const handleCreateShareLink = async () => {
    setCreatingShareLink(true);
    try {
      await Promise.resolve(ensureGuestSession()).catch(() => {});
      const created = await apiClient.post<GuardianShareLinkDTO>('/student/share-links', {
        audience: shareAudience,
        recipientLabel: shareRecipientLabel.trim() || undefined,
      });
      if (created && created.shareCode) {
        setShareLinks((prev) => [created, ...prev]);
        setShareRecipientLabel('');
      }
    } catch {
      // Ignore network errors cleanly
    } finally {
      setCreatingShareLink(false);
    }
  };

  const handleRevokeShareLink = async (id: string) => {
    try {
      await apiClient.delete(`/student/share-links/${id}`);
      setShareLinks((prev) =>
        prev.map((link) => (link.id === id ? { ...link, isActive: false } : link)),
      );
    } catch {
      // Ignore errors cleanly
    }
  };

  const totalTopics = useMemo(() => {
    const fromChapters = chapters.reduce((sum, ch) => sum + (ch.topics?.length || 0), 0);
    return fromChapters > 0 ? fromChapters : serverTotalTopics ?? 0;
  }, [chapters, serverTotalTopics]);
  const completedCount = useMemo(() => countCompletedTopics(chapters, completedTopics), [chapters, completedTopics]);
  const coveragePct =
    totalTopics > 0 ? Math.min(100, Math.round((completedCount / totalTopics) * 100)) : 0;

  const { totalAttempted, totalCorrect, averageAccuracyPct } = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const stats of Object.values(topicMastery)) {
      attempted += stats.attempted || 0;
      correct += stats.correct || 0;
    }
    const pct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { totalAttempted: attempted, totalCorrect: correct, averageAccuracyPct: pct };
  }, [topicMastery]);

  const mergedExamItems = useMemo<ExamHistoryItemDTO[]>(() => {
    if (serverHistory?.items && serverHistory.items.length > 0) {
      return serverHistory.items;
    }
    return examHistory.map((ex) => ({
      sessionId: ex.examSessionId,
      testType: ex.chapterId?.startsWith('subject_') ? 'SUBJECT_TEST' : 'CHAPTER_TEST',
      subjectId,
      subjectNameBangla: subjectName,
      chapterId: ex.chapterId,
      chapterTitleBangla: ex.chapterTitle,
      totalQuestions: ex.totalQuestions,
      correctCount: Math.round((ex.accuracyPercent / 100) * ex.totalQuestions),
      wrongCount: 0,
      skippedCount: 0,
      score: ex.score,
      accuracyPercent: ex.accuracyPercent,
      completedAt: ex.submittedAt,
    }));
  }, [serverHistory, examHistory, subjectId, subjectName]);

  const filteredExamItems = useMemo(() => {
    if (examFilter === 'ALL') return mergedExamItems;
    return mergedExamItems.filter((item) => item.testType === examFilter);
  }, [mergedExamItems, examFilter]);

  const examSummary = useMemo(() => {
    if (serverHistory?.summary && serverHistory.items.length > 0 && examFilter === 'ALL') {
      return serverHistory.summary;
    }
    const totalTests = filteredExamItems.length;
    const averageAccuracy =
      totalTests > 0
        ? Math.round(
            filteredExamItems.reduce((sum, item) => sum + item.accuracyPercent, 0) / totalTests
          )
        : 0;
    const bestScorePercent =
      totalTests > 0 ? Math.max(...filteredExamItems.map((item) => item.accuracyPercent)) : 0;
    const subjectTestsCount = filteredExamItems.filter(
      (item) => item.testType === 'SUBJECT_TEST'
    ).length;
    return { totalTests, averageAccuracy, bestScorePercent, subjectTestsCount };
  }, [serverHistory, filteredExamItems, examFilter]);

  const trendPoints = useMemo(() => {
    if (serverHistory?.trend && serverHistory.trend.length > 0 && examFilter === 'ALL') {
      return serverHistory.trend;
    }
    return [...filteredExamItems]
      .slice(0, 12)
      .reverse()
      .map((item) => ({
        sessionId: item.sessionId,
        label: item.chapterTitleBangla || item.subjectNameBangla || subjectName,
        date: (item.completedAt || '').slice(0, 10),
        accuracyPercent: item.accuracyPercent,
        testType: item.testType,
      }));
  }, [serverHistory, filteredExamItems, examFilter, subjectName]);

  const latestExam = mergedExamItems[0] || examHistory[0] || null;
  const totalSessionsCount = mergedExamItems.length + Object.keys(topicMastery).length;

  // Chapter Mastery Matrix
  const chapterMatrix = useMemo(() => {
    return chapters.map((ch) => {
      const chTopicIds = (ch.topics || []).map((t) => t.id);
      const completedInCh = chTopicIds.filter((id) => completedTopics.includes(id)).length;
      let chAttempted = 0;
      let chCorrect = 0;
      for (const id of chTopicIds) {
        const st = topicMastery[id];
        if (st) {
          chAttempted += st.attempted;
          chCorrect += st.correct;
        }
      }
      const accuracy = chAttempted > 0 ? Math.round((chCorrect / chAttempted) * 100) : 0;
      const completionPct =
        chTopicIds.length > 0 ? Math.round((completedInCh / chTopicIds.length) * 100) : 0;

      return {
        id: ch.id,
        orderIndex: ch.orderIndex,
        titleBangla: ch.titleBangla,
        totalTopics: chTopicIds.length,
        completedInCh,
        completionPct,
        chAttempted,
        accuracy,
      };
    });
  }, [chapters, completedTopics, topicMastery]);

  // Dynamic Weak Topics Report
  const weakTopics = useMemo(() => {
    const list: Array<{
      id: string;
      chapterId: string;
      chapterName: string;
      topicTitle: string;
      accuracy: number;
      mistakeCount: number;
      lessonHref: string;
      practiceHref: string;
    }> = [];

    for (const [tId, stats] of Object.entries(topicMastery)) {
      if (stats.attempted === 0) continue;
      const acc = Math.round((stats.correct / stats.attempted) * 100);
      const topicMistakes = savedMistakes.filter((m) => m.topicId === tId && !m.resolved);
      const mistakesForTopic = topicMistakes.length;
      if (acc < 60 || mistakesForTopic > 0) {
        const h = findTopicHierarchy(tId, chapters);
        const firstMistake = topicMistakes[0];
        const resolvedChapterId = h.chapterId || firstMistake?.chapterId || '';
        list.push({
          id: tId,
          chapterId: resolvedChapterId,
          chapterName: h.chapterTitle || firstMistake?.chapterTitle || '',
          topicTitle: h.topicTitle || firstMistake?.topicTitle || tId,
          accuracy: acc,
          mistakeCount: Math.max(mistakesForTopic, stats.attempted - stats.correct),
          lessonHref: `/lesson/${tId}`,
          practiceHref: resolvedChapterId
            ? `/practice/${resolvedChapterId}?topicId=${encodeURIComponent(tId)}`
            : `/lesson/${tId}`,
        });
      }
    }

    return list.sort((a, b) => a.accuracy - b.accuracy).slice(0, 6);
  }, [topicMastery, savedMistakes, chapters]);

  const displayedMistakes = useMemo(() => {
    return savedMistakes.filter((m) =>
      mistakeTab === 'UNRESOLVED' ? !m.resolved : m.resolved
    );
  }, [savedMistakes, mistakeTab]);

  const handleResolveMistake = async (questionId: string) => {
    resolveMistake(questionId);
    try {
      await apiClient.post(`/student/mistakes/${encodeURIComponent(questionId)}/resolve`, {});
    } catch {
      // Local store already updated
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
          {tr('ব্যক্তিগত অ্যানালিটিক্স', 'Personal Analytics')}
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">
          {tr('অগ্রগতি ও দুর্বলতা রিপোর্ট', 'Progress & Weakness Report')}
        </h1>
        <p className="text-sm text-slate-600">
          {subjectName}{' '}
          {tr(
            'বিষয়ে তোমার বর্তমান দক্ষতা, বারবার ভুল হওয়া টপিক এবং সিলেবাস কভারেজ।',
            'curriculum mastery, frequent mistake topics, and syllabus coverage.'
          )}
        </p>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            {tr('সিলেবাস কভারেজ', 'Syllabus Coverage')}
          </div>
          <div className="text-2xl font-black text-slate-900">
            {language === 'bn' ? `${toBanglaDigits(coveragePct)}%` : `${coveragePct}%`}
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
          <div className="text-xs text-slate-500 pt-1">
            {language === 'bn'
              ? `${toBanglaDigits(totalTopics)}টির মধ্যে ${toBanglaDigits(completedCount)}টি টপিক সম্পন্ন`
              : `${completedCount} of ${totalTopics} topics completed`}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            {tr('গড় নির্ভুলতা (Accuracy)', 'Average Accuracy')}
          </div>
          <div className="text-2xl font-black text-emerald-600">
            {language === 'bn'
              ? `${toBanglaDigits(averageAccuracyPct)}%`
              : `${averageAccuracyPct}%`}
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all"
              style={{ width: `${averageAccuracyPct}%` }}
            />
          </div>
          <div className="text-xs text-slate-500 pt-1">
            {language === 'bn'
              ? `মোট ${toBanglaDigits(totalAttempted)}টি প্রশ্নের মধ্যে ${toBanglaDigits(totalCorrect)}টি সঠিক`
              : `${totalCorrect} of ${totalAttempted} questions correct`}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            {tr('অনুশীলন ও মডেল টেস্ট', 'Practice & Model Tests')}
          </div>
          <div className="text-2xl font-black text-amber-600">
            {language === 'bn'
              ? `${toBanglaDigits(totalSessionsCount)}টি সেশন`
              : `${totalSessionsCount} sessions`}
          </div>
          <div className="text-xs text-slate-600 pt-3">
            {latestExam ? (
              <>
                {tr('সর্বশেষ মডেল টেস্ট স্কোর: ', 'Latest Model Test Score: ')}
                <span className="font-bold text-slate-900">
                  {language === 'bn'
                    ? `${toBanglaDigits(latestExam.score)}/${toBanglaDigits(latestExam.totalQuestions)}`
                    : `${latestExam.score}/${latestExam.totalQuestions}`}
                </span>
              </>
            ) : (
              <span>{tr('এখনো কোনো মডেল টেস্ট দেওয়া হয়নি', 'No model test taken yet')}</span>
            )}
          </div>
        </div>
      </div>

      {/* Chapter Mastery Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Layers className="w-5 h-5 text-indigo-600" />
            <span>{tr('অধ্যায়ভিত্তিক দক্ষতা ম্যাট্রিক্স', 'Chapter Mastery Matrix')}</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {language === 'bn'
              ? `${toBanglaDigits(chapterMatrix.length)}টি অধ্যায়`
              : `${chapterMatrix.length} Chapters`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {chapterMatrix.map((ch) => (
            <div
              key={ch.id}
              className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 block truncate">
                    {ch.titleBangla}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {language === 'bn'
                      ? `${toBanglaDigits(ch.completedInCh)}/${toBanglaDigits(ch.totalTopics)} টপিক সম্পন্ন • নির্ভুলতা: ${toBanglaDigits(ch.accuracy)}%`
                      : `${ch.completedInCh}/${ch.totalTopics} topics • Accuracy: ${ch.accuracy}%`}
                  </span>
                </div>
                <Link
                  href={`/practice/${ch.id}`}
                  className="text-[11px] font-bold text-indigo-600 hover:underline shrink-0"
                >
                  {tr('অনুশীলন →', 'Practice →')}
                </Link>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all"
                  style={{ width: `${ch.completionPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weak Topics Section */}
      <div className="bg-white rounded-2xl border border-rose-100 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-2 text-rose-600 font-bold text-lg border-b border-rose-50 pb-3">
          <TrendingDown className="w-5 h-5 text-rose-500" />
          <span>
            {tr(
              'দুর্বল টপিক রিপোর্ট (অতিরিক্ত অনুশীলন প্রয়োজন)',
              'Weak Topics Report (Extra Practice Needed)'
            )}
          </span>
        </div>

        {weakTopics.length === 0 ? (
          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-3">
            <span>
              {tr(
                'বর্তমানে কোনো দুর্বল টপিক শনাক্ত হয়নি! নিয়মিত অনুশীলন চালিয়ে যাও।',
                'No weak topics detected yet! Keep practicing regularly.'
              )}
            </span>
            <Link
              href={`/curriculum/${subjectId}`}
              className="font-bold text-indigo-700 hover:underline shrink-0"
            >
              {tr('কারিকুলাম দেখো →', 'View Curriculum →')}
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {weakTopics.map((topic) => (
              <div
                key={topic.id}
                className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-rose-800 bg-rose-100 px-2.5 py-0.5 rounded-full">
                    {topic.chapterName}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm mt-1">{topic.topicTitle}</h3>
                  <div className="text-xs text-slate-600 flex items-center gap-3">
                    <span>
                      {tr('নির্ভুলতা: ', 'Accuracy: ')}
                      <strong className="text-rose-600">
                        {language === 'bn' ? toBanglaDigits(topic.accuracy) : topic.accuracy}%
                      </strong>
                    </span>
                    <span>•</span>
                    <span>
                      {tr('ভুল হয়েছে: ', 'Mistakes: ')}
                      <strong>
                        {language === 'bn'
                          ? toBanglaDigits(topic.mistakeCount)
                          : topic.mistakeCount}{' '}
                        {tr('টি প্রশ্ন', ' questions')}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={topic.lessonHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors shadow-sm"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{tr('লেসন পড়ো', 'Read Lesson')}</span>
                  </Link>
                  <Link
                    href={topic.practiceHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{tr('অনুশীলন করো', 'Practice Now')}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Exam History, Filter Pills & Score Trend Chart */}
      {(mergedExamItems.length > 0 || serverHistory !== null) && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>{tr('মডেল টেস্ট হিস্ট্রি ও পারফরম্যান্স ট্রেন্ড', 'Model Test History & Score Trend')}</span>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl self-start">
              {(
                [
                  { key: 'ALL', bn: 'সব', en: 'All' },
                  { key: 'CHAPTER_TEST', bn: 'অধ্যায় টেস্ট', en: 'Chapter' },
                  { key: 'SUBJECT_TEST', bn: 'বিষয়ভিত্তিক মডেল টেস্ট', en: 'Subject Test' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setExamFilter(tab.key)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    examFilter === tab.key
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr(tab.bn, tab.en)}
                </button>
              ))}
            </div>
          </div>

          {/* Summary KPI Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-semibold text-slate-500">{tr('মোট পরীক্ষা', 'Total Tests')}</div>
              <div className="text-xl font-black text-slate-900 mt-0.5">
                {language === 'bn' ? toBanglaDigits(examSummary.totalTests) : examSummary.totalTests}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <div className="text-[11px] font-semibold text-indigo-700">{tr('গড় নির্ভুলতা', 'Avg Accuracy')}</div>
              <div className="text-xl font-black text-indigo-900 mt-0.5">
                {language === 'bn'
                  ? `${toBanglaDigits(examSummary.averageAccuracy)}%`
                  : `${examSummary.averageAccuracy}%`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-[11px] font-semibold text-emerald-700">{tr('সর্বোচ্চ স্কোর', 'Best Score')}</div>
              <div className="text-xl font-black text-emerald-900 mt-0.5">
                {language === 'bn'
                  ? `${toBanglaDigits(examSummary.bestScorePercent)}%`
                  : `${examSummary.bestScorePercent}%`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-[11px] font-semibold text-amber-800">{tr('পূর্ণ বিষয় টেস্ট', 'Subject Tests')}</div>
              <div className="text-xl font-black text-amber-900 mt-0.5">
                {language === 'bn'
                  ? toBanglaDigits(examSummary.subjectTestsCount)
                  : examSummary.subjectTestsCount}
              </div>
            </div>
          </div>

          {/* Score Trend Inline SVG Chart */}
          {trendPoints.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{tr('স্কোর ট্রেন্ড (%)', 'Score Trend (%)')}</span>
                <Link
                  href={`/exam/subject/${subjectId}`}
                  className="text-indigo-600 hover:underline"
                >
                  {tr('পূর্ণ বিষয় টেস্ট দাও →', 'Take Subject Test →')}
                </Link>
              </div>
              <svg
                data-testid="score-trend-chart"
                viewBox="0 0 360 110"
                className="w-full h-28 overflow-visible"
                role="img"
                aria-label={tr('পরীক্ষার স্কোর ট্রেন্ড গ্রাফ', 'Exam Score Trend Chart')}
              >
                <line x1="20" y1="90" x2="340" y2="90" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="20" y1="50" x2="340" y2="50" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="20" y1="15" x2="340" y2="15" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                {(() => {
                  const pts = trendPoints.map((p, idx) => {
                    const x =
                      trendPoints.length === 1
                        ? 180
                        : 25 + (idx / Math.max(1, trendPoints.length - 1)) * 310;
                    const y = 90 - (Math.max(0, Math.min(100, p.accuracyPercent)) / 100) * 75;
                    return { x, y, ...p };
                  });
                  const polyPoints = pts.map((p) => `${p.x},${p.y}`).join(' ');
                  return (
                    <>
                      {pts.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#4f46e5"
                          strokeWidth="2.5"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          points={polyPoints}
                        />
                      )}
                      {pts.map((p) => (
                        <g key={p.sessionId}>
                          <circle cx={p.x} cy={p.y} r="4" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
                          <text
                            x={p.x}
                            y={Math.max(10, p.y - 8)}
                            textAnchor="middle"
                            fontSize="9"
                            fill="#334155"
                            fontWeight="700"
                          >
                            {p.accuracyPercent}%
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
            </div>
          )}

          {filteredExamItems.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">
              {tr('এই ক্যাটাগরিতে এখনো কোনো পরীক্ষা দেওয়া হয়নি।', 'No exams recorded in this category yet.')}
            </p>
          ) : (
            <div className="space-y-2.5">
              {filteredExamItems.map((ex) => {
                const isSubject = ex.testType === 'SUBJECT_TEST';
                const title =
                  ex.chapterTitleBangla ||
                  (isSubject
                    ? `${ex.subjectNameBangla || subjectName} — ${tr('পূর্ণ বিষয় মডেল টেস্ট', 'Full Subject Model Test')}`
                    : subjectName);
                const retakeHref = isSubject
                  ? `/exam/subject/${ex.subjectId}`
                  : `/exam/${ex.chapterId || 'chap_ssc_physics_ch2'}`;
                return (
                  <div
                    key={ex.sessionId}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 block">{title}</span>
                      <span className="text-slate-500">
                        {language === 'bn'
                          ? `স্কোর: ${toBanglaDigits(ex.score)}/${toBanglaDigits(ex.totalQuestions)} (${toBanglaDigits(ex.accuracyPercent)}%)`
                          : `Score: ${ex.score}/${ex.totalQuestions} (${ex.accuracyPercent}%)`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {ex.sessionId && !ex.sessionId.startsWith('local_sess_') && (
                        <Link
                          href={`/exam/result/${ex.sessionId}`}
                          className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 font-bold text-indigo-700 hover:bg-indigo-100"
                        >
                          {tr('ফলাফল দেখো', 'View Result')}
                        </Link>
                      )}
                      <Link
                        href={retakeHref}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-bold text-indigo-600 hover:bg-indigo-50"
                      >
                        {tr('আবার দাও', 'Retake')}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Mistake Notebook (ভুল নোটবুক) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <AlertOctagon className="w-5 h-5 text-amber-500" />
            <span>{tr('ভুল প্রশ্নের নোটবুক (Mistake Notebook)', 'Mistake Notebook')}</span>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl self-start">
            <button
              type="button"
              onClick={() => setMistakeTab('UNRESOLVED')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                mistakeTab === 'UNRESOLVED'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tr('অমীমাংসিত ভুল', 'Unresolved')}
            </button>
            <button
              type="button"
              onClick={() => setMistakeTab('RESOLVED')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                mistakeTab === 'RESOLVED'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tr('সংশোধিত', 'Resolved')}
            </button>
          </div>
        </div>

        {displayedMistakes.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">
            {mistakeTab === 'UNRESOLVED'
              ? tr('কোনো অমীমাংসিত ভুল প্রশ্ন নেই!', 'No unresolved mistakes!')
              : tr('এখনো কোনো ভুল প্রশ্ন সংশোধিত তালিকায় নেই।', 'No resolved mistakes yet.')}
          </p>
        ) : (
          <div className="space-y-4">
            {displayedMistakes.map((m) => (
              <div
                key={m.questionId}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {m.topicTitle}
                  </span>
                  {!m.resolved && (
                    <button
                      type="button"
                      onClick={() => handleResolveMistake(m.questionId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{tr('✓ বুঝতে পেরেছি', '✓ Mark Understood')}</span>
                    </button>
                  )}
                </div>

                <div className="text-sm font-semibold text-slate-900">
                  <LatexRenderer content={m.stemBangla} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900">
                    <span className="font-bold">{tr('তোমার দেওয়া ভুল উত্তর: ', 'Your Answer: ')}</span>
                    <LatexRenderer content={m.selectedKey} />
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold">
                    <span className="font-bold">{tr('সঠিক উত্তর: ', 'Correct Answer: ')}</span>
                    <LatexRenderer content={m.correctKey} />
                  </div>
                </div>

                {m.explanationBangla && (
                  <div className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700">
                      {tr('ব্যাখ্যা: ', 'Explanation: ')}
                    </span>
                    <LatexRenderer content={m.explanationBangla} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Parent & Teacher Read-Only Share Views */}
      <div className="bg-white rounded-2xl border border-indigo-200/80 shadow-sm p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Share2 className="w-5 h-5 text-indigo-600" />
            <span>{tr('অভিভাবক / শিক্ষক অগ্রগতি শেয়ার', 'Parent / Teacher Progress Sharing')}</span>
          </div>
          <span className="text-xs text-slate-500">
            {tr('রিড-অনলি রিপোর্ট লিংক (যেকোনো সময় বাতিলযোগ্য)', 'Read-only report link (revocable anytime)')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
          <select
            aria-label="শেয়ার দর্শক"
            value={shareAudience}
            onChange={(e) => setShareAudience(e.target.value === 'TEACHER' ? 'TEACHER' : 'PARENT')}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
          >
            <option value="PARENT">{tr('অভিভাবক ভিউ', 'Parent View')}</option>
            <option value="TEACHER">{tr('শিক্ষক ভিউ', 'Teacher View')}</option>
          </select>

          <input
            type="text"
            value={shareRecipientLabel}
            onChange={(e) => setShareRecipientLabel(e.target.value)}
            placeholder={tr('যেমন: আম্মু বা রসায়ন স্যার', 'e.g. Mom or Physics Teacher')}
            className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="button"
            disabled={creatingShareLink}
            onClick={handleCreateShareLink}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{tr('শেয়ার লিংক তৈরি করো', 'Create Share Link')}</span>
          </button>
        </div>

        {shareLinks.length > 0 && (
          <div className="space-y-2 pt-1">
            {shareLinks.map((link) => (
              <div
                key={link.id}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                  link.isActive
                    ? 'border-slate-200 bg-slate-50'
                    : 'border-slate-200 bg-slate-100/60 opacity-60'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700">
                    {link.audience === 'TEACHER' ? 'শিক্ষক' : 'অভিভাবক'}
                  </span>
                  {link.recipientLabel && (
                    <span className="font-semibold text-slate-800">{link.recipientLabel}</span>
                  )}
                  <Link
                    href={link.sharePath}
                    className="font-mono text-indigo-600 hover:underline"
                  >
                    {link.sharePath}
                  </Link>
                </div>

                {link.isActive ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const fullUrl =
                          typeof window !== 'undefined'
                            ? `${window.location.origin}${link.sharePath}`
                            : link.sharePath;
                        navigator.clipboard?.writeText?.(fullUrl).catch(() => {});
                        setCopiedShareId(link.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedShareId === link.id ? 'কপি হয়েছে' : 'কপি'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRevokeShareLink(link.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-3 h-3" />
                      বাতিল
                    </button>
                  </div>
                ) : (
                  <span className="text-slate-400 font-semibold">বাতিলকৃত</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
