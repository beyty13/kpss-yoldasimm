import React, { useState, useEffect } from 'react';
import { Clock, Zap, TrendingUp, CheckCircle, BookOpen, Target, Flame, Award, RefreshCw } from 'lucide-react';
import { getStats, getStreak, getLevel, MOTIVATION_QUOTES, KPSS_TYPES, getKpssType, setKpssType, getTheme, setTheme as setThemeStore } from '../lib/store';

const QUICK_THEMES = [
    { id: 'midnight', icon: '🌌' },
    { id: 'soft', icon: '☁️' },
    { id: 'nature', icon: '🌿' },
    { id: 'slate', icon: '🌑' },
];

// SVG Bar Chart
function BarChart({ data }) {
    const maxVal = Math.max(...data.map(d => d.count), 1);
    return (
        <div className="flex items-end justify-between gap-1 h-24 mt-2">
            {data.map((d, i) => {
                const height = maxVal > 0 ? (d.count / maxVal) * 100 : 0;
                const isToday = i === data.length - 1;
                return (
                    <div key={i} className="flex flex-col items-center gap-1 flex-1">
                        <span className="text-[9px] text-text-dim font-medium">{d.count > 0 ? d.count : ''}</span>
                        <div className="w-full flex items-end" style={{ height: '72px' }}>
                            <div
                                className={`w-full rounded-t-lg transition-all duration-700 ease-out ${isToday
                                    ? 'bg-gradient-to-t from-primary to-accent shadow-lg shadow-primary/20'
                                    : 'bg-border/40 hover:bg-primary/30'}`}
                                style={{ height: `${Math.max(height, d.count > 0 ? 8 : 2)}%` }}
                            />
                        </div>
                        <span className={`text-[9px] font-medium ${isToday ? 'text-primary' : 'text-text-dim'}`}>{d.day}</span>
                    </div>
                );
            })}
        </div>
    );
}

// Countdown Card - KPSS türüne göre
function CountdownCard({ kpssType, onChangeType }) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
    const typeInfo = KPSS_TYPES[kpssType] || KPSS_TYPES.lisans;

    useEffect(() => {
        const calc = () => {
            const now = new Date();
            const diff = typeInfo.date - now;
            if (diff > 0) {
                setTimeLeft({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((diff / (1000 * 60)) % 60),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0 });
            }
        };
        calc();
        const timer = setInterval(calc, 60000);
        return () => clearInterval(timer);
    }, [kpssType]);

    return (
        <div className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br ${typeInfo.color} border ${typeInfo.borderColor}`}>
            <div className="absolute -top-8 -right-8 w-40 h-40 opacity-20 rounded-full blur-3xl"
                style={{ background: typeInfo.textColor.replace('text-', '') }} />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className={`p-1.5 ${typeInfo.bgColor} rounded-lg`}>
                            <Clock size={14} className={typeInfo.textColor} />
                        </div>
                        <span className="text-text-muted text-xs font-medium">
                            KPSS {typeInfo.label} · {typeInfo.dateLabel}
                        </span>
                    </div>
                    <button
                        onClick={onChangeType}
                        className="flex items-center gap-1 text-[10px] text-text-dim hover:text-text transition-colors bg-surface/50 px-2 py-1 rounded-lg"
                    >
                        <RefreshCw size={10} />
                        Değiştir
                    </button>
                </div>

                <p className="text-text-dim text-[10px] mb-2 uppercase tracking-widest font-semibold">Sınava Kalan</p>

                <div className="flex items-end gap-3">
                    {[
                        { val: timeLeft.days, label: 'Gün' },
                        { val: String(timeLeft.hours).padStart(2, '0'), label: 'Saat' },
                        { val: String(timeLeft.minutes).padStart(2, '0'), label: 'Dakika' },
                    ].map((item, i) => (
                        <React.Fragment key={i}>
                            {i > 0 && <div className={`text-2xl font-bold mb-1 ${typeInfo.textColor}`}>:</div>}
                            <div className="text-center">
                                <div className="text-4xl font-black text-text tabular-nums">{item.val}</div>
                                <div className="text-[10px] text-text-muted uppercase tracking-wider mt-0.5">{item.label}</div>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Stat Card
function StatCard({ icon, label, value, color, subtext }) {
    return (
        <div className={`card p-4 flex flex-col gap-2 border ${color.border}`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color.bg}`}>
                <span className={color.text}>{icon}</span>
            </div>
            <div>
                <div className="text-2xl font-bold text-text">{value}</div>
                <div className="text-xs text-text-muted">{label}</div>
                {subtext && <div className="text-[10px] text-text-dim mt-0.5">{subtext}</div>}
            </div>
        </div>
    );
}

