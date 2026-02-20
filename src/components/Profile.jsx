import React, { useState, useEffect } from 'react';
import { User, Award, Flame, Star, Settings, Trophy, Target, BookOpen, TrendingUp, Zap, Clock, Brain, CheckCircle2 } from 'lucide-react';
import { getStats, getStreak, getLevel, getQuestionBank, getBranchTrials, getTheme, setTheme as setThemeStore } from '../lib/store';

const THEMES = [
    { id: 'midnight', name: 'Midnight', emoji: '🌌', colors: ['#0F0F1A', '#6C63FF', '#FF6584'] },
    { id: 'soft', name: 'Yumuşak', emoji: '☁️', colors: ['#F8FAFC', '#6366F1', '#EC4899'] },
    { id: 'nature', name: 'Doğa', emoji: '🌿', colors: ['#FCFBF7', '#059669', '#8B5CF6'] },
    { id: 'slate', name: 'Füme', emoji: '🌑', colors: ['#1E293B', '#F59E0B', '#38BDF8'] },
];

// ─── Rozet Tanımları ──────────────────────────────────────────────────────────
const BADGES = [
    // Görev rozetleri
    { id: 'first_step', name: 'İlk Adım', desc: 'İlk görevini tamamla', emoji: '🌱', condition: s => s.totalCompleted >= 1, color: 'bg-green-500/20 border-green-500/30', category: 'görev' },
    { id: 'task_hero', name: 'Görev Kahramanı', desc: '25 görev tamamla', emoji: '🦸', condition: s => s.totalCompleted >= 25, color: 'bg-purple-500/20 border-purple-500/30', category: 'görev' },
    { id: 'century', name: 'Yüzlük Kulüp', desc: '100 görev tamamla', emoji: '💯', condition: s => s.totalCompleted >= 100, color: 'bg-yellow-500/20 border-yellow-500/30', category: 'görev' },
    // Seri rozetleri
    { id: 'week_warrior', name: 'Hafta Savaşçısı', desc: '7 gün serisi yap', emoji: '⚔️', condition: s => s.streak >= 7, color: 'bg-orange-500/20 border-orange-500/30', category: 'seri' },
    { id: 'fire_starter', name: 'Ateşli Çalışan', desc: '30 gün serisi yap', emoji: '🔥', condition: s => s.streak >= 30, color: 'bg-red-500/20 border-red-500/30', category: 'seri' },
    { id: 'legend', name: 'Efsane', desc: '100 gün serisi yap', emoji: '👑', condition: s => s.streak >= 100, color: 'bg-amber-500/20 border-amber-500/30', category: 'seri' },
    // Deneme rozetleri
    { id: 'trial_master', name: 'Deneme Ustası', desc: '5 deneme kaydet', emoji: '📊', condition: s => s.totalTrials >= 5, color: 'bg-blue-500/20 border-blue-500/30', category: 'deneme' },
    { id: 'trial_pro', name: 'Deneme Profesyonel', desc: '20 deneme kaydet', emoji: '🏆', condition: s => s.totalTrials >= 20, color: 'bg-indigo-500/20 border-indigo-500/30', category: 'deneme' },
    // Soru rozetleri
    { id: 'question_100', name: 'Soru Avcısı', desc: '100 soru çöz', emoji: '🎯', condition: s => s.totalQSolved >= 100, color: 'bg-cyan-500/20 border-cyan-500/30', category: 'soru' },
    { id: 'question_1000', name: 'Soru Makinesi', desc: '1000 soru çöz', emoji: '⚡', condition: s => s.totalQSolved >= 1000, color: 'bg-violet-500/20 border-violet-500/30', category: 'soru' },
    // Pomodoro rozetleri
    { id: 'pomodoro_10', name: 'Odak Ustası', desc: '10 pomodoro tamamla', emoji: '🍅', condition: s => s.totalPomodoros >= 10, color: 'bg-rose-500/20 border-rose-500/30', category: 'pomodoro' },
    { id: 'pomodoro_50', name: 'Odak Efsanesi', desc: '50 pomodoro tamamla', emoji: '🧠', condition: s => s.totalPomodoros >= 50, color: 'bg-pink-500/20 border-pink-500/30', category: 'pomodoro' },
];

const BADGE_CATEGORIES = [
    { id: 'all', label: 'Tümü' },
    { id: 'görev', label: 'Görev' },
    { id: 'seri', label: 'Seri' },
    { id: 'deneme', label: 'Deneme' },
    { id: 'soru', label: 'Soru' },
    { id: 'pomodoro', label: 'Pomodoro' },
];

