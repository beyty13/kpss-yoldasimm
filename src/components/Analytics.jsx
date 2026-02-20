import React, { useState, useEffect } from 'react';
import {
    TrendingUp, TrendingDown, Target, Award, BarChart2,
    ChevronDown, ChevronUp, Minus, AlertCircle, CheckCircle2, Zap
} from 'lucide-react';
import {
    getTrials, getBranchTrials, getQuestionBank,
    KPSS_EXAM_STRUCTURE, SUBJECTS, SUBJECT_COLORS, getKpssType
} from '../lib/store';

// ─── Yardımcılar ──────────────────────────────────────────────────────────────
function avg(arr) { return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0; }
function fmtNet(n) { return parseFloat(n).toFixed(2); }

// ─── Mini Trend Grafik ────────────────────────────────────────────────────────
function SparkLine({ values, color = '#6C63FF', height = 36 }) {
    if (!values || values.length < 2) return null;
    const W = 120, H = height;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const pts = values.map((v, i) => {
        const x = (i / (values.length - 1)) * W;
        const y = H - ((v - min) / range) * (H - 4) - 2;
        return `${x},${y}`;
    }).join(' ');
    const last = values[values.length - 1];
    const prev = values[values.length - 2];
    const trend = last > prev ? 'up' : last < prev ? 'down' : 'flat';
    return (
        <div className="flex items-center gap-2">
            <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="overflow-visible">
                <polyline points={pts} fill="none" stroke={color} strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
                {values.map((v, i) => {
                    const x = (i / (values.length - 1)) * W;
                    const y = H - ((v - min) / range) * (H - 4) - 2;
                    return <circle key={i} cx={x} cy={y} r="2.5" fill={color} />;
                })}
            </svg>
            {trend === 'up' && <TrendingUp size={14} className="text-success flex-shrink-0" />}
            {trend === 'down' && <TrendingDown size={14} className="text-accent flex-shrink-0" />}
            {trend === 'flat' && <Minus size={14} className="text-text-dim flex-shrink-0" />}
        </div>
    );
}

