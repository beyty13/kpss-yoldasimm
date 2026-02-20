import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, Calendar, Filter, ChevronDown } from 'lucide-react';
import { getTasks, saveTasks, SUBJECT_COLORS, SUBJECTS } from '../lib/store';

const TASK_TYPES = [
    { id: 'daily', label: 'Günlük', emoji: '📅' },
    { id: 'weekly', label: 'Haftalık', emoji: '📆' },
    { id: 'monthly', label: 'Aylık', emoji: '🗓️' },
];

function TaskItem({ task, onToggle, onDelete }) {
    const colors = SUBJECT_COLORS[task.subject] || SUBJECT_COLORS['Matematik'];
    const [pressed, setPressed] = useState(false);

    const handleToggle = () => {
        setPressed(true);
        setTimeout(() => setPressed(false), 300);
        onToggle(task.id);
    };

    return (
        <div
            className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 ${task.completed
                ? 'bg-success/5 border-success/20 opacity-70'
                : 'bg-card border-border/50 hover:border-primary/30'
                } ${pressed ? 'scale-98' : ''}`}
        >
            <button
                onClick={handleToggle}
                className={`flex-shrink-0 transition-all duration-200 ${task.completed ? 'text-success' : 'text-text-dim hover:text-primary'}`}
            >
                {task.completed
                    ? <CheckCircle2 size={22} className="animate-bounce-in" />
                    : <Circle size={22} />
                }
            </button>

            <div className="flex-1 min-w-0">
                <p className={`font-medium text-sm leading-snug ${task.completed ? 'line-through text-text-dim' : 'text-text'}`}>
                    {task.title}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                        {task.subject}
                    </span>
                    <span className="text-[10px] text-text-dim">
                        {TASK_TYPES.find(t => t.id === task.type)?.emoji} {TASK_TYPES.find(t => t.id === task.type)?.label}
                    </span>
                </div>
            </div>

            <button
                onClick={() => onDelete(task.id)}
                className="flex-shrink-0 text-text-dim hover:text-accent transition-colors p-1"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}

export default function Planner() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
    const [selectedType, setSelectedType] = useState('daily');
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all'); // 'all' | 'active' | 'done'
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        setTasks(getTasks());
    }, []);

    const persistTasks = (newTasks) => {
        setTasks(newTasks);
        saveTasks(newTasks);
    };

    const addTask = () => {
        if (!newTask.trim()) return;
        const task = {
            id: Date.now(),
            title: newTask.trim(),
            subject: selectedSubject,
            type: selectedType,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null,
        };
        persistTasks([task, ...tasks]);
        setNewTask('');
        setShowForm(false);
    };

    const toggleTask = (id) => {
        persistTasks(tasks.map(t =>
            t.id === id
                ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
                : t
        ));
    };

    const deleteTask = (id) => {
        persistTasks(tasks.filter(t => t.id !== id));
    };

    const filteredTasks = tasks.filter(t => {
        const typeMatch = filterType === 'all' || t.type === filterType;
        const statusMatch = filterStatus === 'all' || (filterStatus === 'done' ? t.completed : !t.completed);
        return typeMatch && statusMatch;
    });

    const completedCount = tasks.filter(t => t.completed).length;
    const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between pt-2">
                <div>
                    <h1 className="text-xl font-bold text-text flex items-center gap-2">
                        <Calendar size={20} className="text-primary" />
                        Görev Yöneticisi
                    </h1>
                    <p className="text-text-muted text-sm">Çalışma planını oluştur ve takip et.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${showForm ? 'bg-accent text-white rotate-45' : 'bg-primary text-white shadow-glow'}`}
                >
                    <Plus size={20} />
                </button>
            </div>

            {/* Progress */}
            {tasks.length > 0 && (
                <div className="card p-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-text-muted font-medium">Genel İlerleme</span>
                        <span className="text-xs font-bold text-primary">
                            {completedCount}/{tasks.length} tamamlandı
                        </span>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-fill bg-gradient-to-r from-primary to-success"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Add Task Form */}
            {showForm && (
                <div className="card p-4 space-y-3 animate-slide-up border-primary/30">
                    <h3 className="text-sm font-semibold text-text">Yeni Görev Ekle</h3>

                    <input
                        type="text"
                        placeholder="Konu veya hedef gir... (örn: Osmanlı Tarihi - 2. Bölüm)"
                        className="input-field w-full text-sm"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        autoFocus
                    />

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[10px] text-text-dim uppercase tracking-wider mb-1 block">Ders</label>
                            <select
                                className="input-field w-full text-sm"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                            >
                                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] text-text-dim uppercase tracking-wider mb-1 block">Periyot</label>
                            <select
                                className="input-field w-full text-sm"
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                            >
                                {TASK_TYPES.map(t => <option key={t.id} value={t.id}>{t.emoji} {t.label}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={addTask}
                            className="btn-primary flex-1 text-sm py-2.5"
                        >
                            Görevi Ekle
                        </button>
                        <button
                            onClick={() => setShowForm(false)}
                            className="btn-ghost text-sm py-2.5 px-4"
                        >
                            İptal
                        </button>
                    </div>
                </div>
            )}

            {/* Filters */}
            <div className="space-y-2">
                {/* Type Filter */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    <button
                        onClick={() => setFilterType('all')}
                        className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${filterType === 'all' ? 'tab-active' : 'tab-inactive'}`}
                    >
                        Tümü ({tasks.length})
                    </button>
                    {TASK_TYPES.map(t => (
                        <button
                            key={t.id}
                            onClick={() => setFilterType(t.id)}
                            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${filterType === t.id ? 'tab-active' : 'tab-inactive'}`}
                        >
                            {t.emoji} {t.label}
                        </button>
                    ))}
                </div>

                {/* Status Filter */}
                <div className="flex gap-2">
                    {[
                        { id: 'all', label: 'Hepsi' },
                        { id: 'active', label: '⏳ Bekleyen' },
                        { id: 'done', label: '✅ Tamamlanan' },
                    ].map(s => (
                        <button
                            key={s.id}
                            onClick={() => setFilterStatus(s.id)}
                            className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${filterStatus === s.id ? 'bg-surface border border-primary/50 text-primary' : 'text-text-dim hover:text-text'}`}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Task List */}
            <div className="space-y-2">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-4xl mb-3">🚀</div>
                        <p className="text-text-muted text-sm">
                            {tasks.length === 0 ? 'Henüz görev yok. Hadi başlayalım!' : 'Bu filtreye uygun görev bulunamadı.'}
                        </p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
