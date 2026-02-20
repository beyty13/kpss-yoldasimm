import React, { useState, useEffect } from 'react';
import { LayoutDashboard, CalendarCheck, BarChart2, User, BookOpen, TrendingUp } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Planner from './components/Planner';
import QuestionTracker from './components/TrialTracker';
import Profile from './components/Profile';
import TopicList from './components/TopicList';
import KpssTypeSelector from './components/KpssTypeSelector';
import PomodoroTimer from './components/PomodoroTimer';
import Analytics from './components/Analytics';
import PracticeHub from './components/PracticeHub';
import { updateStreak, getKpssType, getTheme, setTheme as setThemeStore } from './lib/store';

const TABS = [
    { id: 'dashboard', label: 'Ana Sayfa', icon: LayoutDashboard },
    { id: 'planner', label: 'Görevler', icon: CalendarCheck },
    { id: 'topics', label: 'Konular', icon: BookOpen },
    { id: 'trials', label: 'Takip', icon: BarChart2 },
    { id: 'practice', label: 'Pratik', icon: TrendingUp },
    { id: 'profile', label: 'Profil', icon: User },
];

function NavButton({ tab, active, onClick }) {
    const Icon = tab.icon;
    return (
        <button onClick={onClick}
            className="flex flex-col items-center justify-center flex-1 py-2 relative group">
            {active && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
            )}
            <div className={`relative flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200
                ${active ? 'bg-primary/15 text-primary scale-105' : 'text-text-dim group-hover:text-text-muted group-hover:bg-surface'}`}>
                <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
            </div>
            <span className={`text-[9px] font-semibold mt-0.5 transition-colors ${active ? 'text-primary' : 'text-text-dim'}`}>
                {tab.label}
            </span>
        </button>
    );
}

export default function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [kpssType, setKpssType] = useState(null);
    const [loading, setLoading] = useState(true);
    const [trialsSubPage, setTrialsSubPage] = useState('tracker');
    const [showPomodoro, setShowPomodoro] = useState(false);

    useEffect(() => {
        updateStreak();
        const savedType = getKpssType();
        setKpssType(savedType);

        // Temayı yükle
        const savedTheme = getTheme();
        setThemeStore(savedTheme);

        setLoading(false);
    }, []);

    // Sekme değişince alt sayfaları sıfırla
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        setShowPomodoro(false);
    };

    const handleKpssTypeSelect = (type) => setKpssType(type);
    const handleChangeKpssType = () => setKpssType(null);

    if (loading) {
        return (
            <div className="min-h-screen bg-bg flex items-center justify-center">
                <div className="text-4xl animate-pulse-slow">🎯</div>
            </div>
        );
    }

    if (!kpssType) {
        return <KpssTypeSelector onSelect={handleKpssTypeSelect} />;
    }

    // Pomodoro overlay
    if (showPomodoro) {
        return (
            <div className="min-h-screen bg-bg font-sans">
                <div className="fixed top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0" />
                <div className="relative z-10 pb-20 min-h-screen overflow-y-auto">
                    {/* Geri butonu */}
                    <div className="px-4 pt-4">
                        <button onClick={() => setShowPomodoro(false)}
                            className="flex items-center gap-2 text-text-dim hover:text-primary text-sm font-semibold transition-colors">
                            ← Geri
                        </button>
                    </div>
                    <PomodoroTimer />
                </div>
            </div>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <Dashboard
                        kpssType={kpssType}
                        onChangeKpssType={handleChangeKpssType}
                        onOpenPomodoro={() => setShowPomodoro(true)}
                    />
                );
            case 'planner':
                return <Planner />;
            case 'topics':
                return <TopicList />;
            case 'trials':
                return trialsSubPage === 'analytics'
                    ? <Analytics kpssType={kpssType} onBack={() => setTrialsSubPage('tracker')} />
                    : <QuestionTracker kpssType={kpssType} onOpenAnalytics={() => setTrialsSubPage('analytics')} />;
            case 'practice':
                return <PracticeHub />;
            case 'profile':
                return <Profile />;
            default:
                return <Dashboard kpssType={kpssType} onChangeKpssType={handleChangeKpssType} onOpenPomodoro={() => setShowPomodoro(true)} />;
        }
    };

    return (
        <div className="min-h-screen bg-bg font-sans">
            <div className="fixed top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-0" />
            <div className="relative z-10 pb-20 min-h-screen overflow-y-auto">
                {renderContent()}
            </div>
            <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border/50">
                <div className="flex items-stretch px-1 max-w-md mx-auto">
                    {TABS.map(tab => (
                        <NavButton
                            key={tab.id}
                            tab={tab}
                            active={activeTab === tab.id}
                            onClick={() => handleTabChange(tab.id)}
                        />
                    ))}
                </div>
            </nav>
        </div>
    );
}
