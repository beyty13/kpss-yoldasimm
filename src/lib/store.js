// Merkezi LocalStorage veri yönetimi - v3

export const STORAGE_KEYS = {
    TASKS: 'kpss_tasks_v2',
    TRIALS: 'kpss_trials_v3',
    QUESTION_BANK: 'kpss_question_bank_v1',
    BRANCH_TRIALS: 'kpss_branch_trials_v1',
    STREAK: 'kpss_streak',
    LAST_LOGIN: 'kpss_last_login',
    USER_NAME: 'kpss_user_name',
    KPSS_TYPE: 'kpss_type', // 'lisans' | 'onlisans' | 'ortaogretim'
    TOPIC_PROGRESS: 'kpss_topic_progress_v1',
    THEME: 'kpss_theme', // 'midnight' | 'soft' | 'nature' | 'slate'
};

// --- KPSS Türleri ---
export const KPSS_TYPES = {
    lisans: {
        label: 'Lisans',
        emoji: '🎓',
        date: new Date('2026-09-06T10:00:00'),
        dateLabel: '6 Eylül 2026',
        color: 'from-primary/30 to-primary/10',
        borderColor: 'border-primary/40',
        textColor: 'text-primary',
        bgColor: 'bg-primary/10',
        description: '4 Yıllık Lisans Mezunları',
    },
    onlisans: {
        label: 'Önlisans',
        emoji: '📘',
        date: new Date('2026-10-04T10:00:00'),
        dateLabel: '4 Ekim 2026',
        color: 'from-info/30 to-info/10',
        borderColor: 'border-info/40',
        textColor: 'text-info',
        bgColor: 'bg-info/10',
        description: '2 Yıllık Önlisans Mezunları',
    },
    ortaogretim: {
        label: 'Ortaöğretim',
        emoji: '🏫',
        date: new Date('2026-10-25T10:00:00'),
        dateLabel: '25 Ekim 2026',
        color: 'from-success/30 to-success/10',
        borderColor: 'border-success/40',
        textColor: 'text-success',
        bgColor: 'bg-success/10',
        description: 'Lise Mezunları',
    },
};

// --- Generic Helpers ---
export function getItem(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch {
        return defaultValue;
    }
}

export function setItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('LocalStorage write error:', e);
    }
}

// --- KPSS Type ---
export function getKpssType() {
    return localStorage.getItem(STORAGE_KEYS.KPSS_TYPE) || null;
}
export function setKpssType(type) {
    localStorage.setItem(STORAGE_KEYS.KPSS_TYPE, type);
}

// --- Theme ---
export function getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'midnight';
}
export function setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
}

// --- Tasks ---
export function getTasks() { return getItem(STORAGE_KEYS.TASKS, []); }
export function saveTasks(tasks) { setItem(STORAGE_KEYS.TASKS, tasks); }

// --- Trials (Genel Deneme) ---
export function getTrials() { return getItem(STORAGE_KEYS.TRIALS, []); }
export function saveTrials(trials) { setItem(STORAGE_KEYS.TRIALS, trials); }

// --- Question Bank ---
export function getQuestionBank() { return getItem(STORAGE_KEYS.QUESTION_BANK, []); }
export function saveQuestionBank(data) { setItem(STORAGE_KEYS.QUESTION_BANK, data); }

// --- Branch Trials ---
export function getBranchTrials() { return getItem(STORAGE_KEYS.BRANCH_TRIALS, []); }
export function saveBranchTrials(data) { setItem(STORAGE_KEYS.BRANCH_TRIALS, data); }

// --- Topic Progress ---
export function getTopicProgress() { return getItem(STORAGE_KEYS.TOPIC_PROGRESS, {}); }
export function saveTopicProgress(data) { setItem(STORAGE_KEYS.TOPIC_PROGRESS, data); }

// --- Streak ---
export function updateStreak() {
    const today = new Date().toDateString();
    const lastLogin = localStorage.getItem(STORAGE_KEYS.LAST_LOGIN);
    let streak = parseInt(localStorage.getItem(STORAGE_KEYS.STREAK) || '0');

    if (lastLogin !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (!lastLogin) streak = 1;
        else if (lastLogin === yesterday.toDateString()) streak += 1;
        else {
            const diffDays = Math.round((new Date(today) - new Date(lastLogin)) / (1000 * 60 * 60 * 24));
            streak = diffDays === 1 ? streak + 1 : 1;
        }
        localStorage.setItem(STORAGE_KEYS.STREAK, streak.toString());
        localStorage.setItem(STORAGE_KEYS.LAST_LOGIN, today);
    }
    return streak;
}
export function getStreak() {
    return parseInt(localStorage.getItem(STORAGE_KEYS.STREAK) || '0');
}

