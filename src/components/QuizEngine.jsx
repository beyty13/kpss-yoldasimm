import React, { useState, useEffect, useRef } from 'react';
import {
    ChevronRight, RotateCcw, Trophy, Clock,
    CheckCircle2, XCircle, Lightbulb, Zap, BarChart2, ArrowRight, Home, ArrowLeft
} from 'lucide-react';
import { QUIZ_DATA, QUIZ_CATEGORIES, DIFFICULTY_LABELS, DIFFICULTY_COLORS, getAllQuestions, getTopics } from '../data/quiz_questions';

// ─── localStorage ─────────────────────────────────────────────────────────────
const QUIZ_STATS_KEY = 'kpss_quiz_stats_v2';
const loadStats = () => { try { return JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) || '{}'); } catch { return {}; } };
const saveStats = d => localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify(d));

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

// ─── Adım 1: Kategori Seç ─────────────────────────────────────────────────────
function CategorySelect({ onSelect }) {
    const stats = loadStats();
    return (
        <div className="space-y-5 animate-fade-in">
            <div className="pt-2">
                <h1 className="text-xl font-bold text-text flex items-center gap-2">
                    <Zap size={20} className="text-primary" /> Quiz Alıştırma
                </h1>
                <p className="text-text-muted text-sm">Ders seç, konu seç, çöz!</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {QUIZ_CATEGORIES.map(cat => {
                    const allQ = getAllQuestions(cat.id);
                    const s = stats[cat.id] || { correct: 0, total: 0 };
                    const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : null;
                    return (
                        <button key={cat.id} onClick={() => onSelect(cat)}
                            className="card p-4 text-left hover:border-border transition-all active:scale-95">
                            <div className="text-2xl mb-2">{cat.emoji}</div>
                            <p className={`text-sm font-bold ${cat.color}`}>{cat.label}</p>
                            <p className="text-[10px] text-text-dim mt-0.5">{allQ.length} soru</p>
                            {pct !== null && (
                                <div className="mt-2">
                                    <div className="progress-bar" style={{ height: 3 }}>
                                        <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 70 ? '#10B981' : '#F59E0B' }} />
                                    </div>
                                    <p className="text-[9px] text-text-dim mt-1">%{pct} başarı</p>
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Genel istatistik */}
            {Object.keys(stats).length > 0 && (
                <div className="card p-4 space-y-2.5">
                    <h3 className="text-xs font-bold text-text uppercase tracking-wider flex items-center gap-2">
                        <BarChart2 size={12} className="text-primary" /> Başarı Durumu
                    </h3>
                    {QUIZ_CATEGORIES.map(cat => {
                        const s = stats[cat.id];
                        if (!s || s.total === 0) return null;
                        const pct = Math.round((s.correct / s.total) * 100);
                        return (
                            <div key={cat.id}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-text-muted">{cat.emoji} {cat.label}</span>
                                    <span className="font-bold text-text">{s.correct}/{s.total} · %{pct}</span>
                                </div>
                                <div className="progress-bar" style={{ height: 4 }}>
                                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 70 ? '#10B981' : pct >= 50 ? '#F59E0B' : '#EF4444' }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

// ─── Adım 2: Konu Seç ────────────────────────────────────────────────────────
function TopicSelect({ category, onStart, onBack }) {
    const [selectedTopic, setSelectedTopic] = useState('all');
    const [count, setCount] = useState(10);
    const [difficulty, setDifficulty] = useState(0);
    const topics = getTopics(category.id);

    const getQuestionCount = (topicId) => {
        if (topicId === 'all') return getAllQuestions(category.id).length;
        return topics.find(t => t.id === topicId)?.questions.length || 0;
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="pt-2 flex items-center gap-3">
                <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-dim hover:text-text transition-all">
                    <ArrowLeft size={15} />
                </button>
                <div>
                    <h1 className="text-lg font-bold text-text flex items-center gap-2">
                        <span>{category.emoji}</span> {category.label}
                    </h1>
                    <p className="text-text-muted text-xs">Konu seç</p>
                </div>
            </div>

            {/* Konu listesi */}
            <div className="space-y-2">
                <button onClick={() => setSelectedTopic('all')}
                    className={`w-full card p-3.5 text-left transition-all
                        ${selectedTopic === 'all' ? `${category.bg} ${category.border}` : ''}`}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className={`text-sm font-bold ${category.color}`}>🎯 Tüm Konular</p>
                            <p className="text-[10px] text-text-dim mt-0.5">{getAllQuestions(category.id).length} soru</p>
                        </div>
                        {selectedTopic === 'all' && <CheckCircle2 size={16} className={category.color} />}
                    </div>
                </button>
                {topics.map(topic => (
                    <button key={topic.id} onClick={() => setSelectedTopic(topic.id)}
                        className={`w-full card p-3.5 text-left transition-all
                            ${selectedTopic === topic.id ? `${category.bg} ${category.border}` : ''}`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-semibold ${selectedTopic === topic.id ? category.color : 'text-text'}`}>
                                    {topic.label}
                                </p>
                                <p className="text-[10px] text-text-dim mt-0.5">{topic.questions.length} soru</p>
                            </div>
                            {selectedTopic === topic.id && <CheckCircle2 size={16} className={category.color} />}
                        </div>
                    </button>
                ))}
            </div>

            {/* Ayarlar */}
            <div className="card p-4 space-y-4">
                <div>
                    <label className="text-xs text-text-dim mb-2 block">Soru Sayısı (maks {getQuestionCount(selectedTopic)})</label>
                    <div className="flex gap-2">
                        {[5, 10, 15, 20].filter(n => n <= getQuestionCount(selectedTopic) + 1).map(n => (
                            <button key={n} onClick={() => setCount(n)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all
                                    ${count === n ? 'bg-primary/15 text-primary border-primary/40' : 'bg-surface border-border/40 text-text-dim'}`}>
                                {n}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="text-xs text-text-dim mb-2 block">Zorluk</label>
                    <div className="flex gap-2">
                        {[{ v: 0, l: 'Tümü' }, { v: 1, l: 'Kolay' }, { v: 2, l: 'Orta' }, { v: 3, l: 'Zor' }].map(({ v, l }) => (
                            <button key={v} onClick={() => setDifficulty(v)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all
                                    ${difficulty === v ? 'bg-primary/15 text-primary border-primary/40' : 'bg-surface border-border/40 text-text-dim'}`}>
                                {l}
                            </button>
                        ))}
                    </div>
                </div>
                <button onClick={() => onStart(selectedTopic, count, difficulty)}
                    className="btn-primary w-full flex items-center justify-center gap-2">
                    <Zap size={15} /> Başla!
                </button>
            </div>
        </div>
    );
}

// ─── Soru Ekranı ──────────────────────────────────────────────────────────────
function QuestionScreen({ questions, categoryId, topicLabel, onFinish }) {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState(false);
    const [showExpl, setShowExpl] = useState(false);
    const [results, setResults] = useState([]);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const timerRef = useRef(null);

    useEffect(() => {
        timerRef.current = setInterval(() => setTimeElapsed(t => t + 1), 1000);
        return () => clearInterval(timerRef.current);
    }, []);

    const q = questions[current];
    const cat = QUIZ_CATEGORIES.find(c => c.id === categoryId);
    const progress = (current / questions.length) * 100;

    const handleSelect = (idx) => {
        if (answered) return;
        setSelected(idx);
        setAnswered(true);
        setResults(r => [...r, { id: q.id, correct: idx === q.answer, selected: idx, answer: q.answer, question: q.question, options: q.options }]);
    };

    const handleNext = () => {
        if (current + 1 >= questions.length) {
            clearInterval(timerRef.current);
            const finalResults = results;
            const newCorrect = finalResults.filter(r => r.correct).length;
            const stats = loadStats();
            const s = stats[categoryId] || { correct: 0, total: 0 };
            stats[categoryId] = { correct: s.correct + newCorrect, total: s.total + questions.length };
            saveStats(stats);
            onFinish(finalResults, questions, timeElapsed);
        } else {
            setCurrent(c => c + 1);
            setSelected(null);
            setAnswered(false);
            setShowExpl(false);
        }
    };

    const getOptStyle = (idx) => {
        if (!answered) return 'border-border/50 bg-surface hover:border-primary/50 hover:bg-primary/5';
        if (idx === q.answer) return 'border-success/60 bg-success/10 text-success';
        if (idx === selected) return 'border-accent/60 bg-accent/10 text-accent';
        return 'border-border/30 bg-surface/50 opacity-40';
    };

    return (
        <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                    <span className="text-base">{cat?.emoji}</span>
                    <div>
                        <p className="text-xs font-bold text-text">{cat?.label}</p>
                        <p className="text-[10px] text-text-dim">{topicLabel}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-text-dim">
                        <Clock size={11} />
                        <span className="text-xs tabular-nums">
                            {String(Math.floor(timeElapsed / 60)).padStart(2, '0')}:{String(timeElapsed % 60).padStart(2, '0')}
                        </span>
                    </div>
                    <span className="text-xs font-bold text-primary">{current + 1}/{questions.length}</span>
                </div>
            </div>
            <div className="progress-bar" style={{ height: 5 }}>
                <div className="progress-fill bg-gradient-to-r from-primary to-accent transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            {/* Soru */}
            <div className="card p-5">
                <span className={`text-[10px] font-bold ${DIFFICULTY_COLORS[q.difficulty]} border border-current/30 px-2 py-0.5 rounded-full`}>
                    {DIFFICULTY_LABELS[q.difficulty]}
                </span>
                <p className="text-sm font-semibold text-text leading-relaxed mt-3">{q.question}</p>
            </div>

            {/* Seçenekler */}
            <div className="space-y-2">
                {q.options.map((opt, idx) => (
                    <button key={idx} onClick={() => handleSelect(idx)}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-200 active:scale-[0.98] ${getOptStyle(idx)}`}>
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0
                            ${answered && idx === q.answer ? 'bg-success text-white' : answered && idx === selected ? 'bg-accent text-white' : 'bg-surface border border-border/50 text-text-muted'}`}>
                            {answered ? (idx === q.answer ? <CheckCircle2 size={13} /> : idx === selected ? <XCircle size={13} /> : OPTION_LETTERS[idx]) : OPTION_LETTERS[idx]}
                        </div>
                        <span className="text-sm leading-snug">{opt}</span>
                    </button>
                ))}
            </div>

            {answered && (
                <div className="space-y-2 animate-fade-in">
                    <button onClick={() => setShowExpl(p => !p)}
                        className="flex items-center gap-2 text-xs text-warning hover:text-warning/80 transition-colors">
                        <Lightbulb size={12} /> {showExpl ? 'Gizle' : 'Açıklamayı Gör'}
                    </button>
                    {showExpl && (
                        <div className="bg-warning/10 border border-warning/30 rounded-xl p-3">
                            <p className="text-xs text-text leading-relaxed">{q.explanation}</p>
                        </div>
                    )}
                    <button onClick={handleNext}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm bg-surface border border-border text-text transition-all active:scale-95">
                        {current + 1 >= questions.length ? <><Trophy size={15} /> Sonuçları Gör</> : <><ArrowRight size={15} /> Sonraki</>}
                    </button>
                </div>
            )}
        </div>
    );
}

// ─── Sonuç ─────────────────────────────────────────────────────────────────────
function ResultScreen({ results, questions, timeElapsed, categoryId, topicLabel, onRestart, onHome }) {
    const correct = results.filter(r => r.correct).length;
    const total = results.length;
    const pct = Math.round((correct / total) * 100);
    const medal = pct >= 90 ? '🥇' : pct >= 70 ? '🥈' : pct >= 50 ? '🥉' : '💪';
    const cat = QUIZ_CATEGORIES.find(c => c.id === categoryId);

    return (
        <div className="space-y-4 animate-fade-in">
            <h1 className="text-xl font-bold text-text pt-2">Quiz Sonucu</h1>
            <div className="card p-6 text-center">
                <div className="text-5xl mb-2">{medal}</div>
                <div className={`text-4xl font-black mb-1 ${pct >= 70 ? 'text-success' : pct >= 50 ? 'text-warning' : 'text-accent'}`}>%{pct}</div>
                <div className="text-xs text-text-dim">{correct}/{total} doğru · {cat?.emoji} {cat?.label} — {topicLabel}</div>
                <div className="text-xs text-text-dim mt-1">
                    ⏱ {String(Math.floor(timeElapsed / 60)).padStart(2, '0')}:{String(timeElapsed % 60).padStart(2, '0')}
                </div>
                <div className="progress-bar mt-4" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 70 ? '#10B981' : pct >= 50 ? '#F59E0B' : '#EF4444' }} />
                </div>
            </div>

            <div className="card p-4 space-y-2 max-h-72 overflow-y-auto">
                <h3 className="text-xs font-bold text-text uppercase tracking-wider mb-2">Soru Detayı</h3>
                {results.map((r, i) => (
                    <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${r.correct ? 'border-success/20 bg-success/5' : 'border-accent/20 bg-accent/5'}`}>
                        <div className={`flex-shrink-0 mt-0.5 ${r.correct ? 'text-success' : 'text-accent'}`}>
                            {r.correct ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-text leading-snug line-clamp-2">{r.question}</p>
                            {!r.correct && (
                                <p className="text-[10px] text-success mt-1">✓ Doğru: {r.options?.[r.answer]}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
                <button onClick={onRestart} className="btn-secondary flex items-center justify-center gap-2">
                    <RotateCcw size={14} /> Tekrar
                </button>
                <button onClick={onHome} className="btn-primary flex items-center justify-center gap-2">
                    <Home size={14} /> Menü
                </button>
            </div>
        </div>
    );
}

// ─── Ana Bileşen ─────────────────────────────────────────────────────────────
export default function QuizEngine() {
    const [phase, setPhase] = useState('category'); // category | topic | quiz | result
    const [selectedCat, setSelectedCat] = useState(null);
    const [config, setConfig] = useState(null);
    const [quizQuestions, setQuizQuestions] = useState([]);
    const [results, setResults] = useState([]);
    const [timeElapsed, setTimeElapsed] = useState(0);

    const handleCatSelect = (cat) => { setSelectedCat(cat); setPhase('topic'); };

    const handleStart = (topicId, count, difficulty) => {
        const topics = getTopics(selectedCat.id);
        let qs = topicId === 'all'
            ? getAllQuestions(selectedCat.id)
            : (topics.find(t => t.id === topicId)?.questions || []);
        if (difficulty > 0) qs = qs.filter(q => q.difficulty === difficulty);
        qs = shuffle(qs).slice(0, Math.min(count, qs.length));
        if (!qs.length) return;

        const topicLabel = topicId === 'all' ? 'Tüm Konular' : topics.find(t => t.id === topicId)?.label || '';
        setConfig({ topicId, topicLabel, count, difficulty });
        setQuizQuestions(qs);
        setPhase('quiz');
    };

    const handleFinish = (res, qs, time) => { setResults(res); setTimeElapsed(time); setPhase('result'); };

    if (phase === 'category') return <CategorySelect onSelect={handleCatSelect} />;
    if (phase === 'topic') return (
        <TopicSelect category={selectedCat} onStart={handleStart} onBack={() => setPhase('category')} />
    );
    if (phase === 'quiz') return (
        <QuestionScreen questions={quizQuestions} categoryId={selectedCat.id} topicLabel={config.topicLabel} onFinish={handleFinish} />
    );
    if (phase === 'result') return (
        <ResultScreen
            results={results} questions={quizQuestions} timeElapsed={timeElapsed}
            categoryId={selectedCat.id} topicLabel={config.topicLabel}
            onRestart={() => handleStart(config.topicId, config.count, config.difficulty)}
            onHome={() => setPhase('category')}
        />
    );
}
