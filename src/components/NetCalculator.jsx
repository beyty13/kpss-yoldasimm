import React, { useState, useEffect } from 'react';
import { Calculator, Save, History, Trash } from 'lucide-react';

export default function NetCalculator() {
    const [inputs, setInputs] = useState({
        gygkDogru: '',
        gygkYanlis: '',
        ebDogru: '',
        ebYanlis: ''
    });

    const [result, setResult] = useState(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const savedHistory = localStorage.getItem('kpss_net_history');
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        }
    }, []);

    const calculate = () => {
        const gygkD = parseFloat(inputs.gygkDogru) || 0;
        const gygkY = parseFloat(inputs.gygkYanlis) || 0;
        const ebD = parseFloat(inputs.ebDogru) || 0;
        const ebY = parseFloat(inputs.ebYanlis) || 0;

        const gygkNet = gygkD - (gygkY / 4);
        const ebNet = ebD - (ebY / 4);
        const totalNet = gygkNet + ebNet;

        const newResult = {
            date: new Date().toLocaleDateString('tr-TR'),
            gygkNet: gygkNet.toFixed(2),
            ebNet: ebNet.toFixed(2),
            total: totalNet.toFixed(2)
        };

        setResult(newResult);
    };

    const saveResult = () => {
        if (!result) return;
        const newHistory = [result, ...history];
        setHistory(newHistory);
        localStorage.setItem('kpss_net_history', JSON.stringify(newHistory));
        // Reset inputs maybe? Or keep them.
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem('kpss_net_history');
    }

    return (
        <div className="p-4 pb-24 space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-gray-800">Net Sihirbazı 🧙‍♂️</h1>
                <p className="text-gray-500">Deneme sonuçlarını hesapla ve kaydet.</p>
            </header>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                {/* GY-GK Section */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-3 border-b pb-2">Genel Yetenek - Genel Kültür</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-medium text-gray-500 ml-1">Doğru</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="w-full p-3 rounded-xl bg-green-50 border border-green-100 focus:ring-2 focus:ring-green-400 focus:outline-none"
                                value={inputs.gygkDogru}
                                onChange={(e) => setInputs({ ...inputs, gygkDogru: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-500 ml-1">Yanlış</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="w-full p-3 rounded-xl bg-red-50 border border-red-100 focus:ring-2 focus:ring-red-400 focus:outline-none"
                                value={inputs.gygkYanlis}
                                onChange={(e) => setInputs({ ...inputs, gygkYanlis: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                {/* Eğitim Bilimleri Section */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-3 border-b pb-2">Eğitim Bilimleri</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-medium text-gray-500 ml-1">Doğru</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="w-full p-3 rounded-xl bg-green-50 border border-green-100 focus:ring-2 focus:ring-green-400 focus:outline-none"
                                value={inputs.ebDogru}
                                onChange={(e) => setInputs({ ...inputs, ebDogru: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-500 ml-1">Yanlış</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="w-full p-3 rounded-xl bg-red-50 border border-red-100 focus:ring-2 focus:ring-red-400 focus:outline-none"
                                value={inputs.ebYanlis}
                                onChange={(e) => setInputs({ ...inputs, ebYanlis: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={calculate}
                    className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg shadow-green-200 active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                    <Calculator size={20} />
                    Hesapla
                </button>
            </div>

            {/* Result Card */}
            {result && (
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl animate-fade-in">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="opacity-80 text-sm">Toplam Net</p>
                            <h2 className="text-4xl font-bold">{result.total}</h2>
                        </div>
                        <button onClick={saveResult} className="bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors">
                            <Save size={20} />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 opacity-90 text-sm">
                        <div className="bg-white/10 p-2 rounded-lg">
                            <span className="block opacity-70">GY-GK</span>
                            <span className="font-mono font-bold text-lg">{result.gygkNet}</span>
                        </div>
                        <div className="bg-white/10 p-2 rounded-lg">
                            <span className="block opacity-70">Eğitim</span>
                            <span className="font-mono font-bold text-lg">{result.ebNet}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* History List */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-700 flex items-center gap-2">
                        <History size={18} />
                        Geçmiş Sonuçlar
                    </h3>
                    {history.length > 0 && (
                        <button onClick={clearHistory} className="text-xs text-red-400">Temizle</button>
                    )}
                </div>

                {history.length === 0 ? (
                    <p className="text-gray-400 text-sm italic">Henüz kaydedilmiş sonuç yok.</p>
                ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                        {history.map((h, i) => (
                            <div key={i} className="bg-white p-3 rounded-xl border border-gray-100 flex justify-between items-center text-sm">
                                <span className="text-gray-500">{h.date}</span>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-gray-800">{h.total} Net</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