// --- Stats ---
export function getStats() {
    const tasks = getTasks();
    const trials = getTrials();
    const qBank = getQuestionBank();
    const branchTrials = getBranchTrials();
    const today = new Date().toDateString();
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(); monthAgo.setDate(monthAgo.getDate() - 30);

    const completedToday = tasks.filter(t => t.completed && new Date(t.completedAt).toDateString() === today).length;
    const completedWeek = tasks.filter(t => t.completed && new Date(t.completedAt) >= weekAgo).length;
    const completedMonth = tasks.filter(t => t.completed && new Date(t.completedAt) >= monthAgo).length;
    const totalCompleted = tasks.filter(t => t.completed).length;

    const trialsThisMonth = trials.filter(t => new Date(t.date) >= monthAgo);
    const avgNet = trialsThisMonth.length > 0
        ? (trialsThisMonth.reduce((s, t) => s + parseFloat(t.totalNet || 0), 0) / trialsThisMonth.length).toFixed(2)
        : 0;
    const bestNet = trials.length > 0
        ? Math.max(...trials.map(t => parseFloat(t.totalNet || 0))).toFixed(2)
        : 0;

    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const dayStr = d.toDateString();
        weeklyData.push({
            day: d.toLocaleDateString('tr-TR', { weekday: 'short' }),
            count: tasks.filter(t => t.completed && new Date(t.completedAt).toDateString() === dayStr).length,
            date: dayStr,
        });
    }

    // Total questions solved
    const totalQBankSolved = qBank.reduce((s, e) => s + (parseInt(e.dogru) || 0) + (parseInt(e.yanlis) || 0) + (parseInt(e.bos) || 0), 0);

    return {
        completedToday, completedWeek, completedMonth, totalCompleted,
        avgNet, bestNet, totalTrials: trials.length,
        totalBranchTrials: branchTrials.length,
        totalQBankSolved,
        weeklyData,
    };
}

// --- Level System ---
export function getLevel(completedTasks) {
    if (completedTasks >= 100) return { name: 'Uzman Memur', emoji: '🏛️', color: 'text-yellow-400', next: null, progress: 100 };
    if (completedTasks >= 50) return { name: 'Kıdemli Aday', emoji: '🎓', color: 'text-purple-400', next: 100, progress: ((completedTasks - 50) / 50) * 100 };
    if (completedTasks >= 25) return { name: 'Usta Çalışan', emoji: '⚡', color: 'text-blue-400', next: 50, progress: ((completedTasks - 25) / 25) * 100 };
    if (completedTasks >= 10) return { name: 'Azimli Öğrenci', emoji: '📚', color: 'text-green-400', next: 25, progress: ((completedTasks - 10) / 15) * 100 };
    return { name: 'Yeni Başlayan', emoji: '🌱', color: 'text-text-muted', next: 10, progress: (completedTasks / 10) * 100 };
}

