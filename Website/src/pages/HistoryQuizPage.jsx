import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions.js';
import { useApp } from '../context/AppContext.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function HistoryQuizPage() {
  const { recordQuizAttempt, showToast } = useApp();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionIndex]: optionIndex }
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIdx];
  const selected = answers[currentIdx];
  const isAnswered = selected !== undefined;

  const score = QUIZ_QUESTIONS.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.answer ? 1 : 0),
    0
  );
  const percentage = Math.round((score / total) * 100);
  const answeredCount = Object.keys(answers).length;

  function selectOption(optIdx) {
    if (answers[currentIdx] !== undefined) return; // Lock after selection for instant honest feedback
    setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));
  }

  function handleNext() {
    if (currentIdx < total - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setFinished(true);
      recordQuizAttempt({ score, total });
      showToast(`Quiz completed! You scored ${score}/${total} (${percentage}%).`, 'success');
    }
  }

  function handlePrev() {
    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
  }

  function handleRestart() {
    setAnswers({});
    setCurrentIdx(0);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const gradeMessage =
    percentage >= 85
      ? 'Outstanding Historian! Your knowledge of Pakistan’s heritage is exceptional.'
      : percentage >= 65
        ? 'Great Work! You have a strong command of Pakistani monuments and museums.'
        : percentage >= 45
          ? 'Good Effort! Revisit the Explore and Virtual Tour pages to sharpen your score.'
          : 'Keep Exploring! Every journey into history starts with curiosity.';

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>History Quiz</span>
          </nav>
          <h1>Interactive History Quiz</h1>
          <p>
            Test your knowledge of Pakistani history, ancient civilizations, UNESCO monuments,
            architecture, and museums across 12 curated questions.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="quiz-shell">
            {!finished ? (
              <div className="card card-padded" style={{ padding: '2rem' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <span className="badge badge-forest">{question.topic}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-brown-muted)' }}>
                    Question {currentIdx + 1} of {total} · Score: {score}/{answeredCount || 0}
                  </span>
                </div>

                <div
                  className="quiz-progress-track"
                  role="progressbar"
                  aria-valuenow={Math.round(((currentIdx + 1) / total) * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="quiz-progress-fill"
                    style={{ width: `${((currentIdx + 1) / total) * 100}%` }}
                  />
                </div>

                <h2 style={{ fontSize: '1.48rem', marginBottom: '0.5rem' }}>
                  {question.question}
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-sage)', marginBottom: 0 }}>
                  Choose one of the four options below to receive immediate feedback.
                </p>

                <div className="quiz-options">
                  {question.options.map((opt, optIdx) => {
                    let cls = 'quiz-option';
                    if (isAnswered) {
                      if (optIdx === question.answer) cls += ' correct';
                      else if (optIdx === selected) cls += ' wrong';
                    } else if (optIdx === selected) {
                      cls += ' selected';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        disabled={isAnswered}
                        onClick={() => selectOption(optIdx)}
                      >
                        <span className="quiz-letter" aria-hidden="true">
                          {LETTERS[optIdx]}
                        </span>
                        <span style={{ flex: 1 }}>{opt}</span>
                        {isAnswered && optIdx === question.answer && (
                          <CheckCircle2 size={20} aria-label="Correct answer" />
                        )}
                        {isAnswered && optIdx === selected && optIdx !== question.answer && (
                          <XCircle size={20} aria-label="Incorrect answer" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`alert ${selected === question.answer ? 'alert-success' : 'alert-warning'}`}
                    role="status"
                  >
                    {selected === question.answer ? (
                      <CheckCircle2 size={20} aria-hidden="true" style={{ flexShrink: 0 }} />
                    ) : (
                      <BookOpen size={20} aria-hidden="true" style={{ flexShrink: 0 }} />
                    )}
                    <div>
                      <strong>
                        {selected === question.answer
                          ? 'Correct!'
                          : `Not quite — the correct answer is "${question.options[question.answer]}".`}
                      </strong>
                      <div style={{ marginTop: 4 }}>{question.explanation}</div>
                    </div>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '1.5rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--color-ivory-deep)',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={currentIdx === 0}
                    onClick={handlePrev}
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> Previous
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!isAnswered}
                    onClick={handleNext}
                  >
                    {currentIdx === total - 1 ? 'Finish & View Results' : 'Next Question'}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="card card-padded" style={{ textAlign: 'center', padding: '2.5rem 2rem', marginBottom: '1.5rem' }}>
                  <div className="score-ring">
                    <strong>{percentage}%</strong>
                    <span style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                      {score} / {total}
                    </span>
                  </div>
                  <h2 style={{ marginBottom: '0.5rem' }}>
                    <Award size={26} color="#D6AD60" style={{ verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
                    Quiz Complete!
                  </h2>
                  <p style={{ maxWidth: 520, margin: '0 auto 1.75rem', color: 'var(--color-brown-muted)' }}>
                    {gradeMessage}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-primary" onClick={handleRestart}>
                      <RotateCcw size={16} aria-hidden="true" /> Restart Quiz
                    </button>
                    <Link to="/profile" className="btn btn-outline">
                      View Score History in Profile
                    </Link>
                  </div>
                </div>

                <div className="card card-padded">
                  <h3 style={{ marginBottom: '1rem' }}>Answer Review</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {QUIZ_QUESTIONS.map((q, idx) => {
                      const ok = answers[idx] === q.answer;
                      return (
                        <div
                          key={q.id}
                          style={{
                            padding: '0.95rem 1.1rem',
                            borderRadius: 8,
                            background: ok ? 'var(--color-success-bg)' : 'var(--color-error-bg)',
                            border: `1px solid ${ok ? 'rgba(42,96,73,0.22)' : 'rgba(143,45,45,0.22)'}`,
                          }}
                        >
                          <div style={{ fontWeight: 700, marginBottom: 4 }}>
                            {idx + 1}. {q.question}
                          </div>
                          <div style={{ fontSize: '0.88rem' }}>
                            Your answer: <strong>{q.options[answers[idx]]}</strong>
                            {!ok && (
                              <>
                                {' '}· Correct answer: <strong>{q.options[q.answer]}</strong>
                              </>
                            )}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--color-brown-muted)', marginTop: 4 }}>
                            {q.explanation}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
