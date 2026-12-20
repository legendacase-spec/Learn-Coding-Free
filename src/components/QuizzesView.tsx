import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuizQuestion, TrackId } from '../types';
import {
  QUIZ_QUESTIONS,
  TRACKS,
  getQuestionsByTrack,
} from '../data/curriculum';

type QuizDeckId = TrackId | 'mixed';

interface QuizzesViewProps {
  quizBestScores: Record<string, { score: number; total: number }>;
  onRecordQuizResult: (
    quizId: string,
    title: string,
    score: number,
    total: number
  ) => void;
}

const DECKS: { id: QuizDeckId; title: string; description: string }[] = [
  ...TRACKS.map((t) => ({
    id: t.id as QuizDeckId,
    title: `${t.title} Quiz`,
    description: `Check your understanding of ${t.shortTitle} concepts and code behavior.`,
  })),
  {
    id: 'mixed',
    title: 'Mixed Mastery Challenge',
    description:
      'All questions combined across JavaScript, HTML & CSS, and Algorithms.',
  },
];

export function QuizzesView({
  quizBestScores,
  onRecordQuizResult,
}: QuizzesViewProps) {
  const [activeDeckId, setActiveDeckId] = useState<QuizDeckId | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const startDeck = (deckId: QuizDeckId) => {
    const deckQuestions = getQuestionsByTrack(deckId);
    setActiveDeckId(deckId);
    setQuestions(deckQuestions);
    setIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  const currentDeckMeta = DECKS.find((d) => d.id === activeDeckId);
  const currentQuestion = questions[index];

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null || !currentQuestion || !activeDeckId || !currentDeckMeta) {
      return;
    }
    const nextAnswers = [...answers, selectedOption];
    setAnswers(nextAnswers);

    if (index + 1 >= questions.length) {
      const score = nextAnswers.reduce(
        (acc, ans, i) => acc + (ans === questions[i].correctIndex ? 1 : 0),
        0
      );
      setFinished(true);
      onRecordQuizResult(activeDeckId, currentDeckMeta.title, score, questions.length);
    } else {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  // Keyboard shortcuts: 1-4 select option, Enter advances
  useEffect(() => {
    if (!activeDeckId || finished || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key) && selectedOption === null) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          handleSelectOption(idx);
        }
      } else if (e.key === 'Enter' && selectedOption !== null) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Hub view when no active quiz
  if (!activeDeckId) {
    return (
      <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F9FAFB]">
              Quizzes
            </h1>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
              Test your recall across {QUIZ_QUESTIONS.length} questions with instant feedback and explanations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DECKS.map((deck) => {
              const count = getQuestionsByTrack(deck.id).length;
              const best = quizBestScores[deck.id];
              const pct = best ? Math.round((best.score / best.total) * 100) : null;

              return (
                <div
                  key={deck.id}
                  className="flex flex-col justify-between p-6 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]"
                >
                  <div>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-mono tabular-nums mb-1.5">
                      {count} questions
                      {best ? ` · Best ${best.score}/${best.total} (${pct}%)` : ' · Not attempted'}
                    </p>
                    <h2 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB] mb-2">
                      {deck.title}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                      {deck.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-[#EEF1F5] dark:border-[#2E3440]">
                    <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      Shortcuts: 1–4 & Enter
                    </span>
                    <button
                      type="button"
                      onClick={() => startDeck(deck.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>{best ? 'Retake Quiz' : 'Start Quiz'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Results summary view
  if (finished && currentDeckMeta) {
    const score = answers.reduce(
      (acc, ans, i) => acc + (ans === questions[i].correctIndex ? 1 : 0),
      0
    );
    const pct = Math.round((score / questions.length) * 100);

    return (
      <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
        <div className="max-w-[780px] mx-auto px-6 py-8 space-y-6">
          <button
            type="button"
            onClick={() => setActiveDeckId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Quizzes</span>
          </button>

          <div className="p-7 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              {currentDeckMeta.title}
            </p>
            <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F9FAFB] font-mono tabular-nums">
              {score} / {questions.length} correct ({pct}%)
            </h1>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-2">
              {pct >= 80
                ? 'Strong grasp of these concepts. Keep building momentum.'
                : 'Review any missed explanations below and try again anytime.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startDeck(activeDeckId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-xs font-semibold transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Try Again</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveDeckId(null)}
                className="px-4 py-2 rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] text-xs font-semibold text-[#374151] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/6 transition-colors"
              >
                All Quizzes
              </button>
            </div>
          </div>

          {/* Question-by-question breakdown */}
          <div className="rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] divide-y divide-[#EEF1F5] dark:divide-[#2E3440]">
            {questions.map((q, idx) => {
              const userAns = answers[idx];
              const isRight = userAns === q.correctIndex;
              return (
                <div key={q.id} className="p-5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[14px] font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      {idx + 1}. {q.question}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                        isRight
                          ? 'text-[#0F7B0F] dark:text-[#6CCB5F]'
                          : 'text-[#C42B1C] dark:text-[#FF99A4]'
                      }`}
                    >
                      {isRight ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      {isRight ? 'Correct' : 'Missed'}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                    Correct answer:{' '}
                    <span className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                      {q.options[q.correctIndex]}
                    </span>
                    {!isRight && (
                      <>
                        {' '}
                        · Your answer: {q.options[userAns]}
                      </>
                    )}
                  </p>
                  <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF]">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active question view
  const progressPct = Math.round(((index + (selectedOption !== null ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
      <div className="max-w-[740px] mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveDeckId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Exit Quiz</span>
          </button>

          <span className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[#9CA3AF]">
            Question {index + 1} of {questions.length}
          </span>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[#DCE2EC] dark:bg-[#2E3440] overflow-hidden">
          <div
            className="h-full bg-[#0067C0] dark:bg-[#4CC2FF] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {currentQuestion && (
          <div className="p-6 lg:p-8 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] space-y-6">
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-2">
                {currentDeckMeta?.title}
              </p>
              <h1 className="text-xl font-semibold leading-snug text-[#111827] dark:text-[#F9FAFB]">
                {currentQuestion.question}
              </h1>
            </div>

            {currentQuestion.code && (
              <pre className="p-4 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#171A21] font-mono text-[13px] leading-relaxed text-[#1F2937] dark:text-[#E5E7EB] overflow-x-auto">
                <code>{currentQuestion.code}</code>
              </pre>
            )}

            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                const reveal = selectedOption !== null;

                let cls =
                  'border-[#DCE2EC] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#1B1F27] hover:border-[#0067C0]/70 dark:hover:border-[#4CC2FF]/70 text-[#111827] dark:text-[#F3F4F6]';
                if (reveal && isCorrect) {
                  cls =
                    'border-[#0F7B0F] dark:border-[#6CCB5F] bg-[#F0FDF4] dark:bg-[#132617] text-[#14532D] dark:text-[#BBF7D0]';
                } else if (reveal && isSelected && !isCorrect) {
                  cls =
                    'border-[#C42B1C] dark:border-[#FF99A4] bg-[#FEF2F2] dark:bg-[#2B171A] text-[#7F1D1D] dark:text-[#FECACA]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={reveal}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full px-4 py-3.5 rounded-lg border text-left text-sm transition-colors flex items-center justify-between gap-3 ${cls}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-6 w-6 shrink-0 rounded border border-current/25 flex items-center justify-center text-xs font-mono tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </div>
                    {reveal && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                    )}
                    {reveal && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-[#C42B1C] dark:text-[#FF99A4]" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="pt-4 border-t border-[#EEF1F5] dark:border-[#2E3440] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[13px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
                  <p className="font-semibold text-[#111827] dark:text-[#F9FAFB] mb-0.5">
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Correct'
                      : 'Incorrect'}
                  </p>
                  <p>{currentQuestion.explanation}</p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {index + 1 >= questions.length ? 'View Results' : 'Next Question'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