// ─── Hedef Net Kartı ──────────────────────────────────────────────────────────
function HedefNetKarti({ trials, kpssType }) {
    const HEDEF_KEY = 'kpss_hedef_net';
    const [hedef, setHedef] = useState(() => {
        try { return JSON.parse(localStorage.getItem(HEDEF_KEY) || '{}'); } catch { return {}; }
    });
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState({});

    const structure = KPSS_EXAM_STRUCTURE[kpssType] || KPSS_EXAM_STRUCTURE.lisans;
    const sections = structure.sections;

    const lastTrial = trials[0];
    const avgNet = trials.length > 0
        ? avg(trials.map(t => parseFloat(t.totalNet || 0)))
        : 0;

    const saveHedef = () => {
        const updated = { ...hedef, ...draft };
        setHedef(updated);
        localStorage.setItem(HEDEF_KEY, JSON.stringify(updated));
        setEditing(false);
    };

    return (
        <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-text flex items-center gap-2">
                    <Target size={15} className="text-primary" />
                    Hedef Net Takibi
                </h3>
                <button onClick={() => { setEditing(p => !p); setDraft(hedef); }}
                    className="text-[10px] text-primary font-semibold hover:text-primary/80 transition-colors">
                    {editing ? 'İptal' : '✏️ Hedef Belirle'}
                </button>
            </div>

            {/* Genel hedef */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-text-dim">Toplam Net</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-text-dim">Ort: <strong className="text-text">{fmtNet(avgNet)}</strong></span>
                        {hedef.total && (
                            <span className="text-xs text-text-dim">/ Hedef: <strong className="text-primary">{hedef.total}</strong></span>
                        )}
                    </div>
                </div>
                {hedef.total && (
                    <>
                        <div className="progress-bar mb-1">
                            <div className="progress-fill bg-gradient-to-r from-primary to-success"
                                style={{ width: `${Math.min((avgNet / parseFloat(hedef.total)) * 100, 100)}%` }} />
                        </div>
                        <div className="flex justify-between text-[10px] text-text-dim">
                            <span>{fmtNet(avgNet)} net</span>
                            <span className={avgNet >= parseFloat(hedef.total) ? 'text-success font-bold' : 'text-accent'}>
                                {avgNet >= parseFloat(hedef.total)
                                    ? '🎯 Hedefe ulaştın!'
                                    : `${fmtNet(parseFloat(hedef.total) - avgNet)} net eksik`}
                            </span>
                        </div>
                    </>
                )}
                {editing && (
                    <input type="number" placeholder="Hedef toplam net (örn: 70)"
                        className="input-field w-full text-sm mt-2"
                        defaultValue={hedef.total || ''}
                        onChange={e => setDraft(p => ({ ...p, total: e.target.value }))} />
                )}
            </div>

            {/* Bölüm bazlı hedefler */}
            <div className="space-y-2">
                {sections.map(sec => {
                    const secNets = trials.map(t => parseFloat(t[sec.key + 'Net'] || 0)).filter(n => !isNaN(n));
                    const secAvg = avg(secNets);
                    const secHedef = parseFloat(hedef[sec.key] || 0);
                    const pct = secHedef > 0 ? Math.min((secAvg / secHedef) * 100, 100) : 0;
                    return (
                        <div key={sec.key}>
                            <div className="flex items-center justify-between mb-1">
                                <span className={`text-xs font-semibold ${sec.color}`}>{sec.label}</span>
                                <div className="flex items-center gap-2 text-[10px]">
                                    <span className="text-text-dim">Ort: <strong className="text-text">{fmtNet(secAvg)}</strong></span>
                                    {secHedef > 0 && <span className="text-text-dim">/ <strong className={sec.color}>{secHedef}</strong></span>}
                                </div>
                            </div>
                            {secHedef > 0 && (
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${pct}%`, background: sec.dot || '#6C63FF' }} />
                                </div>
                            )}
                            {editing && (
                                <input type="number" placeholder={`${sec.shortLabel} hedef net`}
                                    className="input-field w-full text-xs py-1.5 mt-1"
                                    defaultValue={hedef[sec.key] || ''}
                                    onChange={e => setDraft(p => ({ ...p, [sec.key]: e.target.value }))} />
                            )}
                        </div>
                    );
                })}
            </div>

            {editing && (
                <button onClick={saveHedef} className="btn-primary w-full text-sm py-2.5">
                    💾 Hedefleri Kaydet
                </button>
            )}
        </div>
    );
}

// ─── Ders Analiz Kartı ────────────────────────────────────────────────────────
function DersAnalizKarti({ subject, entries }) {
    const colors = SUBJECT_COLORS[subject] || SUBJECT_COLORS['Matematik'];
    const nets = entries.map(e => parseFloat(e.net || 0));
    const avgN = avg(nets);
    const best = Math.max(...nets, 0);
    const totalQ = entries.reduce((s, e) => s + (e.total || 0), 0);
    const totalD = entries.reduce((s, e) => s + (e.dogru || 0), 0);
    const accuracy = totalQ > 0 ? ((totalD / totalQ) * 100).toFixed(0) : 0;

    const level = avgN >= 8 ? { label: 'Güçlü', color: 'text-success', icon: '💪' }
        : avgN >= 5 ? { label: 'Orta', color: 'text-warning', icon: '📈' }
            : { label: 'Zayıf', color: 'text-accent', icon: '⚠️' };

    return (
        <div className={`card p-3 border ${colors.border}`}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors.bg}`}>
                        <span className="text-sm">{level.icon}</span>
                    </div>
                    <div>
                        <span className={`text-xs font-bold ${colors.text}`}>{subject}</span>
                        <span className={`ml-2 text-[9px] font-semibold ${level.color}`}>{level.label}</span>
                    </div>
                </div>
                <SparkLine values={nets.slice(-6)} color={colors.dot} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                    <div className={`text-sm font-bold ${colors.text}`}>{fmtNet(avgN)}</div>
                    <div className="text-[9px] text-text-dim">Ort. Net</div>
                </div>
                <div>
                    <div className="text-sm font-bold text-success">{fmtNet(best)}</div>
                    <div className="text-[9px] text-text-dim">En İyi</div>
                </div>
                <div>
                    <div className="text-sm font-bold text-warning">%{accuracy}</div>
                    <div className="text-[9px] text-text-dim">İsabet</div>
                </div>
            </div>
        </div>
    );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────
export default function Analytics({ kpssType, onBack }) {
    const [trials, setTrials] = useState([]);
    const [branchTrials, setBranchTrials] = useState([]);
    const [qBank, setQBank] = useState([]);
    const [activeSection, setActiveSection] = useState('genel');
    const resolvedType = kpssType || getKpssType() || 'lisans';

    useEffect(() => {
        setTrials(getTrials());
        setBranchTrials(getBranchTrials());
        setQBank(getQuestionBank());
    }, []);

    const structure = KPSS_EXAM_STRUCTURE[resolvedType] || KPSS_EXAM_STRUCTURE.lisans;

    // Genel deneme istatistikleri
    const totalNets = trials.map(t => parseFloat(t.totalNet || 0));
    const avgTotalNet = avg(totalNets);
    const bestNet = Math.max(...totalNets, 0);
    const lastNet = totalNets[0] || 0;
    const trend = totalNets.length >= 2 ? lastNet - totalNets[1] : 0;

    // Soru bankası ders analizi
    const qBankBySubject = SUBJECTS.map(sub => {
        const entries = qBank.filter(e => e.subject === sub);
        return entries.length > 0 ? { subject: sub, entries } : null;
    }).filter(Boolean);

    // Zayıf/Güçlü alanlar
    const subjectAnalysis = qBankBySubject.map(({ subject, entries }) => {
        const nets = entries.map(e => parseFloat(e.net || 0));
        return { subject, avgNet: avg(nets), count: entries.length };
    }).sort((a, b) => a.avgNet - b.avgNet);

    const weak = subjectAnalysis.filter(s => s.avgNet < 5);
    const strong = subjectAnalysis.filter(s => s.avgNet >= 8);

    const SECTIONS = [
        { id: 'genel', label: 'Genel' },
        { id: 'ders', label: 'Ders Analizi' },
        { id: 'hedef', label: 'Hedef Net' },
    ];

    if (trials.length === 0 && qBank.length === 0 && branchTrials.length === 0) {
        return (
            <div className="p-4 pb-4 space-y-4 animate-fade-in">
                <div className="pt-2">
                    <h1 className="text-xl font-bold text-text flex items-center gap-2">
                        <BarChart2 size={20} className="text-primary" />
                        Analiz & Hedefler
                    </h1>
                </div>
                <div className="text-center py-16">
                    <div className="text-5xl mb-4">📊</div>
                    <p className="text-text-muted text-sm font-semibold">Henüz yeterli veri yok</p>
                    <p className="text-text-dim text-xs mt-2 leading-relaxed">
                        Deneme ve soru çözümü kayıtları eklendikçe<br />burada detaylı analizler görünecek.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Header */}
            <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {onBack && (
                        <button onClick={onBack}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-muted hover:text-text hover:border-primary/50 transition-all flex-shrink-0">
                            ←
                        </button>
                    )}
                    <div>
                        <h1 className="text-xl font-bold text-text flex items-center gap-2">
                            <BarChart2 size={20} className="text-primary" />
                            Analiz &amp; Hedefler
                        </h1>
                        <p className="text-text-muted text-sm">Performansını takip et, hedefine ulaş.</p>
                    </div>
                </div>
            </div>

            {/* Sekme */}
            <div className="flex gap-2">
                {SECTIONS.map(s => (
                    <button key={s.id} onClick={() => setActiveSection(s.id)}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all
                            ${activeSection === s.id ? 'tab-active border-primary/40' : 'tab-inactive border-transparent'}`}>
                        {s.label}
                    </button>
                ))}
            </div>

            {/* ── GENEL ── */}
            {activeSection === 'genel' && (
                <div className="space-y-4">
                    {/* Özet kartlar */}
                    {trials.length > 0 && (
                        <>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="card p-4 text-center">
                                    <div className="text-2xl font-bold text-primary">{fmtNet(avgTotalNet)}</div>
                                    <div className="text-[10px] text-text-dim mt-0.5">Ortalama Net</div>
                                </div>
                                <div className="card p-4 text-center">
                                    <div className="text-2xl font-bold text-warning">{fmtNet(bestNet)}</div>
                                    <div className="text-[10px] text-text-dim mt-0.5">En İyi Net</div>
                                </div>
                            </div>

                            {/* Son deneme trendi */}
                            <div className="card p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-text uppercase tracking-wider">Net Trendi</span>
                                    <span className={`text-xs font-bold flex items-center gap-1 ${trend > 0 ? 'text-success' : trend < 0 ? 'text-accent' : 'text-text-dim'}`}>
                                        {trend > 0 ? <TrendingUp size={12} /> : trend < 0 ? <TrendingDown size={12} /> : <Minus size={12} />}
                                        {trend > 0 ? '+' : ''}{fmtNet(trend)}
                                    </span>
                                </div>
                                <SparkLine values={[...totalNets].reverse()} color="#6C63FF" height={48} />
                                <div className="flex justify-between text-[10px] text-text-dim mt-2">
                                    <span>İlk: {fmtNet(totalNets[totalNets.length - 1] || 0)}</span>
                                    <span>Son: {fmtNet(lastNet)}</span>
                                </div>
                            </div>

                            {/* Bölüm bazlı ortalama */}
                            <div className="card p-4 space-y-3">
                                <h4 className="text-xs font-bold text-text uppercase tracking-wider">Bölüm Ortalamaları</h4>
                                {structure.sections.map(sec => {
                                    const secNets = trials.map(t => parseFloat(t[sec.key + 'Net'] || 0));
                                    const secAvg = avg(secNets);
                                    const pct = Math.min((secAvg / (sec.total * 0.8)) * 100, 100);
                                    return (
                                        <div key={sec.key}>
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-xs font-semibold ${sec.color}`}>{sec.label}</span>
                                                <div className="flex items-center gap-2">
                                                    <SparkLine values={trials.map(t => parseFloat(t[sec.key + 'Net'] || 0)).reverse()} color={sec.dot || '#6C63FF'} height={24} />
                                                    <span className={`text-xs font-bold ${sec.color}`}>{fmtNet(secAvg)}</span>
                                                </div>
                                            </div>
                                            <div className="progress-bar">
                                                <div className="progress-fill" style={{ width: `${pct}%`, background: sec.dot || '#6C63FF' }} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Zayıf / Güçlü alanlar */}
                    {(weak.length > 0 || strong.length > 0) && (
                        <div className="space-y-2">
                            {weak.length > 0 && (
                                <div className="card p-4 border-accent/30">
                                    <h4 className="text-xs font-bold text-accent flex items-center gap-2 mb-3">
                                        <AlertCircle size={13} /> Zayıf Alanlar — Odaklan!
                                    </h4>
                                    <div className="space-y-1.5">
                                        {weak.map(s => {
                                            const c = SUBJECT_COLORS[s.subject];
                                            return (
                                                <div key={s.subject} className="flex items-center justify-between">
                                                    <span className={`text-xs font-semibold ${c.text}`}>{s.subject}</span>
                                                    <span className="text-xs text-accent font-bold">{fmtNet(s.avgNet)} net</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                            {strong.length > 0 && (
                                <div className="card p-4 border-success/30">
                                    <h4 className="text-xs font-bold text-success flex items-center gap-2 mb-3">
                                        <CheckCircle2 size={13} /> Güçlü Alanlar — Sürdür!
                                    </h4>
                                    <div className="space-y-1.5">
                                        {strong.map(s => {
                                            const c = SUBJECT_COLORS[s.subject];
                                            return (
                                                <div key={s.subject} className="flex items-center justify-between">
                                                    <span className={`text-xs font-semibold ${c.text}`}>{s.subject}</span>
                                                    <span className="text-xs text-success font-bold">{fmtNet(s.avgNet)} net</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* ── DERS ANALİZİ ── */}
            {activeSection === 'ders' && (
                <div className="space-y-3">
                    {qBankBySubject.length === 0 ? (
                        <div className="text-center py-10">
                            <div className="text-4xl mb-2">📚</div>
                            <p className="text-text-muted text-sm">Soru bankasına kayıt ekle</p>
                            <p className="text-text-dim text-xs mt-1">Ders bazlı analiz burada görünecek.</p>
                        </div>
                    ) : (
                        qBankBySubject.map(({ subject, entries }) => (
                            <DersAnalizKarti key={subject} subject={subject} entries={entries} />
                        ))
                    )}
                </div>
            )}

            {/* ── HEDEF NET ── */}
            {activeSection === 'hedef' && (
                <HedefNetKarti trials={trials} kpssType={resolvedType} />
            )}
        </div>
    );
}
