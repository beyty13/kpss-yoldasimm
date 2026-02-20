import React, { useState, useEffect } from 'react';
import {
    BookOpen, CheckCircle2, Circle, ChevronDown, ChevronUp,
    Search, RotateCcw, Trash2, Clock, Calendar,
    X, Check, Play, TrendingUp, UserPlus, Clipboard, Plus
} from 'lucide-react';
import HOCA_KONULARI_DEFAULT from '../lib/hocanin_konulari.json';

// ─── localStorage ─────────────────────────────────────────────────────────

const PROGRESS_KEY = 'kpss_topic_progress_v3';
const CUSTOM_HOCA_KEY = 'kpss_custom_hocalar';

function loadProgress() { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch { return {}; } }
function saveProgress(d) { localStorage.setItem(PROGRESS_KEY, JSON.stringify(d)); }
function loadCustomHocalar() { try { return JSON.parse(localStorage.getItem(CUSTOM_HOCA_KEY) || '{}'); } catch { return {}; } }
function saveCustomHocalar(d) { localStorage.setItem(CUSTOM_HOCA_KEY, JSON.stringify(d)); }

// ─── Yardımcılar ──────────────────────────────────────────────────────────

function fmtSure(min) {
    if (!min && min !== 0) return null;
    if (min >= 60) return `${Math.floor(min / 60)}s ${min % 60}dk`;
    return `${min}dk`;
}
function todayStr() { return new Date().toISOString().split('T')[0]; }
function fmtDate(str) {
    if (!str) return '';
    return new Date(str).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Renk paleti ──────────────────────────────────────────────────────────

const DERS_COLORS = {
    'Türkçe': { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', dot: '#60A5FA', emoji: '📝' },
    'Matematik': { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', dot: '#A78BFA', emoji: '🔢' },
    'Tarih': { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', dot: '#FCD34D', emoji: '🏛️' },
    'Coğrafya': { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', dot: '#4ADE80', emoji: '🗺️' },
    'Vatandaşlık': { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', dot: '#FB7185', emoji: '⚖️' },
    'Din Kültürü': { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', dot: '#FB923C', emoji: '🕌' },
    'Felsefe': { bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', text: 'text-indigo-400', dot: '#818CF8', emoji: '🧠' },
    'Özel': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', dot: '#22D3EE', emoji: '✨' },
};
function getColors(ders) { return DERS_COLORS[ders] || DERS_COLORS['Özel']; }

const DERS_SECENEKLERI = ['Türkçe', 'Matematik', 'Tarih', 'Coğrafya', 'Vatandaşlık', 'Din Kültürü', 'Felsefe', 'Diğer'];

// ─── Progress Ring ────────────────────────────────────────────────────────

function ProgressRing({ percent, size = 44, color = '#6C63FF' }) {
    const r = (size - 6) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percent / 100) * circ;
    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rotate-[-90deg]">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="5"
                strokeDasharray={circ} strokeDashoffset={offset}
                strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
        </svg>
    );
}

// ─── Tarih Seçim Modalı ───────────────────────────────────────────────────

function DatePickerModal({ topic, onConfirm, onCancel }) {
    const [date, setDate] = useState(todayStr());
    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={onCancel}>
            <div className="w-full max-w-sm bg-card border border-border rounded-3xl p-5 shadow-2xl animate-slide-up"
                onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-success/10 border border-success/30 rounded-xl flex items-center justify-center">
                            <CheckCircle2 size={16} className="text-success" />
                        </div>
                        <span className="font-bold text-text text-sm">Video Tamamlandı!</span>
                    </div>
                    <button onClick={onCancel} className="text-text-dim hover:text-text transition-colors">
                        <X size={18} />
                    </button>
                </div>

                <p className="text-xs text-text-muted mb-4 leading-relaxed bg-surface rounded-xl px-3 py-2 border border-border/50">
                    📹 {topic.baslik}
                </p>

                {topic.sure && (
                    <div className="flex items-center gap-2 mb-4 text-xs text-text-dim">
                        <Clock size={13} className="text-primary" />
                        <span>Video süresi: <strong className="text-primary">{fmtSure(topic.sure)}</strong></span>
                    </div>
                )}

                <div className="mb-5">
                    <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-2">
                        📅 İzleme Tarihi
                    </label>
                    <input type="date" className="input-field w-full text-sm"
                        value={date} max={todayStr()} onChange={e => setDate(e.target.value)} />
                    <p className="text-[10px] text-text-dim mt-1.5">Videoyu izlediğin tarihi seç.</p>
                </div>

                <div className="flex gap-2">
                    <button onClick={onCancel}
                        className="flex-1 py-3 rounded-xl border border-border/50 text-text-muted text-sm font-semibold hover:bg-surface transition-colors">
                        İptal
                    </button>
                    <button onClick={() => onConfirm(date)}
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-success to-primary text-white text-sm font-bold shadow-glow active:scale-95 transition-all">
                        ✓ Tamamlandı
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Özel Hoca Ekleme Modalı ──────────────────────────────────────────────

function OzelHocaModal({ onSave, onCancel }) {
    const [hoca, setHoca] = useState('');
    const [ders, setDers] = useState('');
    const [metin, setMetin] = useState('');
    const [step, setStep] = useState(1);

    const handleNext = () => {
        if (!ders.trim() || !hoca.trim()) return;
        setStep(2);
    };

    const parseLine = (s) => {
        const clean = s.replace(/^\d+[.\-)\s]+/, '').trim();
        const pipeIdx = clean.lastIndexOf('|');
        if (pipeIdx !== -1) {
            const baslik = clean.slice(0, pipeIdx).trim();
            const sureStr = clean.slice(pipeIdx + 1).trim();
            const sure = parseInt(sureStr);
            return { baslik, sure: isNaN(sure) ? null : sure };
        }
        return { baslik: clean, sure: null };
    };

    const parsedLines = metin
        .split('\n')
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(parseLine)
        .filter(k => k.baslik.length > 0);

    const handleSave = () => {
        if (parsedLines.length === 0) return;
        onSave({ hoca: hoca.trim(), ders: ders.trim(), konular: parsedLines });
    };

    const canNext = ders.trim().length > 0 && hoca.trim().length > 0;
    const colors = getColors(ders.trim() || 'Özel');

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={onCancel}>
            <div className="w-full max-w-sm bg-card border border-border rounded-3xl p-5 shadow-2xl animate-fade-in max-h-[85vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}>

                {/* Başlık */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/10 border border-primary/30 rounded-xl flex items-center justify-center">
                            <Plus size={15} className="text-primary" />
                        </div>
                        <span className="font-bold text-text text-sm">
                            {step === 1 ? 'Ders Bilgileri' : 'Video Listesi'}
                        </span>
                    </div>
                    <button onClick={onCancel} className="text-text-dim hover:text-text transition-colors">
                        <X size={18} />
                    </button>
                </div>

                {/* Adım göstergesi */}
                <div className="flex gap-2 mb-5">
                    {[1, 2].map(s => (
                        <div key={s} className={`flex-1 h-1 rounded-full transition-all ${s <= step ? 'bg-primary' : 'bg-border/50'}`} />
                    ))}
                </div>

                {step === 1 ? (
                    /* Adım 1: Ders + Hoca bilgileri — serbest metin */
                    <div className="space-y-4">
                        <div>
                            <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-2">
                                📚 Ders Adı
                            </label>
                            <input type="text" placeholder="Örn: Matematik, Tarih, Fizik..."
                                className="input-field w-full text-sm"
                                value={ders} onChange={e => setDers(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && document.getElementById('hoca-input')?.focus()}
                                autoFocus />
                        </div>
                        <div>
                            <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-2">
                                👨‍🏫 Öğretmen Adı
                            </label>
                            <input id="hoca-input" type="text" placeholder="Örn: Ahmet Hoca, Mehmet Yılmaz..."
                                className="input-field w-full text-sm"
                                value={hoca} onChange={e => setHoca(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleNext()} />
                        </div>
                        <button onClick={handleNext} disabled={!canNext}
                            className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${canNext ? 'btn-primary' : 'bg-surface text-text-dim cursor-not-allowed'}`}>
                            Devam Et →
                        </button>
                    </div>
                ) : (
                    /* Adım 2: Video listesi */
                    <div className="space-y-4">
                        {/* Özet */}
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${colors.bg} ${colors.border}`}>
                            <span>{colors.emoji}</span>
                            <span className={`text-xs font-bold ${colors.text}`}>{ders}</span>
                            <span className="text-text-dim text-[10px]">· {hoca}</span>
                        </div>

                        <div>
                            <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-2">
                                📋 Video / Konu Listesi
                            </label>
                            <div className="bg-surface/60 border border-border/40 rounded-xl px-3 py-2 mb-2 space-y-1">
                                <p className="text-[10px] text-text-dim font-semibold">Format:</p>
                                <p className="text-[10px] text-text-dim font-mono">Video Adı | süre(dk)</p>
                                <p className="text-[10px] text-text-dim font-mono">Ses Bilgisi - 1 | 26</p>
                                <p className="text-[10px] text-text-dim">Süre isteğe bağlı. YouTube'dan kopyalayabilirsin, numaralar otomatik temizlenir.</p>
                            </div>
                            <textarea
                                className="input-field w-full text-xs resize-none font-mono"
                                rows={9}
                                placeholder={"Ses Bilgisi - 1 | 26\nSes Bilgisi - 2 | 17\nYazım Kuralları - 1 | 45\n\nveya süresiz:\nSes Bilgisi - 1\nSes Bilgisi - 2"}
                                value={metin}
                                onChange={e => setMetin(e.target.value)}
                                autoFocus
                            />
                        </div>

                        {/* Canlı önizleme */}
                        {parsedLines.length > 0 && (
                            <div className="bg-surface/40 border border-border/30 rounded-xl p-3 max-h-32 overflow-y-auto">
                                <p className="text-[10px] text-text-dim font-semibold mb-1.5">👁 Önizleme ({parsedLines.length} video):</p>
                                {parsedLines.slice(0, 5).map((k, i) => (
                                    <div key={i} className="flex items-center justify-between text-[10px] py-0.5">
                                        <span className="text-text-muted truncate flex-1">{k.baslik}</span>
                                        {k.sure && <span className="text-primary ml-2 flex-shrink-0">{fmtSure(k.sure)}</span>}
                                    </div>
                                ))}
                                {parsedLines.length > 5 && (
                                    <p className="text-[10px] text-text-dim mt-1">+{parsedLines.length - 5} video daha...</p>
                                )}
                            </div>
                        )}

                        <div className="flex gap-2">
                            <button onClick={() => setStep(1)}
                                className="py-3 px-4 rounded-xl border border-border/50 text-text-muted text-sm font-semibold hover:bg-surface transition-colors">
                                ← Geri
                            </button>
                            <button onClick={handleSave}
                                disabled={parsedLines.length === 0}
                                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all
                  ${parsedLines.length > 0 ? 'btn-primary' : 'bg-surface text-text-dim cursor-not-allowed'}`}>
                                ✓ Kaydet ({parsedLines.length} video)
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ─── Video Satırı ─────────────────────────────────────────────────────────

function VideoRow({ topic, ders, progressEntry, onToggle, onDeleteCustom, isCustom, colors }) {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const done = !!progressEntry?.done;

    const handleCheck = (e) => {
        e.stopPropagation();
        if (done) {
            onToggle(ders, topic, false, null);
        } else {
            setShowDatePicker(true);
        }
    };

    return (
        <>
            <div className={`flex items-center gap-2.5 p-2.5 rounded-xl transition-all duration-200 group
        ${done ? `${colors.bg} border ${colors.border}` : 'hover:bg-surface/60'}`}>
                <button onClick={handleCheck}
                    className={`flex-shrink-0 transition-all duration-200 ${done ? colors.text : 'text-text-dim hover:text-text'}`}>
                    {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                </button>
                <div className="flex-1 min-w-0">
                    <p className={`text-xs leading-snug ${done ? `font-semibold ${colors.text}` : 'text-text-muted'}`}>
                        {topic.baslik}
                        {isCustom && <span className="ml-1 text-[9px] text-cyan-400">(özel)</span>}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        {topic.sure && (
                            <span className="flex items-center gap-1 text-[10px] text-text-dim">
                                <Clock size={9} />{fmtSure(topic.sure)}
                            </span>
                        )}
                        {done && progressEntry?.date && (
                            <span className="flex items-center gap-1 text-[10px] text-success">
                                <Calendar size={9} />{fmtDate(progressEntry.date)}
                            </span>
                        )}
                    </div>
                </div>
                {isCustom && (
                    <button onClick={e => { e.stopPropagation(); onDeleteCustom(ders, topic.baslik); }}
                        className="opacity-0 group-hover:opacity-100 text-text-dim hover:text-accent transition-all flex-shrink-0">
                        <Trash2 size={12} />
                    </button>
                )}
            </div>

            {showDatePicker && (
                <DatePickerModal
                    topic={topic}
                    onConfirm={(date) => { setShowDatePicker(false); onToggle(ders, topic, true, date); }}
                    onCancel={() => setShowDatePicker(false)}
                />
            )}
        </>
    );
}

// ─── Ders Kartı ───────────────────────────────────────────────────────────

function DersKarti({ ders, hoca, konular, progress, customTopics, onToggle, onReset, onAddSingleTopic, onDeleteCustom, onDeleteDers, isCustomHoca }) {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [search, setSearch] = useState('');
    const [showAdd, setShowAdd] = useState(false);
    const [newTopic, setNewTopic] = useState('');
    const [newSure, setNewSure] = useState('');

    const colors = getColors(ders);

    // Tüm konular: orijinal + özel (tek tek eklenenler)
    const customList = (customTopics[ders] || []).map(c =>
        typeof c === 'string' ? { baslik: c, sure: null } : c
    );
    const allTopics = [...konular, ...customList];

    const completedCount = allTopics.filter(t => progress[`${ders}__${t.baslik}`]?.done).length;
    const percent = allTopics.length > 0 ? Math.round((completedCount / allTopics.length) * 100) : 0;
    const totalSureDk = allTopics.reduce((s, t) => s + (t.sure || 0), 0);
    const completedSureDk = allTopics.filter(t => progress[`${ders}__${t.baslik}`]?.done).reduce((s, t) => s + (t.sure || 0), 0);

    const filtered = search
        ? allTopics.filter(t => t.baslik.toLowerCase().includes(search.toLowerCase()))
        : allTopics;

    // ✅ DÜZELTİLDİ: Toplu tamamla/kaldır
    const handleBulkComplete = (e) => {
        e.stopPropagation();
        allTopics.forEach(t => onToggle(ders, t, true, todayStr()));
    };
    const handleBulkClear = (e) => {
        e.stopPropagation();
        allTopics.forEach(t => onToggle(ders, t, false, null));
    };

    const handleAddSingle = () => {
        if (!newTopic.trim()) return;
        onAddSingleTopic(ders, { baslik: newTopic.trim(), sure: newSure ? parseInt(newSure) : null });
        setNewTopic(''); setNewSure(''); setShowAdd(false);
    };

    return (
        <div className={`card overflow-hidden border transition-all duration-300 ${expanded ? colors.border : 'border-border/50'}`}>
            {/* Başlık */}
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setExpanded(!expanded)}>
                <div className="flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                        <ProgressRing percent={percent} size={46} color={colors.dot} />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[9px] font-bold text-text">%{percent}</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <span>{colors.emoji}</span>
                            <p className={`font-bold text-sm ${colors.text}`}>{ders}</p>
                            {isCustomHoca && <span className="text-[9px] text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded-full">özel</span>}
                        </div>
                        <p className="text-[10px] text-text-dim mt-0.5">
                            {hoca && <span className="text-text-muted">👨‍🏫 {hoca} · </span>}
                            {completedCount}/{allTopics.length} video
                        </p>
                        {totalSureDk > 0 && (
                            <p className="text-[10px] text-text-dim flex items-center gap-1 mt-0.5">
                                <Clock size={9} />{fmtSure(completedSureDk)} / {fmtSure(totalSureDk)}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-14">
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${percent}%`, background: colors.dot }} />
                        </div>
                    </div>
                    {expanded ? <ChevronUp size={15} className="text-text-dim" /> : <ChevronDown size={15} className="text-text-dim" />}
                </div>
            </div>

            {/* Genişletilmiş */}
            {expanded && (
                <div className="px-4 pb-4 space-y-3 animate-slide-up">
                    <div className="h-px bg-border/50" />

                    {/* Arama + Sıfırla */}
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                            <input type="text" placeholder="Video ara..."
                                className="input-field w-full text-xs pl-8 py-2"
                                value={search} onChange={e => setSearch(e.target.value)}
                                onClick={e => e.stopPropagation()} />
                        </div>
                        <button onClick={e => { e.stopPropagation(); onReset(ders); }}
                            className="btn-ghost text-xs px-2.5 py-2 flex items-center gap-1">
                            <RotateCcw size={11} /> Sıfırla
                        </button>
                    </div>

                    {/* Toplu işlem */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <button onClick={handleBulkComplete}
                            className="text-[11px] text-success hover:text-success/80 font-semibold transition-colors active:scale-95">
                            ✓ Tümünü Tamamla
                        </button>
                        <span className="text-border">·</span>
                        <button onClick={handleBulkClear}
                            className="text-[11px] text-text-dim hover:text-text transition-colors active:scale-95">
                            Tümünü Kaldır
                        </button>
                        <span className="text-border">·</span>
                        {/* Dersi Sil — hem varsayılan hem özel */}
                        {!confirmDelete ? (
                            <button onClick={e => { e.stopPropagation(); setConfirmDelete(true); }}
                                className="text-[11px] text-accent/70 hover:text-accent transition-colors flex items-center gap-1">
                                <Trash2 size={11} /> Dersi Sil
                            </button>
                        ) : (
                            <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/30 rounded-lg px-2 py-1">
                                <span className="text-[10px] text-accent font-semibold">Emin misin?</span>
                                <button onClick={e => { e.stopPropagation(); onDeleteDers(); setConfirmDelete(false); }}
                                    className="text-[10px] text-accent font-bold hover:text-accent-light transition-colors">
                                    Evet
                                </button>
                                <span className="text-border text-[10px]">·</span>
                                <button onClick={e => { e.stopPropagation(); setConfirmDelete(false); }}
                                    className="text-[10px] text-text-dim hover:text-text transition-colors">
                                    Hayır
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Video listesi */}
                    <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
                        {filtered.length === 0 ? (
                            <p className="text-text-dim text-xs text-center py-4">Video bulunamadı.</p>
                        ) : filtered.map((topic, i) => {
                            const isCustom = customList.some(c => c.baslik === topic.baslik);
                            return (
                                <VideoRow
                                    key={i}
                                    topic={topic}
                                    ders={ders}
                                    progressEntry={progress[`${ders}__${topic.baslik}`]}
                                    onToggle={onToggle}
                                    onDeleteCustom={onDeleteCustom}
                                    isCustom={isCustom}
                                    colors={colors}
                                />
                            );
                        })}
                    </div>

                    {/* Tek konu ekle */}
                    {showAdd ? (
                        <div className="space-y-2 animate-slide-up">
                            <input type="text" placeholder="Video/konu adı..."
                                className="input-field w-full text-xs py-2"
                                value={newTopic} onChange={e => setNewTopic(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAddSingle()}
                                autoFocus onClick={e => e.stopPropagation()} />
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <Clock size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" />
                                    <input type="number" placeholder="Süre (dakika, isteğe bağlı)"
                                        className="input-field w-full text-xs py-2 pl-8"
                                        value={newSure} onChange={e => setNewSure(e.target.value)}
                                        onClick={e => e.stopPropagation()} />
                                </div>
                                <button onClick={e => { e.stopPropagation(); handleAddSingle(); }}
                                    className="w-9 h-9 flex items-center justify-center bg-success/20 border border-success/30 rounded-xl text-success hover:bg-success/30 transition-colors">
                                    <Check size={14} />
                                </button>
                                <button onClick={e => { e.stopPropagation(); setShowAdd(false); setNewTopic(''); setNewSure(''); }}
                                    className="w-9 h-9 flex items-center justify-center bg-surface border border-border/50 rounded-xl text-text-dim hover:text-text transition-colors">
                                    <X size={14} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button onClick={e => { e.stopPropagation(); setShowAdd(true); }}
                            className={`w-full py-2 rounded-xl border border-dashed text-xs font-semibold transition-all ${colors.border} ${colors.text} hover:opacity-80`}>
                            + Tek Video/Konu Ekle
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────

export default function TopicList() {
    const [progress, setProgress] = useState({});
    const [customHocalar, setCustomHocalar] = useState({});
    const [filterDers, setFilterDers] = useState('all');
    const [showOzelModal, setShowOzelModal] = useState(false);
    const [customTopics, setCustomTopics] = useState({});
    const [hiddenDersler, setHiddenDersler] = useState(
        () => JSON.parse(localStorage.getItem('kpss_hidden_dersler') || '[]')
    );

    const CUSTOM_SINGLE_KEY = 'kpss_custom_single_topics';
    function loadCustomSingle() { try { return JSON.parse(localStorage.getItem(CUSTOM_SINGLE_KEY) || '{}'); } catch { return {}; } }
    function saveCustomSingle(d) { localStorage.setItem(CUSTOM_SINGLE_KEY, JSON.stringify(d)); }

    useEffect(() => {
        setProgress(loadProgress());
        setCustomHocalar(loadCustomHocalar());
        setCustomTopics(loadCustomSingle());
    }, []);

    const persistProgress = (p) => { setProgress(p); saveProgress(p); };

    // Toggle: value=true → done+date, value=false → sil
    const handleToggle = (ders, topic, value, date) => {
        const key = `${ders}__${topic.baslik}`;
        const updated = { ...progress };
        if (value) updated[key] = { done: true, date: date || todayStr() };
        else delete updated[key];
        persistProgress(updated);
    };

    const handleReset = (ders) => {
        const info = HOCA_KONULARI_DEFAULT[ders];
        const customH = Object.values(customHocalar).filter(h => h.ders === ders);
        const singleC = (customTopics[ders] || []).map(c => typeof c === 'string' ? { baslik: c } : c);
        const allT = [
            ...(info?.konular || []),
            ...customH.flatMap(h => h.konular),
            ...singleC,
        ];
        const updated = { ...progress };
        allT.forEach(t => delete updated[`${ders}__${t.baslik}`]);
        persistProgress(updated);
    };

    // Özel hoca kaydet (modal'dan)
    const handleSaveOzelHoca = ({ hoca, ders, konular }) => {
        const key = `${ders}__${hoca}`;
        const updated = { ...customHocalar, [key]: { ders, hoca, konular } };
        setCustomHocalar(updated);
        saveCustomHocalar(updated);
        setShowOzelModal(false);
    };

    // Özel hocayı sil
    const handleDeleteHoca = (dersKey) => {
        // dersKey = ders adı (özel hoca kartı için unique key gerekiyor)
        // Burada ders+hoca key'i kullanıyoruz
        const updated = { ...customHocalar };
        // Hangi key'i silmeli? ders adına göre bul
        Object.keys(updated).forEach(k => {
            if (updated[k].ders === dersKey) delete updated[k];
        });
        setCustomHocalar(updated);
        saveCustomHocalar(updated);
    };

    // Tek konu ekle (mevcut derse)
    const handleAddSingleTopic = (ders, topicObj) => {
        const updated = { ...customTopics, [ders]: [...(customTopics[ders] || []), topicObj] };
        setCustomTopics(updated);
        saveCustomSingle(updated);
    };

    // Tek konu sil
    const handleDeleteSingleTopic = (ders, baslik) => {
        const updated = {
            ...customTopics,
            [ders]: (customTopics[ders] || []).filter(c => {
                const b = typeof c === 'string' ? c : c.baslik;
                return b !== baslik;
            })
        };
        setCustomTopics(updated);
        saveCustomSingle(updated);
        const p = { ...progress };
        delete p[`${ders}__${baslik}`];
        persistProgress(p);
    };

    // Tüm dersler: varsayılan (gizlenmemiş) + özel hocalar
    const allDefaultDersler = Object.keys(HOCA_KONULARI_DEFAULT);
    const defaultDersler = allDefaultDersler.filter(d => !hiddenDersler.includes(d));
    const ozelDersler = Object.values(customHocalar).map(h => ({ ...h, isCustom: true, cardKey: `${h.ders}__${h.hoca}` }));

    // İstatistikler (sadece görünen dersler)
    const allCards = [
        ...defaultDersler.map(d => ({
            ders: d,
            hoca: HOCA_KONULARI_DEFAULT[d].hoca,
            konular: HOCA_KONULARI_DEFAULT[d].konular,
            isCustom: false,
        })),
        ...ozelDersler,
    ];

    const totalVideos = allCards.reduce((s, c) => s + c.konular.length + (c.isCustom ? 0 : (customTopics[c.ders] || []).length), 0);
    const completedVideos = Object.values(progress).filter(v => v?.done).length;
    const overallPercent = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;

    const totalWatchedMin = allCards.reduce((s, card) =>
        s + card.konular.reduce((ss, t) =>
            ss + (progress[`${card.ders}__${t.baslik}`]?.done && t.sure ? t.sure : 0), 0), 0);

    const displayedDefault = filterDers === 'all' ? defaultDersler : defaultDersler.filter(d => d === filterDers);
    // Özel dersler filtresi: cardKey bazlı (filtre çubuğunda cardKey kullanılıyor)

    // Gizli dersleri geri getir
    const handleRestoreAll = () => {
        localStorage.removeItem('kpss_hidden_dersler');
        setHiddenDersler([]);
    };

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Header */}
            <div className="pt-2 flex items-start justify-between">
                <div>
                    <h1 className="text-xl font-bold text-text flex items-center gap-2">
                        <Play size={20} className="text-primary" />
                        Video Takip Listesi
                    </h1>
                    <p className="text-text-muted text-sm">Hoca videolarını takip et, tarih kaydet.</p>
                </div>
                {/* Ders Ekle */}
                <button onClick={() => setShowOzelModal(true)}
                    className="flex items-center gap-1.5 bg-primary/10 border border-primary/30 text-primary text-xs font-semibold px-3 py-2 rounded-xl hover:bg-primary/20 transition-colors active:scale-95 flex-shrink-0">
                    <Plus size={14} />
                    Ders Ekle
                </button>
            </div>

            {/* Genel İlerleme */}
            <div className="card p-4 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-text flex items-center gap-2">
                        <TrendingUp size={15} className="text-primary" /> Genel İlerleme
                    </span>
                    <span className="text-sm font-bold text-primary">{completedVideos}/{totalVideos}</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill bg-gradient-to-r from-primary to-success" style={{ width: `${overallPercent}%` }} />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                        <div className="text-lg font-bold text-primary">{overallPercent}%</div>
                        <div className="text-[10px] text-text-dim">Tamamlandı</div>
                    </div>
                    <div>
                        <div className="text-lg font-bold text-success">{completedVideos}</div>
                        <div className="text-[10px] text-text-dim">Video</div>
                    </div>
                    <div>
                        <div className="text-lg font-bold text-warning">{fmtSure(totalWatchedMin) || '0dk'}</div>
                        <div className="text-[10px] text-text-dim">İzlendi</div>
                    </div>
                </div>
            </div>

            {/* Ders Filtresi — varsayılan + özel dersler */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button onClick={() => setFilterDers('all')}
                    className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${filterDers === 'all' ? 'tab-active' : 'tab-inactive'}`}>
                    Tümü
                </button>
                {/* Varsayılan dersler */}
                {defaultDersler.map(d => {
                    const colors = getColors(d);
                    return (
                        <button key={d} onClick={() => setFilterDers(d)}
                            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                ${filterDers === d ? `${colors.bg} ${colors.text} border ${colors.border}` : 'tab-inactive'}`}>
                            {colors.emoji} {d}
                        </button>
                    );
                })}
                {/* Özel eklenen dersler */}
                {ozelDersler.map(h => {
                    const colors = getColors(h.ders);
                    const filterId = h.cardKey;
                    return (
                        <button key={filterId} onClick={() => setFilterDers(filterId)}
                            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                ${filterDers === filterId ? `${colors.bg} ${colors.text} border ${colors.border}` : 'tab-inactive'}`}>
                            {colors.emoji} {h.ders}
                            <span className="ml-1 text-[9px] opacity-60">({h.hoca.split(' ')[0]})</span>
                        </button>
                    );
                })}
            </div>

            {/* Varsayılan Ders Kartları */}
            <div className="space-y-3">
                {displayedDefault.map(ders => (
                    <DersKarti
                        key={ders}
                        ders={ders}
                        hoca={HOCA_KONULARI_DEFAULT[ders].hoca}
                        konular={HOCA_KONULARI_DEFAULT[ders].konular}
                        progress={progress}
                        customTopics={customTopics}
                        onToggle={handleToggle}
                        onReset={handleReset}
                        onAddSingleTopic={handleAddSingleTopic}
                        onDeleteCustom={handleDeleteSingleTopic}
                        onDeleteDers={() => {
                            const hidden = JSON.parse(localStorage.getItem('kpss_hidden_dersler') || '[]');
                            if (!hidden.includes(ders)) {
                                const updated = [...hidden, ders];
                                localStorage.setItem('kpss_hidden_dersler', JSON.stringify(updated));
                                setHiddenDersler(updated);
                            }
                        }}
                        isCustomHoca={false}
                    />
                ))}

                {/* Özel Ders Kartları — filtre cardKey veya 'all' */}
                {ozelDersler
                    .filter(h => filterDers === 'all' || filterDers === h.cardKey)
                    .map(h => (
                        <DersKarti
                            key={h.cardKey}
                            ders={h.ders}
                            hoca={h.hoca}
                            konular={h.konular}
                            progress={progress}
                            customTopics={{}}
                            onToggle={handleToggle}
                            onReset={handleReset}
                            onAddSingleTopic={handleAddSingleTopic}
                            onDeleteCustom={handleDeleteSingleTopic}
                            onDeleteDers={() => {
                                const updated = { ...customHocalar };
                                delete updated[h.cardKey];
                                setCustomHocalar(updated);
                                saveCustomHocalar(updated);
                            }}
                            isCustomHoca={true}
                        />
                    ))}

                {/* Gizlenen dersler varsa geri getir */}
                {hiddenDersler.length > 0 && (
                    <button onClick={handleRestoreAll}
                        className="w-full py-3 rounded-xl border border-dashed border-warning/40 text-warning/70 text-xs hover:border-warning hover:text-warning transition-all flex items-center justify-center gap-2">
                        <RotateCcw size={13} />
                        {hiddenDersler.length} ders gizlendi — Tümünü Geri Getir
                    </button>
                )}

                {/* Özel hoca yoksa davet */}
                {ozelDersler.length === 0 && hiddenDersler.length === 0 && (
                    <button onClick={() => setShowOzelModal(true)}
                        className="w-full py-4 rounded-2xl border-2 border-dashed border-primary/30 text-primary/60 text-sm hover:border-primary/60 hover:text-primary transition-all flex items-center justify-center gap-2">
                        <UserPlus size={16} />
                        Kendi hocanı ekle
                    </button>
                )}
            </div>

            {/* Özel Hoca Modalı */}
            {showOzelModal && (
                <OzelHocaModal
                    onSave={handleSaveOzelHoca}
                    onCancel={() => setShowOzelModal(false)}
                />
            )}
        </div>
    );
}
