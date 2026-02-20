import React, { useState } from 'react';
import { Zap, MapPin, ArrowLeft, Brain, BarChart2 } from 'lucide-react';
import QuizEngine from './QuizEngine';
import GeoMapPractice from './GeoMapPractice';

const TOOLS = [
    {
        id: 'quiz',
        title: 'Quiz Alıştırma',
        desc: 'Tarih, Coğrafya, Vatandaşlık, Matematik, Türkçe soruları',
        emoji: '🧠',
        color: 'text-primary',
        bg: 'bg-primary/10',
        border: 'border-primary/30',
        tags: ['Tarih', 'GK', 'Matematik', 'Türkçe', 'EB'],
    },
    {
        id: 'map',
        title: 'Harita Alıştırması',
        desc: '81 il eşleştirme, dağlar, ovalar, ırmaklar, göller ve bölgeler',
        emoji: '🗺️',
        color: 'text-success',
        bg: 'bg-success/10',
        border: 'border-success/30',
        tags: ['81 İl', 'Dağlar', 'Ovalar', 'Akarsular', 'Göller', 'Bölgeler'],
    },
];

export default function PracticeHub() {
    const [activeView, setActiveView] = useState('home'); // home | quiz | map

    if (activeView === 'quiz') {
        return (
            <div className="p-4 pb-4 space-y-4 animate-fade-in">
                <button onClick={() => setActiveView('home')}
                    className="flex items-center gap-2 text-text-dim hover:text-primary text-sm font-semibold transition-colors">
                    <ArrowLeft size={15} /> Geri
                </button>
                <QuizEngine />
            </div>
        );
    }

    if (activeView === 'map') {
        return (
            <div className="p-4 pb-4 space-y-4 animate-fade-in">
                <button onClick={() => setActiveView('home')}
                    className="flex items-center gap-2 text-text-dim hover:text-primary text-sm font-semibold transition-colors">
                    <ArrowLeft size={15} /> Geri
                </button>
                <GeoMapPractice />
            </div>
        );
    }

    return (
        <div className="p-4 pb-4 space-y-5 animate-fade-in">
            {/* Header */}
            <div className="pt-2">
                <h1 className="text-xl font-bold text-text flex items-center gap-2">
                    <Zap size={20} className="text-primary" />
                    Alıştırma Merkezi
                </h1>
                <p className="text-text-muted text-sm">Quiz çöz, haritada keşfet — Modül 3</p>
            </div>

            {/* Banner */}
            <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30">
                <div className="absolute -right-6 -top-6 text-7xl opacity-10 select-none">🎯</div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Modül 3</p>
                <h2 className="text-base font-bold text-text mb-1">Test & Harita Sistemi</h2>
                <p className="text-xs text-text-muted leading-relaxed">
                    Sorularla pratik yap, Türkiye haritasında özgün alıştırmalarla coğrafyayı ve illeri
                    pekiştir.
                </p>
            </div>

            {/* Araçlar */}
            <div className="space-y-3">
                {TOOLS.map(tool => (
                    <button key={tool.id}
                        onClick={() => setActiveView(tool.id)}
                        className={`w-full card p-5 flex items-start gap-4 text-left hover:${tool.border} active:scale-[0.98] transition-all`}>
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 ${tool.bg} border ${tool.border}`}>
                            {tool.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className={`text-base font-bold ${tool.color}`}>{tool.title}</p>
                            <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{tool.desc}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                                {tool.tags.map(tag => (
                                    <span key={tag} className={`text-[9px] px-2 py-0.5 rounded-full border font-semibold ${tool.bg} ${tool.border} ${tool.color}`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <ArrowLeft size={16} className="text-text-dim rotate-180 flex-shrink-0 mt-1" />
                    </button>
                ))}
            </div>

            {/* İpuçları */}
            <div className="card p-4 space-y-2">
                <h3 className="text-xs font-bold text-text uppercase tracking-wider">💡 Nasıl Kullanılır?</h3>
                <div className="space-y-2">
                    {[
                        { emoji: '🧠', text: 'Quiz\'de ders seç, soru sayısını ayarla ve çözmeye başla.' },
                        { emoji: '🗺️', text: 'Harita modunda sorulan ilin üzerine tıkla, mesafeye göre puanlanırsın.' },
                        { emoji: '📊', text: 'Her derste başarın otomatik kaydedilir.' },
                        { emoji: '🏆', text: 'Yanlış yaptıklarına odaklan — zayıf alanlar analiz görünür.' },
                    ].map((tip, i) => (
                        <div key={i} className="flex items-start gap-2">
                            <span className="text-sm flex-shrink-0">{tip.emoji}</span>
                            <p className="text-xs text-text-muted leading-relaxed">{tip.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