function BadgeCard({ badge, earned }) {
    return (
        <div className={`flex flex-col items-center p-3 rounded-2xl border transition-all duration-300
            ${earned ? `${badge.color} shadow-sm` : 'bg-surface/40 border-border/20 grayscale opacity-35'}`}>
            <div className={`text-3xl mb-1.5 transition-transform ${earned ? 'scale-110' : ''}`}>{badge.emoji}</div>
            <p className="text-[10px] font-bold text-text text-center leading-tight">{badge.name}</p>
            <p className="text-[8px] text-text-dim text-center mt-0.5 leading-tight">{badge.desc}</p>
            {earned && <div className="mt-1.5 w-1.5 h-1.5 bg-success rounded-full animate-pulse-slow" />}
        </div>
    );
}

function StatCard({ icon: Icon, value, label, color, borderColor }) {
    return (
        <div className={`card p-4 flex flex-col items-center text-center ${borderColor}`}>
            <div className={`w-10 h-10 ${color.replace('text-', 'bg-').replace('400', '500/10').replace('primary', 'primary/10').replace('warning', 'warning/10').replace('success', 'success/10').replace('info', 'info/10')} rounded-xl flex items-center justify-center mb-2`}>
                <Icon size={20} className={color} />
            </div>
            <div className={`text-2xl font-black ${color}`}>{value}</div>
            <div className="text-[10px] text-text-dim uppercase tracking-wider mt-0.5">{label}</div>
        </div>
    );
}