export default function Dashboard({ kpssType, onChangeKpssType, onOpenPomodoro }) {
    const [stats, setStats] = useState(null);
    const [streak, setStreak] = useState(0);
    const [level, setLevel] = useState(null);
    const [quote, setQuote] = useState(MOTIVATION_QUOTES[0]);
    const [activeTab, setActiveTab] = useState('hafta');

    const [currentTheme, setCurrentTheme] = useState('midnight');

    useEffect(() => {
        const s = getStats();
        const str = getStreak();
        const lvl = getLevel(s.totalCompleted);
        const q = MOTIVATION_QUOTES[Math.floor(Math.random() * MOTIVATION_QUOTES.length)];
        const thm = getTheme();
        setStats(s); setStreak(str); setLevel(lvl); setQuote(q); setCurrentTheme(thm);
    }, []);

    if (!stats) return null;

    const tabValue = activeTab === 'gun' ? stats.completedToday
        : activeTab === 'hafta' ? stats.completedWeek
            : stats.completedMonth;

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Quick Themes */}
            <div className="flex justify-end gap-1.5 pt-1">
                {QUICK_THEMES.map(t => (
                    <button key={t.id} onClick={() => { setThemeStore(t.id); setCurrentTheme(t.id); }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all shadow-sm
                            ${currentTheme === t.id ? 'bg-primary text-white scale-110 shadow-primary/20' : 'bg-surface border border-border/50 opacity-60 hover:opacity-100 grayscale hover:grayscale-0'}`}>
                        {t.icon}
                    </button>
                ))}
            </div>

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-text">Başlıyoruz! 🚀</h1>
                    <p className="text-text-muted text-sm">KPSS yolculuğunda bugünkü durumun.</p>
                </div>
                <div className="flex items-center gap-1.5 bg-warning/10 border border-warning/30 px-3 py-1.5 rounded-full">
                    <Flame size={14} className="text-warning" />
                    <span className="text-warning font-bold text-sm">{streak}</span>
                    <span className="text-warning/70 text-xs font-semibold">GÜN</span>
                </div>
            </div>

            {/* Countdown */}
            <CountdownCard kpssType={kpssType} onChangeType={onChangeKpssType} />

            {/* Hızlı Araçlar */}
            <div className="grid grid-cols-2 gap-2">
                <button onClick={onOpenPomodoro}
                    className="card p-4 flex items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-all active:scale-95 text-left">
                    <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🍅</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-text">Pomodoro</p>
                        <p className="text-[10px] text-text-dim">Odaklanma zamanlayıcısı</p>
                    </div>
                </button>
                <div className="card p-4 flex items-center gap-3 opacity-60">
                    <div className="w-10 h-10 bg-success/10 border border-success/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📊</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-text">Analiz</p>
                        <p className="text-[10px] text-text-dim">Takip → Analiz</p>
                    </div>
                </div>
            </div>

            {/* Motivasyon */}
            <div className="card p-4 border-l-2 border-l-accent">
                <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} className="text-accent" />
                    <span className="text-xs text-text-muted uppercase tracking-wider font-semibold">Günün Sözü</span>
                </div>
                <p className="text-text text-sm leading-relaxed italic">"{quote.text}"</p>
                <p className="text-text-dim text-xs mt-1.5">— {quote.author}</p>
            </div>

            {/* Seviye */}
            {level && (
                <div className="card p-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Award size={16} className="text-warning" />
                            <span className="text-sm font-semibold text-text">Seviye</span>
                        </div>
                        <span className={`text-sm font-bold ${level.color}`}>{level.emoji} {level.name}</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill bg-gradient-to-r from-primary to-accent" style={{ width: `${level.progress}%` }} />
                    </div>
                    {level.next && <p className="text-[10px] text-text-dim mt-1.5 text-right">Sonraki seviye: {level.next} görev</p>}
                </div>
            )}

            {/* İstatistikler */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-text flex items-center gap-2">
                        <TrendingUp size={16} className="text-primary" />
                        Tamamlanan Görevler
                    </h2>
                    <div className="flex gap-1">
                        {['gun', 'hafta', 'ay'].map(t => (
                            <button key={t} onClick={() => setActiveTab(t)}
                                className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg transition-all ${activeTab === t ? 'tab-active' : 'tab-inactive'}`}>
                                {t === 'gun' ? 'Gün' : t === 'hafta' ? 'Hafta' : 'Ay'}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <StatCard icon={<CheckCircle size={18} />} label={`${activeTab === 'gun' ? 'Bugün' : activeTab === 'hafta' ? 'Bu Hafta' : 'Bu Ay'} Tamamlanan`}
                        value={tabValue} color={{ bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' }} />
                    <StatCard icon={<BookOpen size={18} />} label="Toplam Deneme" value={stats.totalTrials}
                        color={{ bg: 'bg-info/10', text: 'text-info', border: 'border-info/20' }} />
                    <StatCard icon={<Target size={18} />} label="Ortalama Net" value={stats.avgNet} subtext="Son 30 gün"
                        color={{ bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' }} />
                    <StatCard icon={<Award size={18} />} label="En Yüksek Net" value={stats.bestNet}
                        color={{ bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/20' }} />
                </div>
            </div>

            {/* Haftalık Grafik */}
            <div className="card p-4">
                <div className="flex items-center justify-between mb-1">
                    <h2 className="text-sm font-semibold text-text flex items-center gap-2">
                        <TrendingUp size={16} className="text-primary" />
                        Haftalık Aktivite
                    </h2>
                    <span className="text-[10px] text-text-dim">Son 7 gün</span>
                </div>
                <BarChart data={stats.weeklyData} />
            </div>
        </div>
    );
}
