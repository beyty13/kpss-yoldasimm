import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    Play, Pause, RotateCcw, Coffee, Brain, Zap, Settings,
    Trash2, TrendingUp, Clock, CheckCircle2, X, ChevronDown, Timer
} from 'lucide-react';
import { SUBJECTS, SUBJECT_COLORS } from '../lib/store';

// ─── localStorage ─────────────────────────────────────────────────────────────
const LOG_KEY = 'kpss_pomodoro_log_v1';
const STATS_KEY = 'kpss_pomodoro_stats_v1';
const PREFS_KEY = 'kpss_pomodoro_prefs_v1';

const loadLog = () => { try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch { return []; } };
const saveLog = d => localStorage.setItem(LOG_KEY, JSON.stringify(d));
const loadStats = () => { try { return JSON.parse(localStorage.getItem(STATS_KEY) || '{}'); } catch { return {}; } };
const saveStats = d => localStorage.setItem(STATS_KEY, JSON.stringify(d));
const loadPrefs = () => { try { return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'); } catch { return {}; } };
const savePrefs = d => localStorage.setItem(PREFS_KEY, JSON.stringify(d));

// ─── Mod Tanımları ────────────────────────────────────────────────────────────
const DEFAULT_PREFS = { work: 25, short: 5, long: 15 };

// ─── Web Audio ────────────────────────────────────────────────────────────────
function playBeep(type = 'end') {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const freqs = type === 'end' ? [880, 1100, 880] : [440];
        freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain); gain.connect(ctx.destination);
            osc.frequency.value = freq; osc.type = 'sine';
            gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.18);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.3);
            osc.start(ctx.currentTime + i * 0.18);
            osc.stop(ctx.currentTime + i * 0.18 + 0.3);
        });
    } catch { }
}

// ─── Zaman Formatı ────────────────────────────────────────────────────────────
function fmtTime(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ─── SVG Dairesel Progress ────────────────────────────────────────────────────
function CircleTimer({ percent, color, size = 220, children }) {
    const r = (size - 16) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (Math.min(percent, 100) / 100) * circ;
    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
                className="rotate-[-90deg] absolute inset-0">
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="10"
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s linear' }} />
            </svg>
            <div className="relative z-10 flex flex-col items-center justify-center">{children}</div>
        </div>
    );
}