export default function Profile() {
    const [stats, setStats] = useState(null);
    const [streak, setStreak] = useState(0);
    const [level, setLevel] = useState(null);
    const [userName, setUserName] = useState('');
    const [editingName, setEditingName] = useState(false);
    const [tempName, setTempName] = useState('');
    const [badgeFilter, setBadgeFilter] = useState('all');
    const [pomodoroStats, setPomodoroStats] = useState({ totalPomodoros: 0, totalMinutes: 0 });
    const [activeTheme, setActiveTheme] = useState('midnight');

    useEffect(() => {
        const currentTheme = getTheme();
        setActiveTheme(currentTheme);
        const s = getStats();
        const str = getStreak();
        const lvl = getLevel(s.totalCompleted);
        const name = localStorage.getItem('kpss_user_name') || '';

        // Pomodoro istatistikleri
        try {
            const pLog = JSON.parse(localStorage.getItem('kpss_pomodoro_log_v1') || '[]');
            const workSessions = pLog.filter(s => s.mode === 'work');
            const totalMins = workSessions.reduce((sum, s) => sum + (s.minutes || 25), 0);
            setPomodoroStats({ totalPomodoros: workSessions.length, totalMinutes: totalMins });
        } catch { }

        setStats(s);
        setStreak(str);
        setLevel(lvl);
        setUserName(name);
    }, []);

    const saveName = () => {
        localStorage.setItem('kpss_user_name', tempName);
        setUserName(tempName);
        setEditingName(false);
    };

    if (!stats || !level) return null;

    const badgeStats = {
        totalCompleted: stats.totalCompleted,
        streak,
        totalTrials: stats.totalTrials,
        totalQSolved: stats.totalQBankSolved || 0,
        totalPomodoros: pomodoroStats.totalPomodoros,
    };

    const filteredBadges = badgeFilter === 'all'
        ? BADGES
        : BADGES.filter(b => b.category === badgeFilter);

    const earnedCount = BADGES.filter(b => b.condition(badgeStats)).length;

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between pt-2">
                <div>
                    <h1 className="text-xl font-bold text-text">Profilim</h1>
                    <p className="text-text-muted text-sm">Gelişimini takip et.</p>
                </div>
                <button onClick={() => { setEditingName(true); setTempName(userName); }}
                    className="w-9 h-9 bg-surface border border-border/50 rounded-xl flex items-center justify-center text-text-muted hover:text-text transition-colors">
                    <Settings size={16} />
                </button>
            </div>

            {/* Avatar & Name */}
            <div className="card p-6 flex flex-col items-center text-center">
                <div className="relative mb-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
                        <User size={40} className="text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-warning rounded-full flex items-center justify-center text-sm border-2 border-bg">
                        {level.emoji}
                    </div>
                </div>

                {editingName ? (
                    <div className="flex gap-2 w-full max-w-48">
                        <input type="text" placeholder="Adın nedir?"
                            className="input-field flex-1 text-sm text-center"
                            value={tempName}
                            onChange={e => setTempName(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && saveName()}
                            autoFocus />
                        <button onClick={saveName} className="btn-primary text-xs px-3 py-2">✓</button>
                    </div>
                ) : (
                    <button onClick={() => { setEditingName(true); setTempName(userName); }} className="group">
                        <h2 className="text-lg font-bold text-text group-hover:text-primary transition-colors">
                            {userName || 'Adını Ekle ✏️'}
                        </h2>
                    </button>
                )}

                <span className={`text-sm font-semibold mt-1 ${level.color}`}>{level.name}</span>

                {/* Level Progress */}
                <div className="w-full mt-4">
                    <div className="flex justify-between text-[10px] text-text-dim mb-1.5">
                        <span>Seviye İlerlemesi</span>
                        {level.next && <span>{stats.totalCompleted} / {level.next} görev</span>}
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${level.progress}%` }} />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
                <div className="card p-4 flex flex-col items-center text-center border-warning/20">
                    <div className="w-10 h-10 bg-warning/10 rounded-xl flex items-center justify-center mb-2">
                        <Flame size={20} className="text-warning" />
                    </div>
                    <div className="text-2xl font-black text-warning">{streak}</div>
                    <div className="text-[10px] text-text-dim uppercase tracking-wider mt-0.5">Gün Serisi</div>
                </div>

                <div className="card p-4 flex flex-col items-center text-center border-success/20">
                    <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center mb-2">
                        <Trophy size={20} className="text-success" />
                    </div>
                    <div className="text-2xl font-black text-success">{stats.totalCompleted}</div>
                    <div className="text-[10px] text-text-dim uppercase tracking-wider mt-0.5">Tamamlanan</div>
                </div>

                <div className="card p-4 flex flex-col items-center text-center border-primary/20">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                        <BookOpen size={20} className="text-primary" />
                    </div>
                    <div className="text-2xl font-black text-primary">{stats.totalTrials}</div>
                    <div className="text-[10px] text-text-dim uppercase tracking-wider mt-0.5">Deneme</div>
                </div>

                <div className="card p-4 flex flex-col items-center text-center border-info/20">
                    <div className="w-10 h-10 bg-info/10 rounded-xl flex items-center justify-center mb-2">
                        <Target size={20} className="text-info" />
                    </div>
                    <div className="text-2xl font-black text-info">{stats.avgNet}</div>
                    <div className="text-[10px] text-text-dim uppercase tracking-wider mt-0.5">Ort. Net</div>
                </div>
            </div>

            {/* Tema Ayarları */}
            <div className="card p-4">
                <h3 className="text-xs font-bold text-text uppercase tracking-wider flex items-center gap-2 mb-3">
                    <Settings size={13} className="text-primary" />
                    Görünüm ve Tema
                </h3>
                <div className="grid grid-cols-2 gap-2">
                    {THEMES.map(t => (
                        <button key={t.id} onClick={() => { setThemeStore(t.id); setActiveTheme(t.id); }}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all
                                ${activeTheme === t.id ? 'bg-primary/15 border-primary shadow-sm' : 'bg-surface border-border/50 hover:border-text-dim'}`}>
                            <div className="flex -space-x-1.5">
                                {t.colors.map((c, i) => (
                                    <div key={i} className="w-4 h-4 rounded-full border border-border/30" style={{ backgroundColor: c }} />
                                ))}
                            </div>
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-text">{t.name}</p>
                                <p className="text-[9px] text-text-dim">{activeTheme === t.id ? 'Aktif' : 'Seç'}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Pomodoro İstatistikleri */}
            {pomodoroStats.totalPomodoros > 0 && (
                <div className="card p-4">
                    <h3 className="text-xs font-bold text-text uppercase tracking-wider flex items-center gap-2 mb-3">
                        <Zap size={13} className="text-primary" />
                        Pomodoro İstatistikleri
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 text-center">
                            <div className="text-xl font-black text-primary">🍅 {pomodoroStats.totalPomodoros}</div>
                            <div className="text-[10px] text-text-dim mt-0.5">Toplam Oturum</div>
                        </div>
                        <div className="bg-success/10 border border-success/20 rounded-xl p-3 text-center">
                            <div className="text-xl font-black text-success">
                                ⏱️ {Math.floor(pomodoroStats.totalMinutes / 60) > 0
                                    ? `${Math.floor(pomodoroStats.totalMinutes / 60)}s`
                                    : `${pomodoroStats.totalMinutes}dk`}
                            </div>
                            <div className="text-[10px] text-text-dim mt-0.5">Toplam Süre</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Rozetler */}
            <div className="card p-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-text flex items-center gap-2">
                        <Award size={16} className="text-warning" />
                        Rozetler
                    </h3>
                    <span className="text-xs text-text-dim">{earnedCount}/{BADGES.length} kazanıldı</span>
                </div>

                {/* Kategori filtresi */}
                <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-hide">
                    {BADGE_CATEGORIES.map(cat => (
                        <button key={cat.id} onClick={() => setBadgeFilter(cat.id)}
                            className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all
                                ${badgeFilter === cat.id ? 'bg-primary/15 text-primary border-primary/30' : 'bg-surface border-border/30 text-text-dim hover:border-border'}`}>
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                    {filteredBadges.map(badge => (
                        <BadgeCard key={badge.id} badge={badge} earned={badge.condition(badgeStats)} />
                    ))}
                </div>
            </div>
        </div>
    );
}
