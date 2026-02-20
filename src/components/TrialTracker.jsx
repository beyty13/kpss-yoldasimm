import React, { useState, useEffect } from 'react';
import {
    Plus, Trash2, Save, TrendingUp, BookOpen, X,
    ChevronDown, ChevronUp, BarChart2, Database, GitBranch
} from 'lucide-react';
import {
    getTrials, saveTrials,
    getQuestionBank, saveQuestionBank,
    getBranchTrials, saveBranchTrials,
    KPSS_EXAM_STRUCTURE, SUBJECTS, SUBJECT_COLORS,
    getKpssType
} from '../lib/store';

// ─── Yardımcı Bileşenler ───────────────────────────────────────────────────

function NetBadge({ value, size = 'md' }) {
    const num = parseFloat(value);
    const color = num >= 50 ? 'text-success border-success/30 bg-success/10'
        : num >= 30 ? 'text-warning border-warning/30 bg-warning/10'
            : 'text-accent border-accent/30 bg-accent/10';
    return (
        <span className={`font-bold border rounded-lg tabular-nums ${color} ${size === 'lg' ? 'text-xl px-3 py-1' : 'text-xs px-2 py-0.5'}`}>
            {num.toFixed(2)}
        </span>
    );
}

function NetLineChart({ data, colorClass = 'text-primary' }) {
    if (!data || data.length < 2) return null;
    const nets = data.map(t => parseFloat(t.totalNet || t.net || 0));
    const maxNet = Math.max(...nets, 1);
    const minNet = Math.min(...nets, 0);
    const range = maxNet - minNet || 1;
    const W = 200, H = 48;
    const points = nets.map((n, i) => {
        const x = (i / (nets.length - 1)) * W;
        const y = H - ((n - minNet) / range) * H;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="card p-4">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <TrendingUp size={14} className="text-primary" />
                    <span className="text-xs font-semibold text-text">Net Trendi</span>
                </div>
                <span className="text-[10px] text-text-dim">Son {nets.length} kayıt</span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-12" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="lineGrad2" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6C63FF" />
                        <stop offset="100%" stopColor="#FF6584" />
                    </linearGradient>
                </defs>
                <polyline points={points} fill="none" stroke="url(#lineGrad2)" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                {nets.map((n, i) => {
                    const x = (i / (nets.length - 1)) * W;
                    const y = H - ((n - minNet) / range) * H;
                    return <circle key={i} cx={x} cy={y} r="2.5" fill="#6C63FF" />;
                })}
            </svg>
            <div className="flex justify-between text-[10px] text-text-dim mt-1">
                <span>Min: {Math.min(...nets).toFixed(1)}</span>
                <span>Ort: {(nets.reduce((a, b) => a + b, 0) / nets.length).toFixed(1)}</span>
                <span>Max: {Math.max(...nets).toFixed(1)}</span>
            </div>
        </div>
    );
}

// ─── GENEL DENEME TAKİP ────────────────────────────────────────────────────

function DersInputRow({ ders, values, onChange }) {
    const d = parseInt(values?.dogru || 0);
    const y = parseInt(values?.yanlis || 0);
    const net = (d - y / 4).toFixed(2);
    return (
        <div className={`p-3 rounded-xl border ${ders.bg} ${ders.border}`}>
            <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold ${ders.color}`}>{ders.label}</span>
                <span className="text-[10px] text-text-dim">/{ders.total} soru</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
                <div>
                    <label className="text-[9px] text-text-dim uppercase block mb-1">✅ Doğru</label>
                    <input type="number" min="0" max={ders.total} placeholder="0"
                        className="input-field w-full text-sm text-center py-2"
                        value={values?.dogru || ''}
                        onChange={e => onChange('dogru', e.target.value)} />
                </div>
                <div>
                    <label className="text-[9px] text-text-dim uppercase block mb-1">❌ Yanlış</label>
                    <input type="number" min="0" max={ders.total} placeholder="0"
                        className="input-field w-full text-sm text-center py-2"
                        value={values?.yanlis || ''}
                        onChange={e => onChange('yanlis', e.target.value)} />
                </div>
                <div>
                    <label className="text-[9px] text-text-dim uppercase block mb-1">📊 Net</label>
                    <div className={`text-sm font-bold text-center py-2 rounded-xl border ${ders.bg} ${ders.border} ${ders.color}`}>
                        {net}
                    </div>
                </div>
            </div>
        </div>
    );
}

function GenelDeneme({ kpssType }) {
    const structure = KPSS_EXAM_STRUCTURE[kpssType] || KPSS_EXAM_STRUCTURE.lisans;
    const [trials, setTrials] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [trialName, setTrialName] = useState('');
    const [trialNote, setTrialNote] = useState('');
    const [dersValues, setDersValues] = useState({});
    const [expandedId, setExpandedId] = useState(null);
    // collapsible bölümler (EB gibi) için açık/kapalı state
    const [expandedSections, setExpandedSections] = useState({});

    useEffect(() => { setTrials(getTrials()); }, []);

    const handleDersChange = (sectionKey, dersKey, field, val) => {
        setDersValues(prev => ({
            ...prev,
            [`${sectionKey}_${dersKey}`]: { ...prev[`${sectionKey}_${dersKey}`], [field]: val }
        }));
    };

    const calcSectionNet = (section) => {
        return section.dersler.reduce((sum, ders) => {
            const v = dersValues[`${section.key}_${ders.key}`] || {};
            return sum + (parseInt(v.dogru || 0) - parseInt(v.yanlis || 0) / 4);
        }, 0);
    };

    const calcTotalNet = () => structure.sections.reduce((s, sec) => s + calcSectionNet(sec), 0);

    const saveTrial = () => {
        const sectionNets = {};
        structure.sections.forEach(sec => {
            sectionNets[sec.key + 'Net'] = calcSectionNet(sec).toFixed(2);
            sec.dersler.forEach(ders => {
                const v = dersValues[`${sec.key}_${ders.key}`] || {};
                sectionNets[`${sec.key}_${ders.key}_dogru`] = parseInt(v.dogru || 0);
                sectionNets[`${sec.key}_${ders.key}_yanlis`] = parseInt(v.yanlis || 0);
            });
        });

        const trial = {
            id: Date.now(),
            name: trialName || `Deneme #${trials.length + 1}`,
            date: new Date().toISOString(),
            note: trialNote.trim(),
            kpssType,
            ...sectionNets,
            totalNet: calcTotalNet().toFixed(2),
        };

        const updated = [trial, ...trials];
        setTrials(updated);
        saveTrials(updated);
        setShowForm(false);
        setTrialName('');
        setTrialNote('');
        setDersValues({});
    };

    const deleteTrial = (id) => {
        const updated = trials.filter(t => t.id !== id);
        setTrials(updated);
        saveTrials(updated);
    };

    const totalNet = calcTotalNet();

    return (
        <div className="space-y-4">
            {/* Özet */}
            {trials.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { label: 'Toplam', val: trials.length, color: 'text-primary' },
                        { label: 'Ort. Net', val: (trials.reduce((s, t) => s + parseFloat(t.totalNet), 0) / trials.length).toFixed(1), color: 'text-success' },
                        { label: 'En İyi', val: Math.max(...trials.map(t => parseFloat(t.totalNet))).toFixed(1), color: 'text-warning' },
                    ].map((s, i) => (
                        <div key={i} className="card p-3 text-center">
                            <div className={`text-xl font-bold ${s.color}`}>{s.val}</div>
                            <div className="text-[10px] text-text-dim mt-0.5">{s.label}</div>
                        </div>
                    ))}
                </div>
            )}

            <NetLineChart data={[...trials].reverse()} />

            {/* Ekle Butonu */}
            <button onClick={() => setShowForm(!showForm)}
                className={`w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold transition-all
          ${showForm ? 'border-accent text-accent' : 'border-primary/40 text-primary hover:border-primary'}`}>
                {showForm ? '✕ İptal' : '+ Yeni Deneme Ekle'}
            </button>

            {/* Form */}
            {showForm && (
                <div className="card p-4 space-y-4 animate-slide-up border-primary/30">
                    <input type="text" placeholder="Deneme adı (örn: TYT Deneme #5)"
                        className="input-field w-full text-sm"
                        value={trialName} onChange={e => setTrialName(e.target.value)} />

                    {structure.sections.map(section => {
                        const isCollapsible = !!section.collapsible;
                        const isOpen = expandedSections[section.key] ?? false;

                        if (isCollapsible) {
                            // Sadece checkbox satırı + açılınca detay
                            return (
                                <div key={section.key}>
                                    {/* Checkbox satırı */}
                                    <label className={`flex items-center justify-between px-3 py-2.5 rounded-xl border cursor-pointer transition-all
                                        ${isOpen ? `${section.bg} ${section.border}` : 'bg-surface/60 border-border/40 hover:border-border'}`}>
                                        <div className="flex items-center gap-2.5">
                                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0
                                                ${isOpen ? `${section.border} bg-success/20` : 'border-border/60'}`}
                                                onClick={() => setExpandedSections(p => ({ ...p, [section.key]: !isOpen }))}>
                                                {isOpen && <span className="text-success text-[10px] font-bold">✓</span>}
                                            </div>
                                            <span className={`text-sm font-semibold ${isOpen ? section.color : 'text-text-muted'}`}>
                                                {section.label}
                                            </span>
                                        </div>
                                        {isOpen && (
                                            <span className={`text-xs font-bold ${section.color}`}>
                                                Net: {calcSectionNet(section).toFixed(2)}
                                            </span>
                                        )}
                                    </label>

                                    {/* Açılınca detay */}
                                    {isOpen && (
                                        <div className={`mt-2 p-3 rounded-2xl border ${section.bg} ${section.border} space-y-2 animate-slide-up`}>
                                            {section.dersler.map(ders => (
                                                <DersInputRow
                                                    key={ders.key}
                                                    ders={ders}
                                                    values={dersValues[`${section.key}_${ders.key}`]}
                                                    onChange={(field, val) => handleDersChange(section.key, ders.key, field, val)}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        // Normal bölüm (GY, GK)
                        return (
                            <div key={section.key} className={`p-3 rounded-2xl border ${section.bg} ${section.border}`}>
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`text-sm font-bold ${section.color}`}>{section.label}</span>
                                    <span className={`text-xs font-bold ${section.color}`}>
                                        Net: {calcSectionNet(section).toFixed(2)}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    {section.dersler.map(ders => (
                                        <DersInputRow
                                            key={ders.key}
                                            ders={ders}
                                            values={dersValues[`${section.key}_${ders.key}`]}
                                            onChange={(field, val) => handleDersChange(section.key, ders.key, field, val)}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}

                    {/* Toplam Net Önizleme */}
                    <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                {structure.sections.map(sec => (
                                    <div key={sec.key} className="flex items-center gap-2 text-xs">
                                        <span className="text-text-dim">{sec.shortLabel}:</span>
                                        <span className={`font-semibold ${sec.color}`}>{calcSectionNet(sec).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="text-center">
                                <div className="text-[10px] text-text-dim mb-1">Toplam Net</div>
                                <NetBadge value={totalNet.toFixed(2)} size="lg" />
                            </div>
                        </div>
                    </div>

                    {/* Not Alanı */}
                    <div>
                        <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-1.5">
                            📝 Not (isteğe bağlı)
                        </label>
                        <textarea
                            className="input-field w-full text-xs resize-none"
                            rows={2}
                            placeholder="Bu denemeyle ilgili notlarını buraya yazabilirsin..."
                            value={trialNote}
                            onChange={e => setTrialNote(e.target.value)}
                        />
                    </div>

                    <button onClick={saveTrial} className="btn-primary w-full flex items-center justify-center gap-2">
                        <Save size={16} /> Kaydet
                    </button>
                </div>
            )}

            {/* Liste */}
            <div className="space-y-2">
                {trials.length === 0 ? (
                    <div className="text-center py-10">
                        <div className="text-4xl mb-2">📊</div>
                        <p className="text-text-muted text-sm">Henüz deneme kaydı yok.</p>
                    </div>
                ) : trials.map(trial => (
                    <div key={trial.id} className="card border-border/50 overflow-hidden">
                        <div className="flex items-center justify-between p-4 cursor-pointer"
                            onClick={() => setExpandedId(expandedId === trial.id ? null : trial.id)}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                    <BookOpen size={16} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-text">{trial.name}</p>
                                    <p className="text-[11px] text-text-dim">
                                        {new Date(trial.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <NetBadge value={trial.totalNet} />
                                {expandedId === trial.id ? <ChevronUp size={14} className="text-text-dim" /> : <ChevronDown size={14} className="text-text-dim" />}
                            </div>
                        </div>

                        {expandedId === trial.id && (
                            <div className="px-4 pb-4 space-y-3 animate-slide-up">
                                <div className="h-px bg-border/50" />
                                {structure.sections.map(sec => (
                                    <div key={sec.key} className={`p-3 rounded-xl border ${sec.bg} ${sec.border}`}>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className={`text-xs font-bold ${sec.color}`}>{sec.label}</span>
                                            <span className={`text-xs font-bold ${sec.color}`}>Net: {trial[sec.key + 'Net']}</span>
                                        </div>
                                        <div className="space-y-1">
                                            {sec.dersler.map(ders => {
                                                const d = trial[`${sec.key}_${ders.key}_dogru`] || 0;
                                                const y = trial[`${sec.key}_${ders.key}_yanlis`] || 0;
                                                const net = (d - y / 4).toFixed(2);
                                                return (
                                                    <div key={ders.key} className="flex items-center justify-between text-xs py-1 border-b border-border/20 last:border-0">
                                                        <span className={`font-medium ${ders.color}`}>{ders.label}</span>
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-success">D:{d}</span>
                                                            <span className="text-accent">Y:{y}</span>
                                                            <span className={`font-bold ${ders.color}`}>{net}</span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                                {/* Not göster */}
                                {trial.note && (
                                    <div className="bg-warning/10 border border-warning/30 rounded-xl px-3 py-2">
                                        <p className="text-[10px] text-warning font-semibold mb-1">📝 Not</p>
                                        <p className="text-xs text-text-muted leading-relaxed">{trial.note}</p>
                                    </div>
                                )}
                                <button onClick={() => deleteTrial(trial.id)}
                                    className="flex items-center gap-1.5 text-xs text-accent hover:text-accent-light transition-colors">
                                    <Trash2 size={14} /> Sil
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── SORU BANKASI TAKİP ────────────────────────────────────────────────────

function SoruBankasi() {
    const [entries, setEntries] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        subject: SUBJECTS[0], topic: '', dogru: '', yanlis: '', bos: '', note: '',
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => { setEntries(getQuestionBank()); }, []);

    const save = () => {
        if (!form.dogru && !form.yanlis && !form.bos) return;
        const entry = {
            id: Date.now(),
            ...form,
            dogru: parseInt(form.dogru || 0),
            yanlis: parseInt(form.yanlis || 0),
            bos: parseInt(form.bos || 0),
            net: (parseInt(form.dogru || 0) - parseInt(form.yanlis || 0) / 4).toFixed(2),
            total: parseInt(form.dogru || 0) + parseInt(form.yanlis || 0) + parseInt(form.bos || 0),
        };
        const updated = [entry, ...entries];
        setEntries(updated);
        saveQuestionBank(updated);
        setShowForm(false);
        setForm({ subject: SUBJECTS[0], topic: '', dogru: '', yanlis: '', bos: '', note: '', date: new Date().toISOString().split('T')[0] });
    };

    const deleteEntry = (id) => {
        const updated = entries.filter(e => e.id !== id);
        setEntries(updated);
        saveQuestionBank(updated);
    };

    // Ders bazlı özet
    const subjectSummary = SUBJECTS.map(sub => {
        const subEntries = entries.filter(e => e.subject === sub);
        if (subEntries.length === 0) return null;
        const totalD = subEntries.reduce((s, e) => s + e.dogru, 0);
        const totalY = subEntries.reduce((s, e) => s + e.yanlis, 0);
        const totalQ = subEntries.reduce((s, e) => s + e.total, 0);
        const avgNet = (totalD - totalY / 4).toFixed(1);
        return { subject: sub, totalD, totalY, totalQ, avgNet };
    }).filter(Boolean);

    const totalSolved = entries.reduce((s, e) => s + e.total, 0);

    return (
        <div className="space-y-4">
            {/* Özet */}
            {entries.length > 0 && (
                <>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="card p-3 text-center">
                            <div className="text-2xl font-bold text-primary">{totalSolved}</div>
                            <div className="text-[10px] text-text-dim">Toplam Soru</div>
                        </div>
                        <div className="card p-3 text-center">
                            <div className="text-2xl font-bold text-success">{entries.length}</div>
                            <div className="text-[10px] text-text-dim">Oturum</div>
                        </div>
                    </div>

                    {/* Ders bazlı özet */}
                    <div className="card p-4">
                        <h4 className="text-xs font-bold text-text mb-3 uppercase tracking-wider">Ders Bazlı Özet</h4>
                        <div className="space-y-2">
                            {subjectSummary.map(s => {
                                const colors = SUBJECT_COLORS[s.subject];
                                const pct = s.totalQ > 0 ? (s.totalD / s.totalQ) * 100 : 0;
                                return (
                                    <div key={s.subject}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={`text-xs font-semibold ${colors.text}`}>{s.subject}</span>
                                            <div className="flex items-center gap-2 text-[10px]">
                                                <span className="text-success">D:{s.totalD}</span>
                                                <span className="text-accent">Y:{s.totalY}</span>
                                                <span className={`font-bold ${colors.text}`}>{s.avgNet} net</span>
                                            </div>
                                        </div>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${pct}%`, background: colors.dot }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}

            {/* Ekle */}
            <button onClick={() => setShowForm(!showForm)}
                className={`w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold transition-all
          ${showForm ? 'border-accent text-accent' : 'border-primary/40 text-primary hover:border-primary'}`}>
                {showForm ? '✕ İptal' : '+ Soru Çözümü Ekle'}
            </button>

            {showForm && (
                <div className="card p-4 space-y-3 animate-slide-up border-primary/30">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-text-dim uppercase mb-1 block">Ders</label>
                            <select className="input-field w-full text-sm" value={form.subject}
                                onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}>
                                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] text-text-dim uppercase mb-1 block">Tarih</label>
                            <input type="date" className="input-field w-full text-sm" value={form.date}
                                onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] text-text-dim uppercase mb-1 block">Konu (isteğe bağlı)</label>
                        <input type="text" placeholder="Örn: Osmanlı Tarihi" className="input-field w-full text-sm"
                            value={form.topic} onChange={e => setForm(p => ({ ...p, topic: e.target.value }))} />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { key: 'dogru', label: '✅ Doğru', color: 'text-success' },
                            { key: 'yanlis', label: '❌ Yanlış', color: 'text-accent' },
                            { key: 'bos', label: '⬜ Boş', color: 'text-text-muted' },
                        ].map(f => (
                            <div key={f.key}>
                                <label className={`text-[10px] uppercase mb-1 block ${f.color}`}>{f.label}</label>
                                <input type="number" min="0" placeholder="0" className={`input-field w-full text-sm text-center ${f.color}`}
                                    value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between bg-surface rounded-xl px-4 py-2">
                        <span className="text-xs text-text-dim">Net:</span>
                        <span className="text-sm font-bold text-primary">
                            {(parseInt(form.dogru || 0) - parseInt(form.yanlis || 0) / 4).toFixed(2)}
                        </span>
                    </div>
                    {/* Not Alanı */}
                    <div>
                        <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-1.5">
                            📝 Not (isteğe bağlı)
                        </label>
                        <textarea
                            className="input-field w-full text-xs resize-none"
                            rows={2}
                            placeholder="Bu oturumla ilgili notlarını buraya yazabilirsin..."
                            value={form.note || ''}
                            onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
                        />
                    </div>
                    <button onClick={save} className="btn-primary w-full flex items-center justify-center gap-2">
                        <Save size={16} /> Kaydet
                    </button>
                </div>
            )}

            {/* Liste */}
            <div className="space-y-2">
                {entries.length === 0 ? (
                    <div className="text-center py-10">
                        <div className="text-4xl mb-2">📚</div>
                        <p className="text-text-muted text-sm">Henüz soru çözümü kaydı yok.</p>
                    </div>
                ) : entries.map(e => {
                    const colors = SUBJECT_COLORS[e.subject] || SUBJECT_COLORS['Matematik'];
                    return (
                        <div key={e.id} className="card p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors.bg}`}>
                                    <BookOpen size={16} className={colors.text} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs font-bold ${colors.text}`}>{e.subject}</span>
                                        {e.topic && <span className="text-[10px] text-text-dim">· {e.topic}</span>}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] mt-0.5 flex-wrap">
                                        <span className="text-success">D:{e.dogru}</span>
                                        <span className="text-accent">Y:{e.yanlis}</span>
                                        <span className="text-text-dim">B:{e.bos}</span>
                                        <span className="text-text-dim">· {new Date(e.date).toLocaleDateString('tr-TR')}</span>
                                        {e.note && <span className="text-warning">📝</span>}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-bold ${colors.text}`}>{e.net}</span>
                                <button onClick={() => deleteEntry(e.id)} className="text-text-dim hover:text-accent transition-colors">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── BRANŞ DENEME TAKİP ────────────────────────────────────────────────────

function BransDeneme() {
    const [trials, setTrials] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        name: '', subject: SUBJECTS[0], dogru: '', yanlis: '', bos: '', total: '', note: '',
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => { setTrials(getBranchTrials()); }, []);

    const save = () => {
        const d = parseInt(form.dogru || 0);
        const y = parseInt(form.yanlis || 0);
        const b = parseInt(form.bos || 0);
        const net = (d - y / 4).toFixed(2);
        const trial = {
            id: Date.now(),
            name: form.name || `${form.subject} Denemesi #${trials.length + 1}`,
            subject: form.subject,
            date: form.date,
            note: form.note.trim(),
            dogru: d, yanlis: y, bos: b,
            totalSoru: parseInt(form.total || (d + y + b)),
            net,
        };
        const updated = [trial, ...trials];
        setTrials(updated);
        saveBranchTrials(updated);
        setShowForm(false);
        setForm({ name: '', subject: SUBJECTS[0], dogru: '', yanlis: '', bos: '', total: '', note: '', date: new Date().toISOString().split('T')[0] });
    };

    const deleteTrial = (id) => {
        const updated = trials.filter(t => t.id !== id);
        setTrials(updated);
        saveBranchTrials(updated);
    };

    // Ders bazlı grupla
    const bySubject = SUBJECTS.map(sub => {
        const subTrials = trials.filter(t => t.subject === sub);
        if (subTrials.length === 0) return null;
        const avgNet = (subTrials.reduce((s, t) => s + parseFloat(t.net), 0) / subTrials.length).toFixed(1);
        const bestNet = Math.max(...subTrials.map(t => parseFloat(t.net))).toFixed(1);
        return { subject: sub, count: subTrials.length, avgNet, bestNet, trials: subTrials };
    }).filter(Boolean);

    return (
        <div className="space-y-4">
            {/* Ders bazlı özet */}
            {bySubject.length > 0 && (
                <div className="space-y-2">
                    {bySubject.map(s => {
                        const colors = SUBJECT_COLORS[s.subject];
                        return (
                            <div key={s.subject} className={`card p-3 border ${colors.border}`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors.bg}`}>
                                            <span className={`text-xs font-bold ${colors.text}`}>{s.count}</span>
                                        </div>
                                        <span className={`text-sm font-semibold ${colors.text}`}>{s.subject}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="text-center">
                                            <div className="text-text-dim">Ort.</div>
                                            <div className={`font-bold ${colors.text}`}>{s.avgNet}</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-text-dim">En İyi</div>
                                            <div className="font-bold text-warning">{s.bestNet}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <NetLineChart data={[...trials].reverse().map(t => ({ ...t, totalNet: t.net }))} />

            {/* Ekle */}
            <button onClick={() => setShowForm(!showForm)}
                className={`w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold transition-all
          ${showForm ? 'border-accent text-accent' : 'border-primary/40 text-primary hover:border-primary'}`}>
                {showForm ? '✕ İptal' : '+ Branş Denemesi Ekle'}
            </button>

            {showForm && (
                <div className="card p-4 space-y-3 animate-slide-up border-primary/30">
                    <input type="text" placeholder="Deneme adı (isteğe bağlı)"
                        className="input-field w-full text-sm" value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-text-dim uppercase mb-1 block">Ders</label>
                            <select className="input-field w-full text-sm" value={form.subject}
                                onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}>
                                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] text-text-dim uppercase mb-1 block">Tarih</label>
                            <input type="date" className="input-field w-full text-sm" value={form.date}
                                onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {[
                            { key: 'dogru', label: '✅ D', color: 'text-success' },
                            { key: 'yanlis', label: '❌ Y', color: 'text-accent' },
                            { key: 'bos', label: '⬜ B', color: 'text-text-muted' },
                            { key: 'total', label: '📋 Top.', color: 'text-info' },
                        ].map(f => (
                            <div key={f.key}>
                                <label className={`text-[9px] uppercase mb-1 block ${f.color}`}>{f.label}</label>
                                <input type="number" min="0" placeholder="0" className={`input-field w-full text-sm text-center ${f.color}`}
                                    value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between bg-surface rounded-xl px-4 py-2">
                        <span className="text-xs text-text-dim">Net:</span>
                        <span className="text-sm font-bold text-primary">
                            {(parseInt(form.dogru || 0) - parseInt(form.yanlis || 0) / 4).toFixed(2)}
                        </span>
                    </div>
                    {/* Not Alanı */}
                    <div>
                        <label className="text-[10px] text-text-dim uppercase tracking-wider font-semibold block mb-1.5">
                            📝 Not (isteğe bağlı)
                        </label>
                        <textarea
                            className="input-field w-full text-xs resize-none"
                            rows={2}
                            placeholder="Bu branş denemesiyle ilgili notlarını buraya yazabilirsin..."
                            value={form.note || ''}
                            onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
                        />
                    </div>
                    <button onClick={save} className="btn-primary w-full flex items-center justify-center gap-2">
                        <Save size={16} /> Kaydet
                    </button>
                </div>
            )}

            {/* Liste */}
            <div className="space-y-2">
                {trials.length === 0 ? (
                    <div className="text-center py-10">
                        <div className="text-4xl mb-2">🎯</div>
                        <p className="text-text-muted text-sm">Henüz branş denemesi kaydı yok.</p>
                    </div>
                ) : trials.map(t => {
                    const colors = SUBJECT_COLORS[t.subject] || SUBJECT_COLORS['Matematik'];
                    return (
                        <div key={t.id} className="card p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors.bg}`}>
                                    <GitBranch size={14} className={colors.text} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-text">{t.name}</p>
                                    <div className="flex items-center gap-2 text-[10px] mt-0.5 flex-wrap">
                                        <span className={colors.text}>{t.subject}</span>
                                        <span className="text-success">D:{t.dogru}</span>
                                        <span className="text-accent">Y:{t.yanlis}</span>
                                        <span className="text-text-dim">{new Date(t.date).toLocaleDateString('tr-TR')}</span>
                                        {t.note && <span className="text-warning">📝</span>}
                                    </div>
                                    {t.note && (
                                        <p className="text-[10px] text-text-dim mt-1 italic leading-relaxed line-clamp-1">{t.note}</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <NetBadge value={t.net} />
                                <button onClick={() => deleteTrial(t.id)} className="text-text-dim hover:text-accent transition-colors">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── ANA BILEŞEN ───────────────────────────────────────────────────────────

const TABS = [
    { id: 'genel', label: 'Genel Deneme', icon: BarChart2 },
    { id: 'soru', label: 'Soru Bankası', icon: Database },
    { id: 'brans', label: 'Branş Deneme', icon: GitBranch },
];

export default function QuestionTracker({ kpssType, onOpenAnalytics }) {
    const [activeTab, setActiveTab] = useState('genel');
    const resolvedType = kpssType || getKpssType() || 'lisans';

    const currentTab = TABS.find(t => t.id === activeTab);

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Header */}
            <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {activeTab !== 'genel' && (
                        <button
                            onClick={() => setActiveTab('genel')}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-muted hover:text-text hover:border-primary/50 transition-all flex-shrink-0"
                        >
                            <ChevronDown size={18} className="rotate-90" />
                        </button>
                    )}
                    <div>
                        <h1 className="text-xl font-bold text-text flex items-center gap-2">
                            <BarChart2 size={20} className="text-primary" />
                            {activeTab === 'genel' ? 'Soru & Deneme Takip' : currentTab?.label}
                        </h1>
                        <p className="text-text-muted text-sm">
                            {activeTab === 'genel' ? 'Tüm çalışmalarını kaydet ve analiz et.' : 'Ana sayfaya dönmek için ← oku kullan.'}
                        </p>
                    </div>
                </div>
                {/* Analiz butonu */}
                <button onClick={onOpenAnalytics}
                    className="flex items-center gap-1.5 bg-success/10 border border-success/30 text-success text-xs font-semibold px-3 py-2 rounded-xl hover:bg-success/20 transition-colors active:scale-95 flex-shrink-0">
                    <span className="text-sm">📊</span>
                    Analiz
                </button>
            </div>

            {/* Tab Seçici */}
            <div className="flex gap-1 bg-surface rounded-2xl p-1">
                {TABS.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl text-[10px] font-semibold transition-all duration-200
                ${activeTab === tab.id ? 'bg-primary text-white shadow-glow' : 'text-text-muted hover:text-text'}`}>
                            <Icon size={16} />
                            <span className="leading-tight text-center">{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* İçerik */}
            {activeTab === 'genel' && <GenelDeneme kpssType={resolvedType} />}
            {activeTab === 'soru' && <SoruBankasi />}
            {activeTab === 'brans' && <BransDeneme />}
        </div>
    );
}