// ─── Ayarlar Paneli ───────────────────────────────────────────────────────────
function SettingsPanel({ prefs, onSave, onClose }) {
    const [draft, setDraft] = useState({ ...prefs });
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={onClose}>
            <div className="w-full max-w-sm bg-card border border-border rounded-3xl p-5 shadow-2xl animate-fade-in"
                onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-base font-bold text-text flex items-center gap-2">
                        <Settings size={16} className="text-primary" /> Zamanlayıcı Ayarları
                    </h3>
                    <button onClick={onClose} className="text-text-dim hover:text-text transition-colors">
                        <X size={18} />
                    </button>
                </div>
                <div className="space-y-4">
                    {[
                        { key: 'work', label: '🧠 Çalışma Süresi', sub: 'Pomodoro süresi' },
                        { key: 'short', label: '☕ Kısa Mola', sub: 'Kısa mola süresi' },
                        { key: 'long', label: '🛋️ Uzun Mola', sub: 'Uzun mola süresi' },
                    ].map(({ key, label, sub }) => (
                        <div key={key} className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-text">{label}</p>
                                <p className="text-[10px] text-text-dim">{sub}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => setDraft(p => ({ ...p, [key]: Math.max(1, (p[key] || 25) - 1) }))}
                                    className="w-8 h-8 rounded-lg bg-surface border border-border/50 text-text-muted hover:text-text flex items-center justify-center font-bold transition-all active:scale-95">−</button>
                                <span className="w-10 text-center text-sm font-bold text-text tabular-nums">
                                    {draft[key] || DEFAULT_PREFS[key]}dk
                                </span>
                                <button onClick={() => setDraft(p => ({ ...p, [key]: Math.min(120, (p[key] || 25) + 1) }))}
                                    className="w-8 h-8 rounded-lg bg-surface border border-border/50 text-text-muted hover:text-text flex items-center justify-center font-bold transition-all active:scale-95">+</button>
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={() => { onSave(draft); onClose(); }}
                    className="btn-primary w-full mt-5 flex items-center justify-center gap-2">
                    💾 Kaydet
                </button>
            </div>
        </div>
    );
}

// ─── Oturum Kartı ─────────────────────────────────────────────────────────────
function SessionCard({ session, onDelete }) {
    const colors = SUBJECT_COLORS[session.subject] || SUBJECT_COLORS['Matematik'];
    const isFree = session.mode === 'free';
    return (
        <div className="card p-3 flex items-center justify-between group">
            <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors.bg} flex-shrink-0`}>
                    {isFree ? <Timer size={15} className={colors.text} /> : <Brain size={15} className={colors.text} />}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${colors.text}`}>{session.subject}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-semibold
                            ${isFree ? 'bg-info/10 border-info/30 text-info' : 'bg-primary/10 border-primary/30 text-primary'}`}>
                            {isFree ? 'Serbest' : 'Pomodoro'}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-text-dim mt-0.5">
                        <Clock size={9} />
                        <span>{session.minutes}dk {session.seconds > 0 ? `${session.seconds}sn` : ''}</span>
                        <span>·</span>
                        <span>{new Date(session.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </div>
            </div>
            <button onClick={() => onDelete(session.id)}
                className="opacity-0 group-hover:opacity-100 text-text-dim hover:text-accent transition-all">
                <Trash2 size={13} />
            </button>
        </div>
    );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────
export default function PomodoroTimer() {
    // Tercihler
    const [prefs, setPrefs] = useState(() => ({ ...DEFAULT_PREFS, ...loadPrefs() }));
    const [showSettings, setShowSettings] = useState(false);

    // Mod: 'work' | 'short' | 'long' | 'free'
    const [timerMode, setTimerMode] = useState('work'); // pomodoro modu
    const [isFreeMode, setIsFreeMode] = useState(false);  // serbest mod

    // Pomodoro state
    const [secondsLeft, setSecondsLeft] = useState(() => (loadPrefs().work || 25) * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [pomodoroCount, setPomodoroCount] = useState(0);
    const [flash, setFlash] = useState(false);

    // Serbest mod state
    const [freeSeconds, setFreeSeconds] = useState(0);
    const [freeRunning, setFreeRunning] = useState(false);

    // Ortak
    const [subject, setSubject] = useState(SUBJECTS[0]);
    const [showSubjectPicker, setShowSubjectPicker] = useState(false);
    const [sessions, setSessions] = useState([]);
    const [stats, setStats] = useState({});

    const intervalRef = useRef(null);
    const freeIntervalRef = useRef(null);

    // Yükle
    useEffect(() => { setSessions(loadLog()); setStats(loadStats()); }, []);

    // Pomodoro sayacı
    const totalSeconds = prefs[timerMode] * 60;
    const percent = isFreeMode ? 0 : ((totalSeconds - secondsLeft) / totalSeconds) * 100;

    useEffect(() => {
        if (!isFreeMode && isRunning) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft(s => {
                    if (s <= 1) { clearInterval(intervalRef.current); handlePomodoroComplete(); return 0; }
                    return s - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRunning, isFreeMode, timerMode]);

    // Serbest sayaç
    useEffect(() => {
        if (isFreeMode && freeRunning) {
            freeIntervalRef.current = setInterval(() => setFreeSeconds(s => s + 1), 1000);
        } else {
            clearInterval(freeIntervalRef.current);
        }
        return () => clearInterval(freeIntervalRef.current);
    }, [freeRunning, isFreeMode]);

    const handlePomodoroComplete = useCallback(() => {
        playBeep('end');
        setIsRunning(false);
        setFlash(true);
        setTimeout(() => setFlash(false), 1500);

        if (timerMode === 'work') {
            saveSession(prefs.work, 0, 'work');
            setPomodoroCount(c => {
                const next = c + 1;
                if (next % 4 === 0) switchPomodoroMode('long');
                else switchPomodoroMode('short');
                return next;
            });
        } else {
            switchPomodoroMode('work');
        }
    }, [timerMode, prefs, subject]);

    const saveSession = (minutes, seconds, mode) => {
        const session = {
            id: Date.now(), subject, mode,
            minutes, seconds,
            date: new Date().toISOString(),
        };
        const updatedSessions = [session, ...loadLog()].slice(0, 100);
        setSessions(updatedSessions);
        saveLog(updatedSessions);

        // İstatistik
        const today = new Date().toDateString();
        const cur = loadStats();
        const day = cur[today] || { sessions: 0, minutes: 0, seconds: 0 };
        const totalSec = (day.seconds || 0) + seconds;
        const updated = {
            ...cur,
            [today]: {
                sessions: day.sessions + 1,
                minutes: day.minutes + minutes + Math.floor(totalSec / 60),
                seconds: totalSec % 60,
            }
        };
        setStats(updated);
        saveStats(updated);
    };

    const switchPomodoroMode = (mode) => {
        setTimerMode(mode);
        setSecondsLeft((prefs[mode] || DEFAULT_PREFS[mode]) * 60);
        setIsRunning(false);
    };

    const resetPomodoro = () => {
        setIsRunning(false);
        setSecondsLeft(prefs[timerMode] * 60);
    };

    // Serbest mod: durdur ve kaydet
    const stopFreeAndSave = () => {
        setFreeRunning(false);
        if (freeSeconds >= 10) {
            const mins = Math.floor(freeSeconds / 60);
            const secs = freeSeconds % 60;
            saveSession(mins, secs, 'free');
        }
        setFreeSeconds(0);
    };

    const handleSavePrefs = (newPrefs) => {
        setPrefs(newPrefs);
        savePrefs(newPrefs);
        // Aktif modu güncelle
        if (!isFreeMode) {
            setSecondsLeft(newPrefs[timerMode] * 60);
            setIsRunning(false);
        }
    };

    const deleteSession = (id) => {
        const updated = sessions.filter(s => s.id !== id);
        setSessions(updated);
        saveLog(updated);
    };

    // İstatistikler
    const today = new Date().toDateString();
    const todayStats = stats[today] || { sessions: 0, minutes: 0 };
    const totalMins = Object.values(stats).reduce((s, d) => s + (d.minutes || 0), 0);
    const totalSess = Object.values(stats).reduce((s, d) => s + (d.sessions || 0), 0);

    // Pomodoro ring rengi
    const COLORS = {
        work: { dot: '#6C63FF', color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30', label: 'Çalışma' },
        short: { dot: '#10B981', color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Kısa Mola' },
        long: { dot: '#3B82F6', color: 'text-info', bg: 'bg-info/10', border: 'border-info/30', label: 'Uzun Mola' },
    };
    const cur = COLORS[timerMode] || COLORS.work;

    // Serbest mod ring: döner animasyon için %100 sürekli
    const freePct = (freeSeconds % 60) / 60 * 100;

    return (
        <div className="p-4 pb-4 space-y-5 animate-fade-in">
            {/* Ayarlar Paneli */}
            {showSettings && (
                <SettingsPanel prefs={prefs} onSave={handleSavePrefs} onClose={() => setShowSettings(false)} />
            )}

            {/* Header */}
            <div className="pt-2 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-text flex items-center gap-2">
                        <Zap size={20} className="text-primary" />
                        Pomodoro Zamanlayıcı
                    </h1>
                    <p className="text-text-muted text-sm">Odaklan, mola ver, tekrarla.</p>
                </div>
                <button onClick={() => setShowSettings(true)}
                    className="w-9 h-9 bg-surface border border-border/50 rounded-xl flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/40 transition-all">
                    <Settings size={16} />
                </button>
            </div>

            {/* Mod Seçici: Pomodoro / Serbest */}
            <div className="flex gap-2 bg-surface rounded-2xl p-1">
                <button onClick={() => { setIsFreeMode(false); setFreeRunning(false); }}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5
                        ${!isFreeMode ? 'bg-primary text-white shadow-glow' : 'text-text-muted hover:text-text'}`}>
                    <Brain size={13} /> Pomodoro
                </button>
                <button onClick={() => { setIsFreeMode(true); setIsRunning(false); }}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5
                        ${isFreeMode ? 'bg-info text-white shadow-sm' : 'text-text-muted hover:text-text'}`}>
                    <Timer size={13} /> Serbest Çalışma
                </button>
            </div>

            {/* ── POMODORO MODU ── */}
            {!isFreeMode && (
                <>
                    {/* Alt mod seçici */}
                    <div className="flex gap-2">
                        {['work', 'short', 'long'].map(m => {
                            const c = COLORS[m];
                            return (
                                <button key={m} onClick={() => switchPomodoroMode(m)}
                                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all
                                        ${timerMode === m ? `${c.bg} ${c.color} ${c.border}` : 'bg-surface border-border/40 text-text-dim hover:border-border'}`}>
                                    {c.label} <span className="opacity-60">({prefs[m]}dk)</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Timer kartı */}
                    <div className={`card p-6 flex flex-col items-center gap-4 transition-all duration-500 ${flash ? 'bg-success/10 border-success/40' : ''}`}>
                        {/* Ders seçici */}
                        <SubjectPicker subject={subject} setSubject={setSubject}
                            showPicker={showSubjectPicker} setShowPicker={setShowSubjectPicker} />

                        {/* Ring */}
                        <CircleTimer percent={percent} color={cur.dot} size={210}>
                            <div className={`text-5xl font-bold tabular-nums tracking-tight ${cur.color}`}>
                                {fmtTime(secondsLeft)}
                            </div>
                            <div className={`text-xs font-semibold mt-1 ${cur.color} opacity-70`}>{cur.label}</div>
                            {pomodoroCount > 0 && (
                                <div className="flex gap-1 mt-2">
                                    {[...Array(4)].map((_, i) => (
                                        <div key={i} className={`w-2 h-2 rounded-full transition-all
                                            ${i < (pomodoroCount % 4 || (pomodoroCount % 4 === 0 ? 4 : 0)) ? 'bg-primary' : 'bg-border/40'}`} />
                                    ))}
                                </div>
                            )}
                        </CircleTimer>

                        {/* Kontroller */}
                        <div className="flex items-center gap-4">
                            <button onClick={resetPomodoro}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-dim hover:text-text hover:border-border transition-all active:scale-95">
                                <RotateCcw size={16} />
                            </button>
                            <button onClick={() => setIsRunning(p => !p)}
                                className={`w-20 h-14 flex items-center justify-center rounded-2xl text-white font-bold shadow-glow transition-all active:scale-95
                                    ${isRunning ? 'bg-gradient-to-br from-accent to-accent/70' : 'bg-gradient-to-br from-primary to-primary/70'}`}>
                                {isRunning ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                            </button>
                            <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface border border-border/50">
                                <span className="text-xs font-bold text-text-dim">{pomodoroCount}</span>
                            </div>
                        </div>

                        {isRunning && (
                            <p className="text-[10px] text-text-dim animate-pulse">
                                {timerMode === 'work' ? `📚 ${subject} çalışıyorsun...` : '☕ Mola zamanı, dinlen!'}
                            </p>
                        )}
                    </div>
                </>
            )}

            {/* ── SERBEST ÇALIŞMA MODU ── */}
            {isFreeMode && (
                <div className={`card p-6 flex flex-col items-center gap-4 transition-all duration-500 ${flash ? 'bg-success/10 border-success/40' : ''}`}>
                    {/* Ders seçici */}
                    <SubjectPicker subject={subject} setSubject={setSubject}
                        showPicker={showSubjectPicker} setShowPicker={setShowSubjectPicker} />

                    {/* Ring — 0'dan sayar, her dakika bir tur */}
                    <CircleTimer percent={freePct} color="#3B82F6" size={210}>
                        <div className="text-5xl font-bold tabular-nums tracking-tight text-info">
                            {fmtTime(freeSeconds)}
                        </div>
                        <div className="text-xs font-semibold mt-1 text-info opacity-70">Serbest Çalışma</div>
                        {freeSeconds > 0 && (
                            <div className="text-[10px] text-text-dim mt-1">
                                {Math.floor(freeSeconds / 60)} dk {freeSeconds % 60} sn
                            </div>
                        )}
                    </CircleTimer>

                    {/* Kontroller */}
                    <div className="flex items-center gap-4">
                        {/* Sıfırla (sadece duruyorken) */}
                        {!freeRunning && freeSeconds > 0 && (
                            <button onClick={() => setFreeSeconds(0)}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-dim hover:text-text hover:border-border transition-all active:scale-95">
                                <RotateCcw size={16} />
                            </button>
                        )}

                        {/* Başlat / Duraklat */}
                        <button onClick={() => setFreeRunning(p => !p)}
                            className={`w-20 h-14 flex items-center justify-center rounded-2xl text-white font-bold shadow-sm transition-all active:scale-95
                                ${freeRunning ? 'bg-gradient-to-br from-accent to-accent/70' : 'bg-gradient-to-br from-info to-info/70'}`}>
                            {freeRunning ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                        </button>

                        {/* Durdur & Kaydet */}
                        {(freeRunning || freeSeconds > 0) && (
                            <button onClick={stopFreeAndSave}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-success/10 border border-success/30 text-success hover:bg-success/20 transition-all active:scale-95">
                                <CheckCircle2 size={18} />
                            </button>
                        )}
                    </div>

                    {freeRunning && (
                        <p className="text-[10px] text-text-dim animate-pulse">
                            📚 {subject} çalışıyorsun... ✓ ile kaydet
                        </p>
                    )}
                    {!freeRunning && freeSeconds === 0 && (
                        <p className="text-[10px] text-text-dim">
                            ▶ Başlat — durdurunca otomatik kaydedilir
                        </p>
                    )}
                </div>
            )}

            {/* İstatistik */}
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: 'Bugün Oturum', val: todayStats.sessions, color: 'text-primary', icon: '🍅' },
                    { label: 'Bugün Süre', val: `${todayStats.minutes}dk`, color: 'text-success', icon: '⏱️' },
                    { label: 'Toplam Oturum', val: totalSess, color: 'text-warning', icon: '🏆' },
                ].map((s, i) => (
                    <div key={i} className="card p-3 text-center">
                        <div className="text-lg mb-0.5">{s.icon}</div>
                        <div className={`text-base font-bold ${s.color}`}>{s.val}</div>
                        <div className="text-[9px] text-text-dim leading-tight mt-0.5">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Toplam süre */}
            {totalMins > 0 && (
                <div className="card p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 border border-primary/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <TrendingUp size={16} className="text-primary" />
                    </div>
                    <div>
                        <p className="text-xs text-text-dim">Toplam Odaklanma Süresi</p>
                        <p className="text-sm font-bold text-text">
                            {Math.floor(totalMins / 60) > 0 && `${Math.floor(totalMins / 60)} saat `}
                            {totalMins % 60} dakika
                        </p>
                    </div>
                    <div className="ml-auto text-right">
                        <p className="text-[10px] text-text-dim">Hedef</p>
                        <p className="text-xs font-bold text-warning">200 saat</p>
                    </div>
                </div>
            )}

            {/* Oturum geçmişi */}
            {sessions.length > 0 && (
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold text-text uppercase tracking-wider flex items-center gap-2">
                            <CheckCircle2 size={13} className="text-success" />
                            Oturum Geçmişi
                        </h3>
                        <span className="text-[10px] text-text-dim">{sessions.length} oturum</span>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {sessions.map(s => (
                            <SessionCard key={s.id} session={s} onDelete={deleteSession} />
                        ))}
                    </div>
                </div>
            )}

            {sessions.length === 0 && (
                <div className="text-center py-8">
                    <div className="text-5xl mb-3">🍅</div>
                    <p className="text-text-muted text-sm font-semibold">İlk oturumunu başlat!</p>
                    <p className="text-text-dim text-xs mt-1">Pomodoro veya serbest çalışma modunu seç.</p>
                </div>
            )}
        </div>
    );
}

// ─── Ders Seçici (ayrı bileşen) ───────────────────────────────────────────────
function SubjectPicker({ subject, setSubject, showPicker, setShowPicker }) {
    const colors = SUBJECT_COLORS[subject] || SUBJECT_COLORS['Matematik'];
    return (
        <div className="relative w-full">
            <button onClick={() => setShowPicker(p => !p)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all
                    ${colors.bg} ${colors.border} ${colors.text}`}>
                <span>📚 {subject}</span>
                <ChevronDown size={14} className={showPicker ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            {showPicker && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-2xl shadow-2xl z-20 overflow-hidden animate-slide-up">
                    {SUBJECTS.map(s => {
                        const c = SUBJECT_COLORS[s];
                        return (
                            <button key={s} onClick={() => { setSubject(s); setShowPicker(false); }}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-all hover:bg-surface/80 text-left
                                    ${subject === s ? `${c.bg} ${c.text}` : 'text-text-muted'}`}>
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.dot }} />
                                {s}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
