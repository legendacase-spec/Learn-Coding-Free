import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { Lesson, RunResult } from '../types';
import { LESSONS, getTrackById } from '../data/curriculum';
import { CodeEditor } from './CodeEditor';
import {
  buildPreviewDocument,
  runHtmlChecks,
  runJavaScriptCode,
} from '../utils/runner';

interface LessonWorkspaceProps {
  lesson: Lesson;
  draftCode: string;
  isCompleted: boolean;
  quickCheckCompleted: boolean;
  onChangeDraft: (lessonId: string, code: string) => void;
  onCompleteLesson: (lesson: Lesson) => void;
  onCompleteQuickCheck: (lessonId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onBackToCurriculum: () => void;
}

export function LessonWorkspace({
  lesson,
  draftCode,
  isCompleted,
  quickCheckCompleted,
  onChangeDraft,
  onCompleteLesson,
  onCompleteQuickCheck,
  onOpenLesson,
  onBackToCurriculum,
}: LessonWorkspaceProps) {
  const track = getTrackById(lesson.trackId);
  const currentIndex = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : undefined;
  const nextLesson =
    currentIndex >= 0 && currentIndex < LESSONS.length - 1
      ? LESSONS[currentIndex + 1]
      : undefined;

  const [leftTab, setLeftTab] = useState<'learn' | 'check'>('learn');
  const [rightTab, setRightTab] = useState<'tests' | 'output'>(
    lesson.mode === 'html' ? 'output' : 'tests'
  );
  const [hintsOpen, setHintsOpen] = useState(false);
  const [showSolutionConfirm, setShowSolutionConfirm] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [selectedQuickOption, setSelectedQuickOption] = useState<number | null>(null);

  // Reset local run state when switching lessons
  useEffect(() => {
    setLeftTab('learn');
    setRightTab(lesson.mode === 'html' ? 'output' : 'tests');
    setHintsOpen(false);
    setShowSolutionConfirm(false);
    setRunResult(null);
    setSelectedQuickOption(null);
  }, [lesson.id, lesson.mode]);

  const previewDoc = useMemo(() => {
    if (lesson.mode !== 'html') return '';
    return buildPreviewDocument(draftCode);
  }, [draftCode, lesson.mode]);

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const result =
        lesson.mode === 'html'
          ? await runHtmlChecks(draftCode, lesson.tests)
          : await runJavaScriptCode(draftCode, lesson.tests);
      setRunResult(result);
      setRightTab('tests');
      if (result.allPassed) {
        onCompleteLesson(lesson);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    onChangeDraft(lesson.id, lesson.starterCode);
    setRunResult(null);
    setShowSolutionConfirm(false);
  };

  const handleApplySolution = () => {
    onChangeDraft(lesson.id, lesson.solutionCode);
    setShowSolutionConfirm(false);
  };

  const handleQuickAnswer = (idx: number) => {
    setSelectedQuickOption(idx);
    if (idx === lesson.quickCheck.correctIndex) {
      onCompleteQuickCheck(lesson.id);
    }
  };

  const passedCount = runResult ? runResult.tests.filter((t) => t.passed).length : 0;

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] dark:bg-[#17191E] overflow-hidden">
      {/* Sub-Header Navigation Toolbar */}
      <div className="h-12 shrink-0 px-4 flex items-center justify-between gap-4 border-b border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToCurriculum}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Curriculum</span>
          </button>
          <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#4B5563]">
            /
          </span>
          <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate hidden md:inline">
            {track.shortTitle}
          </span>
          <span
            aria-hidden="true"
            className="text-[#CBD5E1] dark:text-[#4B5563] hidden md:inline"
          >
            /
          </span>
          <h1 className="text-[13px] font-semibold text-[#111827] dark:text-[#F9FAFB] truncate">
            {lesson.title}
          </h1>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F7B0F] dark:text-[#6CCB5F] shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Completed</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onOpenLesson(prevLesson.id)}
            aria-label="Previous lesson"
            className="h-8 px-2.5 inline-flex items-center gap-1 rounded-md text-xs font-medium text-[#374151] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/8 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onOpenLesson(nextLesson.id)}
            aria-label="Next lesson"
            className="h-8 px-2.5 inline-flex items-center gap-1 rounded-md text-xs font-medium text-[#374151] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/8 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Two-Zone Interactive Split */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Zone: Instructions / Concepts / Quick Check */}
        <section className="w-full lg:w-[40%] h-[42%] lg:h-full flex flex-col border-b lg:border-b-0 lg:border-r border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] overflow-hidden">
          <div className="px-5 pt-3 border-b border-[#EEF1F5] dark:border-[#2E3440] flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setLeftTab('learn')}
              className={`pb-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                leftTab === 'learn'
                  ? 'border-[#0067C0] dark:border-[#4CC2FF] text-[#0067C0] dark:text-[#6CB6FF]'
                  : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              Lesson Guide
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('check')}
              className={`pb-2.5 text-[13px] font-medium border-b-2 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                leftTab === 'check'
                  ? 'border-[#0067C0] dark:border-[#4CC2FF] text-[#0067C0] dark:text-[#6CB6FF]'
                  : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <span>Quick Check</span>
              {quickCheckCompleted && (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0F7B0F] dark:text-[#6CCB5F]" />
              )}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {leftTab === 'learn' ? (
              <>
                <div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                    {lesson.difficulty} · {lesson.durationMinutes} min · {lesson.xp} XP
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
                    {lesson.summary}
                  </p>
                </div>

                {/* Concepts */}
                <div className="space-y-5">
                  {lesson.concepts.map((concept) => (
                    <div key={concept.heading} className="space-y-2">
                      <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                        {concept.heading}
                      </h2>
                      <p className="text-[13.5px] leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                        {concept.body}
                      </p>
                      {concept.example && (
                        <pre className="p-3.5 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#171A21] font-mono text-[12.5px] leading-relaxed text-[#1F2937] dark:text-[#E5E7EB] overflow-x-auto">
                          <code>{concept.example}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </div>

                {/* Exercise Steps */}
                <div className="pt-4 border-t border-[#EEF1F5] dark:border-[#2E3440] space-y-3">
                  <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                    Your Task
                  </h2>
                  <ol className="space-y-2 list-decimal list-inside text-[13.5px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
                    {lesson.instructions.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Hints & Solution */}
                <div className="pt-4 border-t border-[#EEF1F5] dark:border-[#2E3440] space-y-3">
                  <button
                    type="button"
                    onClick={() => setHintsOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27] text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB] hover:border-[#9CA3AF] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-[#9D5D00] dark:text-[#FCE100]" />
                      Need a hint? ({lesson.hints.length})
                    </span>
                    {hintsOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  {hintsOpen && (
                    <ul className="space-y-2 px-3.5 py-3 rounded-lg bg-[#FFFBEB] dark:bg-[#2A2618] border border-[#F3E5AB] dark:border-[#4A4123] text-[13px] text-[#5C4404] dark:text-[#FDE68A]">
                      {lesson.hints.map((hint, idx) => (
                        <li key={idx}>
                          {idx + 1}. {hint}
                        </li>
                      ))}
                    </ul>
                  )}

                  {!showSolutionConfirm ? (
                    <button
                      type="button"
                      onClick={() => setShowSolutionConfirm(true)}
                      className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white underline underline-offset-4 transition-colors"
                    >
                      Load reference solution
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3 p-3 rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27] text-xs">
                      <span className="text-[#374151] dark:text-[#D1D5DB]">
                        Replace your code with the solution?
                      </span>
                      <button
                        type="button"
                        onClick={handleApplySolution}
                        className="font-semibold text-[#0067C0] dark:text-[#6CB6FF] hover:underline"
                      >
                        Yes, replace
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSolutionConfirm(false)}
                        className="text-[#6B7280] dark:text-[#9CA3AF] hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Inline Quick Check Quiz */
              <div className="space-y-5">
                <div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                    Concept Check · +15 XP on first correct answer
                  </p>
                  <h2 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB] leading-snug">
                    {lesson.quickCheck.question}
                  </h2>
                </div>

                {lesson.quickCheck.code && (
                  <pre className="p-3.5 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#171A21] font-mono text-[12.5px] leading-relaxed text-[#1F2937] dark:text-[#E5E7EB] overflow-x-auto">
                    <code>{lesson.quickCheck.code}</code>
                  </pre>
                )}

                <div className="space-y-2.5">
                  {lesson.quickCheck.options.map((opt, idx) => {
                    const isSelected = selectedQuickOption === idx;
                    const isCorrect = idx === lesson.quickCheck.correctIndex;
                    const showResult = selectedQuickOption !== null;

                    let style =
                      'border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27] hover:border-[#0067C0]/60 dark:hover:border-[#4CC2FF]/60 text-[#1F2937] dark:text-[#E5E7EB]';

                    if (showResult && isCorrect) {
                      style =
                        'border-[#0F7B0F] dark:border-[#6CCB5F] bg-[#F0FDF4] dark:bg-[#132617] text-[#14532D] dark:text-[#BBF7D0]';
                    } else if (showResult && isSelected && !isCorrect) {
                      style =
                        'border-[#C42B1C] dark:border-[#FF99A4] bg-[#FEF2F2] dark:bg-[#2B171A] text-[#7F1D1D] dark:text-[#FECACA]';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuickAnswer(idx)}
                        className={`w-full px-4 py-3 rounded-lg border text-left text-[13.5px] transition-colors flex items-center justify-between gap-3 ${style}`}
                      >
                        <span>{opt}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#C42B1C] dark:text-[#FF99A4]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedQuickOption !== null && (
                  <div className="p-4 rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27] text-[13px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
                    <p className="font-semibold text-[#111827] dark:text-[#F9FAFB] mb-1">
                      {selectedQuickOption === lesson.quickCheck.correctIndex
                        ? 'Correct'
                        : 'Not quite — review the explanation'}
                    </p>
                    <p>{lesson.quickCheck.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Zone: Code Editor + Output / Checks / Live Preview */}
        <section className="flex-1 min-w-0 h-[58%] lg:h-full flex flex-col overflow-hidden bg-white dark:bg-[#171A21]">
          {/* Editor Action Bar */}
          <div className="h-11 shrink-0 px-4 flex items-center justify-between gap-3 border-b border-[#E5E9F0] dark:border-[#262B36] bg-[#F8FAFC] dark:bg-[#1B1F27]">
            <span className="text-xs font-mono font-medium text-[#4B5563] dark:text-[#9CA3AF]">
              {lesson.mode === 'html' ? 'index.html' : 'main.js'}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/5 dark:hover:bg-white/8 hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="h-8 px-3.5 inline-flex items-center gap-1.5 rounded-md bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-xs font-semibold transition-colors disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0067C0]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isRunning ? 'Running...' : 'Run & Check'}</span>
              </button>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <CodeEditor
              value={draftCode}
              onChange={(val) => onChangeDraft(lesson.id, val)}
              mode={lesson.mode}
              onRunShortcut={handleRun}
              minHeight={180}
              ariaLabel={`Code editor for ${lesson.title}`}
            />
          </div>

          {/* Bottom Output / Tests / Live Preview Panel */}
          <div className="h-[44%] min-h-[190px] shrink-0 flex flex-col border-t border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27]">
            <div className="px-4 h-10 shrink-0 flex items-center justify-between gap-4 border-b border-[#E5E9F0] dark:border-[#262B36]">
              <div className="flex items-center gap-4 h-full">
                <button
                  type="button"
                  onClick={() => setRightTab('tests')}
                  className={`h-full text-xs font-medium border-b-2 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                    rightTab === 'tests'
                      ? 'border-[#0067C0] dark:border-[#4CC2FF] text-[#0067C0] dark:text-[#6CB6FF]'
                      : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    Checks
                    {runResult ? ` (${passedCount}/${runResult.tests.length})` : ''}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab('output')}
                  className={`h-full text-xs font-medium border-b-2 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                    rightTab === 'output'
                      ? 'border-[#0067C0] dark:border-[#4CC2FF] text-[#0067C0] dark:text-[#6CB6FF]'
                      : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
                  }`}
                >
                  {lesson.mode === 'html' ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Live Preview</span>
                    </>
                  ) : (
                    <>
                      <Terminal className="h-3.5 w-3.5" />
                      <span>Console</span>
                    </>
                  )}
                </button>
              </div>

              {runResult && (
                <span className="text-[11px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                  {runResult.durationMs} ms
                </span>
              )}
            </div>

            <div className="flex-1 min-h-0 overflow-auto">
              {rightTab === 'tests' ? (
                <div className="p-4 space-y-3">
                  {!runResult ? (
                    <p className="text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
                      Click <strong className="text-[#111827] dark:text-[#E5E7EB]">Run & Check</strong> (or press Ctrl+Enter) to test your code against {lesson.tests.length} requirements.
                    </p>
                  ) : (
                    <>
                      {runResult.allPassed && (
                        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg border border-[#0F7B0F]/40 dark:border-[#6CCB5F]/40 bg-[#F0FDF4] dark:bg-[#132617]">
                          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#14532D] dark:text-[#BBF7D0]">
                            <CheckCircle2 className="h-4 w-4 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                            <span>All checks passed — lesson completed (+{lesson.xp} XP)</span>
                          </div>
                          {nextLesson && (
                            <button
                              type="button"
                              onClick={() => onOpenLesson(nextLesson.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F7B0F] text-white text-xs font-semibold hover:bg-[#0B620B] transition-colors whitespace-nowrap"
                            >
                              <span>Next Lesson</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}

                      {runResult.error && (
                        <div className="p-3 rounded-lg border border-[#C42B1C]/40 dark:border-[#FF99A4]/40 bg-[#FEF2F2] dark:bg-[#2B171A] font-mono text-xs text-[#991B1B] dark:text-[#FECACA]">
                          {runResult.error}
                        </div>
                      )}

                      <div className="divide-y divide-[#E5E9F0] dark:divide-[#2E3440] rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
                        {runResult.tests.map((test) => (
                          <div
                            key={test.id}
                            className="px-3.5 py-2.5 flex items-start justify-between gap-3"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              {test.passed ? (
                                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                              ) : (
                                <XCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#C42B1C] dark:text-[#FF99A4]" />
                              )}
                              <div className="min-w-0">
                                <p className="text-[13px] font-medium text-[#111827] dark:text-[#F3F4F6]">
                                  {test.label}
                                </p>
                                {!test.passed && test.message && (
                                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                                    {test.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <span
                              className={`text-xs font-medium shrink-0 ${
                                test.passed
                                  ? 'text-[#0F7B0F] dark:text-[#6CCB5F]'
                                  : 'text-[#C42B1C] dark:text-[#FF99A4]'
                              }`}
                            >
                              {test.passed ? 'Passed' : 'Failed'}
                            </span>
                          </div>
                        ))}
                      </div>

                      {lesson.mode === 'js' && runResult.logs.length > 0 && (
                        <div className="pt-1">
                          <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                            Console output
                          </p>
                          <div className="p-3 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-white dark:bg-[#171A21] font-mono text-xs space-y-1">
                            {runResult.logs.map((entry, idx) => (
                              <div
                                key={idx}
                                className={
                                  entry.type === 'error'
                                    ? 'text-[#C42B1C] dark:text-[#FF99A4]'
                                    : entry.type === 'warn'
                                    ? 'text-[#9D5D00] dark:text-[#FCE100]'
                                    : 'text-[#1F2937] dark:text-[#E5E7EB]'
                                }
                              >
                                {entry.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : lesson.mode === 'html' ? (
                <iframe
                  title="Live HTML and CSS preview"
                  sandbox="allow-scripts"
                  srcDoc={previewDoc}
                  className="w-full h-full bg-white border-0"
                />
              ) : (
                <div className="p-4 font-mono text-xs space-y-1.5">
                  {!runResult ? (
                    <p className="text-[#6B7280] dark:text-[#9CA3AF] font-sans text-[13px]">
                      Console output will appear here when you run your code.
                    </p>
                  ) : runResult.error ? (
                    <p className="text-[#C42B1C] dark:text-[#FF99A4]">
                      {runResult.error}
                    </p>
                  ) : runResult.logs.length === 0 ? (
                    <p className="text-[#6B7280] dark:text-[#9CA3AF] font-sans text-[13px]">
                      No console.log() messages printed.
                    </p>
                  ) : (
                    runResult.logs.map((entry, idx) => (
                      <div
                        key={idx}
                        className={`py-0.5 ${
                          entry.type === 'error'
                            ? 'text-[#C42B1C] dark:text-[#FF99A4]'
                            : entry.type === 'warn'
                            ? 'text-[#9D5D00] dark:text-[#FCE100]'
                            : 'text-[#1F2937] dark:text-[#E5E7EB]'
                        }`}
                      >
                        <span className="text-[#9CA3AF] mr-2 select-none">&gt;</span>
                        {entry.text}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
