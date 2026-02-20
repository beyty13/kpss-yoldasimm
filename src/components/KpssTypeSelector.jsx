import React, { useState } from 'react';
import { KPSS_TYPES, setKpssType } from '../lib/store';

export default function KpssTypeSelector({ onSelect }) {
    const [selected, setSelected] = useState(null);
    const [guest, setGuest] = useState(false);

    const handleConfirm = () => {
        if (!selected) return;
        setKpssType(selected);
        onSelect(selected);
    };

    const handleGuest = () => {
        // Misafir: Lisans varsayılan
        setKpssType('lisans');
        onSelect('lisans');
    };

    return (
        <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10 w-full max-w-sm">
                {/* Logo / Başlık */}
                <div className="text-center mb-8">
                    <div className="text-5xl mb-4">🎯</div>
                    <h1 className="text-2xl font-black text-text mb-1">
                        Yol Arkadaşım
                        <span className="text-gradient"> KPSS</span>
                    </h1>
                    <p className="text-text-muted text-sm">Hangi KPSS sınavına hazırlanıyorsun?</p>
                </div>

                {/* Seçenekler */}
                <div className="space-y-3 mb-6">
                    {Object.entries(KPSS_TYPES).map(([key, type]) => (
                        <button
                            key={key}
                            onClick={() => setSelected(key)}
                            className={`w-full p-4 rounded-2xl border-2 text-left transition-all duration-200 
                ${selected === key
                                    ? `bg-gradient-to-r ${type.color} ${type.borderColor} scale-[1.02]`
                                    : 'bg-card border-border/50 hover:border-border'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${selected === key ? type.bgColor : 'bg-surface'}`}>
                                    {type.emoji}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <span className={`font-bold text-base ${selected === key ? type.textColor : 'text-text'}`}>
                                            KPSS {type.label}
                                        </span>
                                        {selected === key && (
                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${type.bgColor} border ${type.borderColor}`}>
                                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                                    <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={type.textColor} />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-text-dim text-xs mt-0.5">{type.description}</p>
                                    <p className={`text-xs font-semibold mt-1 ${selected === key ? type.textColor : 'text-text-muted'}`}>
                                        📅 {type.dateLabel}
                                    </p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Onayla Butonu */}
                <button
                    onClick={handleConfirm}
                    disabled={!selected}
                    className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 mb-3
            ${selected
                            ? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow active:scale-95'
                            : 'bg-surface text-text-dim cursor-not-allowed'
                        }`}
                >
                    {selected ? `${KPSS_TYPES[selected].emoji} Devam Et` : 'Bir seçenek seç'}
                </button>

                {/* Misafir */}
                <button
                    onClick={handleGuest}
                    className="w-full py-3 rounded-2xl text-text-muted text-sm hover:text-text transition-colors text-center"
                >
                    Misafir olarak devam et →
                </button>
            </div>
        </div>
    );
}