// --- Subject Colors ---
export const SUBJECT_COLORS = {
    'Matematik': { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', dot: '#EF4444' },
    'Türkçe': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', dot: '#3B82F6' },
    'Tarih': { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30', dot: '#EAB308' },
    'Coğrafya': { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', dot: '#22C55E' },
    'Vatandaşlık': { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', dot: '#A855F7' },
    'Eğitim Bilimleri': { bg: 'bg-pink-500/20', text: 'text-pink-400', border: 'border-pink-500/30', dot: '#EC4899' },
};
export const SUBJECTS = Object.keys(SUBJECT_COLORS);

// --- KPSS Ders Yapısı (Lisans için tam) ---
export const KPSS_EXAM_STRUCTURE = {
    lisans: {
        sections: [
            {
                key: 'gy',
                label: 'Genel Yetenek',
                shortLabel: 'GY',
                color: 'text-primary',
                bg: 'bg-primary/10',
                border: 'border-primary/30',
                total: 30,
                dersler: [
                    { key: 'matematik', label: 'Matematik', total: 15, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
                    { key: 'turkce', label: 'Türkçe', total: 15, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
                ],
            },
            {
                key: 'gk',
                label: 'Genel Kültür',
                shortLabel: 'GK',
                color: 'text-accent',
                bg: 'bg-accent/10',
                border: 'border-accent/30',
                total: 30,
                dersler: [
                    { key: 'tarih', label: 'Tarih', total: 10, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
                    { key: 'cografya', label: 'Coğrafya', total: 6, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
                    { key: 'vatandaslik', label: 'Vatandaşlık', total: 5, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
                ],
            },
            {
                key: 'eb',
                label: 'Eğitim Bilimleri',
                shortLabel: 'EB',
                color: 'text-success',
                bg: 'bg-success/10',
                border: 'border-success/30',
                total: 50,
                collapsible: true,
                dersler: [
                    { key: 'gelisim', label: 'Gelişim Psikolojisi', total: 10, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
                    { key: 'ogrenme', label: 'Öğrenme Psikolojisi', total: 10, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
                    { key: 'program', label: 'Program Geliştirme', total: 6, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/20' },
                    { key: 'ogretim', label: 'Öğretim İlke ve Yöntemleri', total: 10, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
                    { key: 'olcme', label: 'Ölçme ve Değerlendirme', total: 10, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
                    { key: 'sinif', label: 'Sınıf Yönetimi', total: 4, color: 'text-teal-400', bg: 'bg-teal-500/10', border: 'border-teal-500/20' },
                ],
            },
        ],
    },
    onlisans: {
        sections: [
            {
                key: 'gy',
                label: 'Genel Yetenek',
                shortLabel: 'GY',
                color: 'text-primary',
                bg: 'bg-primary/10',
                border: 'border-primary/30',
                total: 30,
                dersler: [
                    { key: 'matematik', label: 'Matematik', total: 15, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
                    { key: 'turkce', label: 'Türkçe', total: 15, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
                ],
            },
            {
                key: 'gk',
                label: 'Genel Kültür',
                shortLabel: 'GK',
                color: 'text-accent',
                bg: 'bg-accent/10',
                border: 'border-accent/30',
                total: 30,
                dersler: [
                    { key: 'tarih', label: 'Tarih', total: 10, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
                    { key: 'cografya', label: 'Coğrafya', total: 6, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
                    { key: 'vatandaslik', label: 'Vatandaşlık', total: 5, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
                ],
            },
        ],
    },
    ortaogretim: {
        sections: [
            {
                key: 'gy',
                label: 'Genel Yetenek',
                shortLabel: 'GY',
                color: 'text-primary',
                bg: 'bg-primary/10',
                border: 'border-primary/30',
                total: 30,
                dersler: [
                    { key: 'matematik', label: 'Matematik', total: 15, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
                    { key: 'turkce', label: 'Türkçe', total: 15, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
                ],
            },
            {
                key: 'gk',
                label: 'Genel Kültür',
                shortLabel: 'GK',
                color: 'text-accent',
                bg: 'bg-accent/10',
                border: 'border-accent/30',
                total: 30,
                dersler: [
                    { key: 'tarih', label: 'Tarih', total: 10, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
                    { key: 'cografya', label: 'Coğrafya', total: 6, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
                    { key: 'vatandaslik', label: 'Vatandaşlık', total: 5, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
                ],
            },
        ],
    },
};

// --- Konu Listesi (Ders ders) ---
export const KONU_LISTESI = {
    'Matematik': [
        'Sayılar ve Sayı Sistemleri', 'Doğal Sayılar', 'Tam Sayılar', 'Rasyonel Sayılar',
        'Ondalık Sayılar', 'Yüzdeler', 'Oran ve Orantı', 'Temel Cebir',
        'Denklemler', 'Eşitsizlikler', 'Fonksiyonlar', 'Permütasyon ve Kombinasyon',
        'Olasılık', 'İstatistik', 'Geometri Temelleri', 'Üçgenler',
        'Dörtgenler', 'Çember ve Daire', 'Katı Cisimler', 'Analitik Geometri',
    ],
    'Türkçe': [
        'Ses Bilgisi', 'Hece ve Vurgu', 'Yazım Kuralları', 'Noktalama İşaretleri',
        'Sözcük Türleri', 'İsimler', 'Sıfatlar', 'Zamirler',
        'Fiiller', 'Zarflar', 'Edatlar', 'Bağlaçlar',
        'Ünlemler', 'Cümle Bilgisi', 'Cümle Türleri', 'Paragraf Bilgisi',
        'Anlam Bilgisi', 'Deyimler ve Atasözleri', 'Anlatım Bozuklukları', 'Metin Türleri',
    ],
    'Tarih': [
        'Tarih Bilimine Giriş', 'İlk Çağ Uygarlıkları', 'Orta Çağ Tarihi', 'İslam Tarihi',
        'Türklerin İslamiyet\'i Kabulü', 'Selçuklu Devleti', 'Osmanlı Kuruluş Dönemi',
        'Osmanlı Yükselme Dönemi', 'Osmanlı Duraklama Dönemi', 'Osmanlı Gerileme Dönemi',
        'Osmanlı Dağılma Dönemi', 'Tanzimat Dönemi', 'Meşrutiyet Dönemi',
        'Birinci Dünya Savaşı', 'Kurtuluş Savaşı', 'Türkiye Cumhuriyeti\'nin Kuruluşu',
        'Atatürk İlkeleri ve İnkılapları', 'Çok Partili Hayata Geçiş', 'Soğuk Savaş Dönemi', 'Yakın Dönem Türkiye Tarihi',
    ],
    'Coğrafya': [
        'Harita Bilgisi', 'Dünya\'nın Şekli ve Hareketleri', 'İklim Bilgisi', 'Türkiye\'nin İklimi',
        'Türkiye\'nin Yer Şekilleri', 'Türkiye\'nin Akarsuları', 'Türkiye\'nin Gölleri',
        'Türkiye\'nin Bitki Örtüsü', 'Türkiye\'nin Nüfusu', 'Türkiye\'nin Yerleşme',
        'Türkiye\'nin Tarımı', 'Türkiye\'nin Madenleri', 'Türkiye\'nin Sanayi',
        'Türkiye\'nin Ulaşımı', 'Türkiye\'nin Turizmi', 'Bölgeler Coğrafyası',
        'Dünya Coğrafyası', 'Çevre Sorunları', 'Doğal Afetler', 'Küresel Sorunlar',
    ],
    'Vatandaşlık': [
        'Devlet Kavramı', 'Türkiye Cumhuriyeti Anayasası', 'Temel Haklar ve Özgürlükler',
        'Yasama Organı (TBMM)', 'Yürütme Organı', 'Yargı Organı',
        'Seçim Sistemi', 'Siyasi Partiler', 'Yerel Yönetimler',
        'Kamu Yönetimi', 'Hukuk Sistemi', 'Medeni Hukuk',
        'Ceza Hukuku', 'İdare Hukuku', 'Ekonomi Temelleri',
        'Türkiye Ekonomisi', 'Uluslararası İlişkiler', 'AB ve Türkiye', 'İnsan Hakları', 'Sosyal Haklar',
    ],
    'Eğitim Bilimleri': [
        'Eğitimin Temelleri', 'Eğitim Psikolojisi', 'Gelişim Psikolojisi - Fiziksel Gelişim',
        'Bilişsel Gelişim (Piaget)', 'Psikososyal Gelişim (Erikson)', 'Ahlak Gelişimi (Kohlberg)',
        'Dil Gelişimi', 'Davranışçı Öğrenme Teorileri', 'Bilişsel Öğrenme Teorileri',
        'Yapılandırmacı Yaklaşım', 'Sosyal Öğrenme Teorisi', 'Program Geliştirme Temelleri',
        'Öğretim İlkeleri', 'Öğretim Yöntem ve Teknikleri', 'Öğretim Teknolojileri',
        'Ölçme ve Değerlendirme Temelleri', 'Test Türleri', 'İstatistiksel Kavramlar',
        'Sınıf Yönetimi', 'Rehberlik ve Psikolojik Danışmanlık',
    ],
    'Felsefe': [
        'Felsefenin Tanımı ve Önemi', 'Varlık Felsefesi (Ontoloji)', 'Bilgi Felsefesi (Epistemoloji)',
        'Ahlak Felsefesi (Etik)', 'Siyaset Felsefesi', 'Estetik',
        'Mantık', 'Antik Yunan Felsefesi', 'Orta Çağ Felsefesi',
        'Yeniçağ Felsefesi', 'Aydınlanma Felsefesi', 'Modern Felsefe',
        'Çağdaş Felsefe Akımları', 'Türk-İslam Düşüncesi', 'Din Felsefesi',
    ],
    'Din Kültürü': [
        'İslam\'ın Temel Kaynakları', 'İman Esasları', 'İbadetler',
        'Hz. Muhammed\'in Hayatı', 'Dört Halife Dönemi', 'İslam Mezhepleri',
        'Tasavvuf', 'İslam Ahlakı', 'Diğer Dinler',
        'Din ve Laiklik', 'Türkiye\'de Din Eğitimi', 'Güncel Dini Meseleler',
    ],
};

// --- Motivasyon Sözleri ---
export const MOTIVATION_QUOTES = [
    { text: "Başarı, her gün tekrarlanan küçük çabaların toplamıdır.", author: "Aristoteles" },
    { text: "Gelecek, bugün ne yaptığına bağlıdır.", author: "Mahatma Gandhi" },
    { text: "Yapabileceğine inan, yolun yarısını geçtin demektir.", author: "Theodore Roosevelt" },
    { text: "En iyi hazırlık, bugünü en iyi şekilde değerlendirmektir.", author: "H. Jackson Brown Jr." },
    { text: "Zorluklar başarının süsüdür.", author: "Türk Atasözü" },
    { text: "Bir şeyi yapmak için doğru zaman her zaman şimdiki zamandır.", author: "William James" },
    { text: "Başarı tesadüf değil, hazırlığın fırsatla buluşmasıdır.", author: "Seneca" },
    { text: "Bugün yapabileceğini yarına bırakma.", author: "Benjamin Franklin" },
];
