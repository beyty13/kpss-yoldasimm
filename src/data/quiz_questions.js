// KPSS Konu Bazlı Soru Bankası - Modül 3
// Yapı: { kategori: { id, label, topics: [{ id, label, questions: [...] }] } }

export const QUIZ_CATEGORIES = [
    { id: 'tarih', label: 'Tarih', emoji: '📜', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    { id: 'cografya', label: 'Coğrafya', emoji: '🌍', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' },
    { id: 'vatandaslik', label: 'Vatandaşlık', emoji: '⚖️', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
    { id: 'matematik', label: 'Matematik', emoji: '🔢', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
    { id: 'turkce', label: 'Türkçe', emoji: '📖', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    { id: 'eb', label: 'Eğitim Bil.', emoji: '🎓', color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/30' },
];

export const DIFFICULTY_LABELS = { 1: 'Kolay', 2: 'Orta', 3: 'Zor' };
export const DIFFICULTY_COLORS = { 1: 'text-success', 2: 'text-warning', 3: 'text-accent' };

export const QUIZ_DATA = {

    // ═════════════════════════════════════════════════════════════════════════════
    //  TARİH
    // ═════════════════════════════════════════════════════════════════════════════
    tarih: [
        {
            id: 'tarih_osmanli', label: 'Osmanlı Tarihi',
            questions: [
                { id: 't_o1', question: 'Osmanlı Devleti\'nin kurucusu kimdir?', options: ['Osman Bey', 'Orhan Bey', 'Ertuğrul Gazi', 'Alaeddin Bey'], answer: 0, explanation: 'Osmanlı Devleti 1299\'da Osman Bey tarafından kuruldu.', difficulty: 1 },
                { id: 't_o2', question: 'Osmanlı\'nın ilk başkenti neresidir?', options: ['Söğüt', 'Bursa', 'Edirne', 'İstanbul'], answer: 0, explanation: 'Söğüt, Osmanlı Beyliği\'nin ilk merkezi olmuştur.', difficulty: 1 },
                { id: 't_o3', question: 'İstanbul\'u fetheden Osmanlı padişahı kimdir?', options: ['II. Mehmed', 'II. Murad', 'I. Selim', 'Yavuz Sultan Selim'], answer: 0, explanation: 'İstanbul 1453\'te II. Mehmed (Fatih) tarafından fethedildi.', difficulty: 1 },
                { id: 't_o4', question: 'Kanuni Sultan Süleyman döneminde gerçekleşen olay hangisidir?', options: ['Mohaç Meydan Muharebesi', 'İstanbul\'un Fethi', 'Mısır\'ın Fethi', 'Preveze Deniz Savaşı'], answer: 0, explanation: 'Mohaç Muharebesi 1526\'da Kanuni döneminde gerçekleşti.', difficulty: 2 },
                { id: 't_o5', question: 'Osmanlı\'nın en geniş topraklara sahip olduğu dönem hangisidir?', options: ['16. yüzyıl', '17. yüzyıl', '15. yüzyıl', '18. yüzyıl'], answer: 0, explanation: 'Kanuni dönemi (16. yüzyıl) Osmanlı\'nın en geniş topraklara ulaştığı dönemdir.', difficulty: 2 },
                { id: 't_o6', question: 'Tanzimat Fermanı hangi padişah döneminde ilan edilmiştir?', options: ['Abdülmecid I', 'Abdülhamid II', 'Mehmed V', 'Mahmud II'], answer: 0, explanation: 'Tanzimat Fermanı 3 Kasım 1839\'da Abdülmecid döneminde ilan edildi.', difficulty: 1 },
                { id: 't_o7', question: 'Kanun-i Esasi hangi yılda ilan edilmiştir?', options: ['1876', '1839', '1856', '1908'], answer: 0, explanation: 'Kanun-i Esasi (Osmanlı Anayasası) 23 Aralık 1876\'da ilan edildi.', difficulty: 2 },
                { id: 't_o8', question: 'II. Meşrutiyet hangi yılda ilan edilmiştir?', options: ['1908', '1876', '1909', '1912'], answer: 0, explanation: 'II. Meşrutiyet 23 Temmuz 1908\'de ilan edilmiştir.', difficulty: 1 },
            ]
        },
        {
            id: 'tarih_kurtulus', label: 'Kurtuluş Savaşı',
            questions: [
                { id: 't_k1', question: 'Atatürk Samsun\'a hangi tarihte çıkmıştır?', options: ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], answer: 0, explanation: 'Atatürk Milli Mücadele\'yi başlatmak amacıyla 19 Mayıs 1919\'da Samsun\'a çıktı.', difficulty: 1 },
                { id: 't_k2', question: 'TBMM hangi tarihte açılmıştır?', options: ['23 Nisan 1920', '19 Mayıs 1919', '29 Ekim 1923', '1 Kasım 1922'], answer: 0, explanation: 'TBMM 23 Nisan 1920\'de Ankara\'da açıldı.', difficulty: 1 },
                { id: 't_k3', question: 'Sakarya Meydan Muharebesi hangi yılda kazanılmıştır?', options: ['1921', '1922', '1920', '1923'], answer: 0, explanation: 'Sakarya Meydan Muharebesi Ağustos-Eylül 1921\'de kazanıldı.', difficulty: 2 },
                { id: 't_k4', question: 'Büyük Taarruz ve Başkomutanlık Meydan Muharebesi hangi yılda yapılmıştır?', options: ['1922', '1921', '1923', '1920'], answer: 0, explanation: 'Büyük Taarruz 26 Ağustos 1922\'de başladı, 30 Ağustos\'ta zaferle sonuçlandı.', difficulty: 1 },
                { id: 't_k5', question: 'Lozan Antlaşması hangi yılda imzalanmıştır?', options: ['1923', '1920', '1922', '1924'], answer: 0, explanation: 'Lozan Antlaşması 24 Temmuz 1923\'te imzalandı.', difficulty: 1 },
                { id: 't_k6', question: 'Doğu Cephesi Komutanı kimdir?', options: ['Kazım Karabekir', 'İsmet İnönü', 'Ali Fuat Cebesoy', 'Refet Bele'], answer: 0, explanation: 'Kazım Karabekir Paşa Doğu Cephesi\'ni komuta etti.', difficulty: 2 },
                { id: 't_k7', question: 'Mudanya Mütarekesi ne zaman imzalanmıştır?', options: ['11 Ekim 1922', '30 Ekim 1918', '24 Temmuz 1923', '30 Ağustos 1922'], answer: 0, explanation: 'Mudanya Mütarekesi 11 Ekim 1922\'de imzalanmış, ateşkes sağlamıştır.', difficulty: 2 },
                { id: 't_k8', question: 'Saltanatın kaldırılması hangi tarihte gerçekleşmiştir?', options: ['1 Kasım 1922', '29 Ekim 1923', '3 Mart 1924', '23 Nisan 1920'], answer: 0, explanation: 'Saltanat 1 Kasım 1922\'de kaldırıldı.', difficulty: 2 },
            ]
        },
        {
            id: 'tarih_cumhuriyet', label: 'Türkiye Cumhuriyeti',
            questions: [
                { id: 't_c1', question: 'Cumhuriyet hangi tarihte ilan edilmiştir?', options: ['29 Ekim 1923', '1 Kasım 1922', '3 Mart 1924', '23 Nisan 1920'], answer: 0, explanation: 'Türkiye Cumhuriyeti 29 Ekim 1923\'te ilan edildi.', difficulty: 1 },
                { id: 't_c2', question: 'Harf devrimi hangi yılda gerçekleştirilmiştir?', options: ['1928', '1923', '1926', '1932'], answer: 0, explanation: 'Harf devrimi 1 Kasım 1928\'de gerçekleştirilmiştir.', difficulty: 1 },
                { id: 't_c3', question: 'Hilafetin kaldırıldığı tarih hangisidir?', options: ['3 Mart 1924', '1 Kasım 1922', '29 Ekim 1923', '17 Kasım 1924'], answer: 0, explanation: 'Halifelik 3 Mart 1924\'te kaldırıldı.', difficulty: 2 },
                { id: 't_c4', question: 'Türkiye\'de kadınlara seçme hakkı hangi yılda tanındı?', options: ['1934', '1923', '1930', '1950'], answer: 0, explanation: 'Kadınlara milletvekili seçme ve seçilme hakkı 1934\'te tanındı.', difficulty: 1 },
                { id: 't_c5', question: 'Soyadı Kanunu hangi yılda çıktı?', options: ['1934', '1928', '1932', '1936'], answer: 0, explanation: 'Soyadı Kanunu 1934\'te yürürlüğe girdi.', difficulty: 2 },
                { id: 't_c6', question: 'Türkiye\'de çok partili sisteme hangi seçimle geçildi?', options: ['1950', '1946', '1954', '1961'], answer: 0, explanation: '1950 seçimlerinde DP iktidara geldi, gerçek anlamda çok partili döneme geçildi.', difficulty: 2 },
            ]
        },
        {
            id: 'tarih_genel', label: 'Genel Türk Tarihi',
            questions: [
                { id: 't_g1', question: 'Malazgirt Savaşı hangi yılda gerçekleşmiştir?', options: ['1071', '1048', '1176', '1243'], answer: 0, explanation: 'Malazgirt Savaşı 26 Ağustos 1071\'de yapıldı.', difficulty: 1 },
                { id: 't_g2', question: 'Anadolu\'da kurulan ilk Türk devleti aşağıdakilerden hangisidir?', options: ['Türkiye Selçuklu Devleti', 'Danişmentliler', 'Artuklular', 'Saltukoglular'], answer: 0, explanation: 'Türkiye Selçuklu Devleti 1077\'de kuruldu.', difficulty: 1 },
                { id: 't_g3', question: 'Küçük Kaynarca Antlaşması hangi devletle imzalandı?', options: ['Rusya', 'Avusturya', 'İran', 'Fransa'], answer: 0, explanation: '1774\'te Osmanlı ile Rusya arasında imzalandı.', difficulty: 2 },
                { id: 't_g4', question: 'Osmanlı Devleti I. Dünya Savaşı\'ndan hangi antlaşmayla çekildi?', options: ['Mondros Ateşkesi', 'Lozan', 'Sevr', 'Versay'], answer: 0, explanation: 'Mondros Ateşkesi 30 Ekim 1918\'de imzalandı.', difficulty: 1 },
            ]
        },
    ],

    // ═════════════════════════════════════════════════════════════════════════════
    //  COĞRAFYA
    // ═════════════════════════════════════════════════════════════════════════════
    cografya: [
        {
            id: 'cog_fiziki', label: 'Fiziki Coğrafya',
            questions: [
                { id: 'c_f1', question: 'Türkiye\'nin en yüksek dağı hangisidir?', options: ['Ağrı Dağı', 'Erciyes Dağı', 'Süphan Dağı', 'Uludağ'], answer: 0, explanation: 'Ağrı Dağı 5.137 m ile Türkiye\'nin en yüksek noktasıdır.', difficulty: 1 },
                { id: 'c_f2', question: 'Türkiye\'nin en uzun akarsuyu hangisidir?', options: ['Kızılırmak', 'Fırat', 'Sakarya', 'Yeşilırmak'], answer: 0, explanation: 'Kızılırmak 1.355 km ile en uzun nehirdir.', difficulty: 1 },
                { id: 'c_f3', question: 'Türkiye\'nin en büyük gölü hangisidir?', options: ['Van Gölü', 'Tuz Gölü', 'Beşehir Gölü', 'Eğirdir Gölü'], answer: 0, explanation: 'Van Gölü 3.713 km² ile en büyük göldür.', difficulty: 1 },
                { id: 'c_f4', question: 'Fırat ve Dicle hangi dağlardan doğar?', options: ['Doğu Anadolu Dağları', 'Toros Dağları', 'Kaçkar Dağları', 'Köroğlu Dağları'], answer: 0, explanation: 'Her iki nehir de Doğu Anadolu\'daki dağlardan kaynaklanır.', difficulty: 2 },
                { id: 'c_f5', question: 'Türkiye\'nin ikinci yüksek dağı hangisidir?', options: ['Süphan Dağı', 'Erciyes Dağı', 'Kaçkar Dağları', 'Cilo Dağı'], answer: 3, explanation: 'Cilo Dağı 4.135 m ile Türkiye\'nin 2. yüksek noktasıdır.', difficulty: 3 },
                { id: 'c_f6', question: 'Kaçkar Dağları hangi bölgede yer alır?', options: ['Karadeniz', 'Doğu Anadolu', 'Marmara', 'Ege'], answer: 0, explanation: 'Kaçkar Dağları Doğu Karadeniz\'de yer alır.', difficulty: 1 },
                { id: 'c_f7', question: 'Türkiye\'nin en geniş ovası hangisidir?', options: ['Konya Ovası', 'Çukurova', 'Harran Ovası', 'Trakya Ovası'], answer: 0, explanation: 'Konya Ovası Türkiye\'nin en geniş ovasıdır.', difficulty: 2 },
                { id: 'c_f8', question: 'Çukurova hangi şehirleri kapsar?', options: ['Adana-Mersin', 'Antalya-Burdur', 'İzmir-Manisa', 'Hatay-İskenderun'], answer: 0, explanation: 'Çukurova Adana ve Mersin illerini kapsayan verimli bir ovadır.', difficulty: 2 },
            ]
        },
        {
            id: 'cog_beşeri', label: 'Beşeri Coğrafya',
            questions: [
                { id: 'c_b1', question: 'Türkiye\'nin en kalabalık ili hangisidir?', options: ['İstanbul', 'Ankara', 'İzmir', 'Bursa'], answer: 0, explanation: 'İstanbul 16+ milyon nüfusu ile en kalabalık ildir.', difficulty: 1 },
                { id: 'c_b2', question: 'Türkiye\'nin başkenti Ankara hangi bölgededir?', options: ['İç Anadolu', 'Karadeniz', 'Ege', 'Marmara'], answer: 0, explanation: 'Ankara İç Anadolu Bölgesi\'ndedir.', difficulty: 1 },
                { id: 'c_b3', question: 'Türkiye\'nin yüzölçümü yaklaşık kaç km²\'dir?', options: ['783.562', '600.000', '900.000', '700.000'], answer: 0, explanation: 'Türkiye\'nin yüzölçümü 783.562 km²\'dir.', difficulty: 1 },
                { id: 'c_b4', question: 'En fazla yağış hangi bölgede görülür?', options: ['Karadeniz', 'Akdeniz', 'Ege', 'Marmara'], answer: 0, explanation: 'Doğu Karadeniz kıyıları Türkiye\'nin en yağışlı bölgesidir.', difficulty: 1 },
                { id: 'c_b5', question: 'Türkiye\'de nüfusun en seyrek olduğu bölge hangisidir?', options: ['Doğu Anadolu', 'İç Anadolu', 'Karadeniz', 'Güneydoğu Anadolu'], answer: 0, explanation: 'Doğu Anadolu Bölgesi Türkiye\'nin en seyrek nüfuslu bölgesidir.', difficulty: 2 },
            ]
        },
        {
            id: 'cog_bolge', label: '7 Coğrafi Bölge',
            questions: [
                { id: 'c_r1', question: 'Aşağıdaki illerden hangisi Karadeniz Bölgesi\'nde yer almaz?', options: ['Kütahya', 'Trabzon', 'Samsun', 'Rize'], answer: 0, explanation: 'Kütahya Ege Bölgesi\'ndedir.', difficulty: 2 },
                { id: 'c_r2', question: 'Harran Ovası hangi bölgededir?', options: ['Güneydoğu Anadolu', 'İç Anadolu', 'Akdeniz', 'Doğu Anadolu'], answer: 0, explanation: 'Harran Ovası Şanlıurfa\'da, Güneydoğu Anadolu Bölgesi\'ndedir.', difficulty: 2 },
                { id: 'c_r3', question: 'Ergene Havzası hangi bölgededir?', options: ['Marmara', 'Ege', 'İç Anadolu', 'Karadeniz'], answer: 0, explanation: 'Ergene Havzası Trakya\'da, Marmara Bölgesi\'nde yer alır.', difficulty: 2 },
                { id: 'c_r4', question: 'Erzurum-Kars platosu hangi bölgededir?', options: ['Doğu Anadolu', 'Karadeniz', 'İç Anadolu', 'Güneydoğu Anadolu'], answer: 0, explanation: 'Erzurum-Kars platosu Doğu Anadolu Bölgesi\'ndedir.', difficulty: 2 },
                { id: 'c_r5', question: 'Akdeniz ikliminin hâkim olduğu bölge hangisidir?', options: ['Akdeniz', 'Ege', 'Marmara', 'Karadeniz'], answer: 0, explanation: 'Akdeniz iklimi; yazlar sıcak-kuru, kışlar ılık-yağışlı geçer.', difficulty: 1 },
            ]
        },
    ],

    // ═════════════════════════════════════════════════════════════════════════════
    //  VATANDAŞLIK
    // ═════════════════════════════════════════════════════════════════════════════
    vatandaslik: [
        {
            id: 'vat_anayasa', label: 'Anayasa',
            questions: [
                { id: 'v_a1', question: 'Anayasaya göre egemenlik kime aittir?', options: ['Millete', 'Devlete', 'Parlamentoya', 'Cumhurbaşkanına'], answer: 0, explanation: '"Egemenlik, kayıtsız şartsız Milletindir." (Madde 6)', difficulty: 1 },
                { id: 'v_a2', question: 'Anayasa değişiklikleri için TBMM\'de kaç üyenin oyu gereklidir?', options: ['3/5', '2/3', '1/2', '4/5'], answer: 0, explanation: 'Anayasa değişikliği için üye tam sayısının 3/5\'i gereklidir.', difficulty: 2 },
                { id: 'v_a3', question: 'Yargı yetkisi kimin adına kullanılır?', options: ['Türk Milleti', 'Devlet', 'Cumhurbaşkanı', 'Adalet Bakanlığı'], answer: 0, explanation: 'Yargı yetkisi Türk Milleti adına bağımsız mahkemelerce kullanılır.', difficulty: 1 },
                { id: 'v_a4', question: 'Temel haklara ilişkin hangisi doğrudur?', options: ['Çekirdek haklar hiçbir zaman kısıtlanamaz', 'Tüm haklar savaşta askıya alınabilir', 'Haklar yalnızca kanunla kullanılır', 'Tüm haklar devir edilebilir'], answer: 0, explanation: 'Yaşam hakkı, işkence yasağı gibi çekirdek haklar hiçbir koşulda kısıtlanamaz.', difficulty: 2 },
                { id: 'v_a5', question: 'Türkiye Cumhuriyeti\'nin başkenti hangisidir?', options: ['Ankara', 'İstanbul', 'İzmir', 'Bursa'], answer: 0, explanation: 'Anayasa Madde 3: "Türkiye Devleti\'nin başkenti Ankara\'dır."', difficulty: 1 },
            ]
        },
        {
            id: 'vat_idare', label: 'Devlet Organları',
            questions: [
                { id: 'v_d1', question: 'TBMM kaç milletvekili ile oluşmaktadır?', options: ['600', '550', '450', '500'], answer: 0, explanation: 'TBMM 600 milletvekilinden oluşmaktadır.', difficulty: 1 },
                { id: 'v_d2', question: 'Cumhurbaşkanı kaç yıllık dönem için seçilir?', options: ['5', '4', '7', '6'], answer: 0, explanation: 'Cumhurbaşkanı 5 yıllık dönem için seçilir.', difficulty: 1 },
                { id: 'v_d3', question: 'Anayasa Mahkemesi kaç üyeden oluşur?', options: ['15', '11', '17', '13'], answer: 0, explanation: 'Anayasa Mahkemesi 12 asıl 3 yedek toplam 15 üyeden oluşur.', difficulty: 2 },
                { id: 'v_d4', question: 'İl yönetiminin başı kimdir?', options: ['Vali', 'Belediye Başkanı', 'Kaymakam', 'İl Genel Meclis Başkanı'], answer: 0, explanation: 'İl idaresinin başı atamayla göreve gelen valilerdir.', difficulty: 1 },
                { id: 'v_d5', question: 'TBMM\'de kaç komisyon vardır?', options: ['27', '20', '17', '30'], answer: 0, explanation: 'TBMM\'de 27 ihtisas komisyonu bulunmaktadır.', difficulty: 3 },
                { id: 'v_d6', question: 'Türkiye\'de oy kullanma yaşı kaçtır?', options: ['18', '21', '16', '17'], answer: 0, explanation: '18 yaşını dolduran her vatandaş oy kullanabilir.', difficulty: 1 },
            ]
        },
        {
            id: 'vat_hukuk', label: 'Temel Hukuk',
            questions: [
                { id: 'v_h1', question: 'Olağanüstü hal en fazla kaç ay ilan edilebilir?', options: ['6', '3', '12', '4'], answer: 0, explanation: 'Olağanüstü hal 6 ay ilan edilir ve TBMM kararıyla uzatılabilir.', difficulty: 2 },
                { id: 'v_h2', question: 'MGK\'ya kim başkanlık eder?', options: ['Cumhurbaşkanı', 'Başbakan', 'Genelkurmay Başkanı', 'İçişleri Bakanı'], answer: 0, explanation: 'MGK\'ya Cumhurbaşkanı başkanlık eder.', difficulty: 1 },
                { id: 'v_h3', question: 'Yasama yetkisi hangi organa aittir?', options: ['TBMM', 'Cumhurbaşkanlığı', 'Bakanlar Kurulu', 'Anayasa Mahkemesi'], answer: 0, explanation: 'Yasama yetkisi TBMM\'ye aittir.', difficulty: 1 },
                { id: 'v_h4', question: 'Olağanüstü hal kararı kim tarafından alınır?', options: ['Cumhurbaşkanı (MGK önerisiyle)', 'TBMM', 'Yargıtay', 'Danıştay'], answer: 0, explanation: 'MGK\'nın görüşü alınarak Cumhurbaşkanı kararıyla ilan edilir.', difficulty: 2 },
            ]
        },
    ],

    // ═════════════════════════════════════════════════════════════════════════════
    //  MATEMATİK
    // ═════════════════════════════════════════════════════════════════════════════
    matematik: [
        {
            id: 'mat_aritmetik', label: 'Temel Aritmetik & Yüzdeler',
            questions: [
                { id: 'm_a1', question: 'Bir çalışanın maaşı %20 artırılıp sonra %20 azaltılıyor. Net değişim?', options: ['%4 azalır', '%4 artar', 'Değişmez', '%2 azalır'], answer: 0, explanation: '1.20 × 0.80 = 0.96 → %4 azalır.', difficulty: 2 },
                { id: 'm_a2', question: '%15 iskonto yapılan 200 TL\'lik ürünün fiyatı?', options: ['170 TL', '185 TL', '180 TL', '160 TL'], answer: 0, explanation: '200 × 0.85 = 170 TL', difficulty: 1 },
                { id: 'm_a3', question: 'Bir sayının %25\'i 50 ise sayı kaçtır?', options: ['200', '150', '100', '250'], answer: 0, explanation: 'x × 0.25 = 50 → x = 200', difficulty: 1 },
                { id: 'm_a4', question: '2, 4, 6, 8, 10 sayılarının ortalaması?', options: ['6', '5', '7', '8'], answer: 0, explanation: '30/5 = 6', difficulty: 1 },
                { id: 'm_a5', question: 'Bir düzine yumurtanın 1/3\'ü kırılıyor. Kalan?', options: ['8', '4', '6', '9'], answer: 0, explanation: '12 × 2/3 = 8', difficulty: 1 },
            ]
        },
        {
            id: 'mat_cebir', label: 'Cebir & Denklemler',
            questions: [
                { id: 'm_c1', question: 'x² - 5x + 6 = 0 denkleminin kökleri?', options: ['2 ve 3', '1 ve 6', '-2 ve -3', '2 ve -3'], answer: 0, explanation: '(x-2)(x-3)=0 → x=2 veya x=3', difficulty: 2 },
                { id: 'm_c2', question: 'İki sayının toplamı 40, farkı 10\'dur. Büyük sayı?', options: ['25', '30', '20', '35'], answer: 0, explanation: 'x+y=40, x-y=10 → 2x=50 → x=25', difficulty: 2 },
                { id: 'm_c3', question: '3x + 5 = 20 denkleminde x kaçtır?', options: ['5', '4', '3', '6'], answer: 0, explanation: '3x = 15 → x = 5', difficulty: 1 },
                { id: 'm_c4', question: 'f(x) = 2x + 3 iken f(4) kaçtır?', options: ['11', '10', '12', '9'], answer: 0, explanation: 'f(4) = 2×4 + 3 = 11', difficulty: 1 },
            ]
        },
        {
            id: 'mat_geometri', label: 'Geometri',
            questions: [
                { id: 'm_g1', question: 'Dikdörtgenin alanı 48 cm², genişliği 6 cm ise uzunluğu?', options: ['8 cm', '7 cm', '9 cm', '6 cm'], answer: 0, explanation: '48 = u × 6 → u = 8', difficulty: 1 },
                { id: 'm_g2', question: 'Çemberin çevresi formülü nedir?', options: ['2πr', 'πr²', 'πd²', '4πr'], answer: 0, explanation: 'Çevre = 2πr', difficulty: 1 },
                { id: 'm_g3', question: 'r=7 cm için çevre yaklaşık? (π≈3.14)', options: ['43.96 cm', '44 cm', '21 cm', '28 cm'], answer: 0, explanation: '2 × 3.14 × 7 ≈ 43.96 cm', difficulty: 2 },
                { id: 'm_g4', question: 'Bir üçgenin iç açıları toplamı kaç derecedir?', options: ['180°', '360°', '90°', '270°'], answer: 0, explanation: 'Üçgenin iç açıları toplamı 180°\'dir.', difficulty: 1 },
            ]
        },
        {
            id: 'mat_hiz', label: 'Hız-Zaman-Yol & Kombinatorik',
            questions: [
                { id: 'm_h1', question: '2 saatte 120 km yol alan nesnenin hızı?', options: ['60 km/s', '40 km/s', '80 km/s', '70 km/s'], answer: 0, explanation: '120 ÷ 2 = 60 km/s', difficulty: 1 },
                { id: 'm_h2', question: '80 km/s ve 60 km/s giden araçlar 3 saatte ne kadar ayrılır?', options: ['60 km', '20 km', '40 km', '80 km'], answer: 0, explanation: '(80-60) × 3 = 60 km', difficulty: 2 },
                { id: 'm_h3', question: '5! kaçtır?', options: ['120', '60', '100', '240'], answer: 0, explanation: '5! = 5×4×3×2×1 = 120', difficulty: 1 },
                { id: 'm_h4', question: '3 kişilik bir gruptan 2 kişilik komite kaç şekilde kurulabilir?', options: ['3', '6', '2', '9'], answer: 0, explanation: 'C(3,2) = 3!/2!1! = 3', difficulty: 2 },
            ]
        },
    ],

    // ═════════════════════════════════════════════════════════════════════════════
    //  TÜRKÇE
    // ═════════════════════════════════════════════════════════════════════════════
    turkce: [
        {
            id: 'tur_dil', label: 'Dil Bilgisi',
            questions: [
                { id: 'tr_d1', question: 'Aşağıdaki sözcüklerden hangisi Türkçe kökenlidir?', options: ['Dağ', 'Kalem', 'Masa', 'Kitap'], answer: 0, explanation: '"Dağ" Türkçe kökenlidir; diğerleri Arapça-Farsça kökenlidir.', difficulty: 1 },
                { id: 'tr_d2', question: '"kelebek" sözcüğünün hece sayısı?', options: ['3', '2', '4', '1'], answer: 0, explanation: 'ke-le-bek → 3 hece', difficulty: 1 },
                { id: 'tr_d3', question: 'Aşağıdaki sözcüklerden hangisi bileşik sözcüktür?', options: ['Gecekondu', 'Dağlar', 'Gitmek', 'Güzel'], answer: 0, explanation: '"Gecekondu" gece+kondu bileşik sözcüğüdür.', difficulty: 1 },
                { id: 'tr_d4', question: 'Aşağıdaki sözcüklerden hangisi ad değildir?', options: ['Koşmak', 'Kalem', 'Masa', 'Dağ'], answer: 0, explanation: '"Koşmak" fiildir, isim değildir.', difficulty: 1 },
                { id: 'tr_d5', question: '"Parıl parıl" söz öbeğinin türü?', options: ['Zarf (belirteç)', 'Sıfat', 'İsim', 'Fiil'], answer: 0, explanation: 'Yinelemeli zarf (belirteç) görevindedir.', difficulty: 2 },
                { id: 'tr_d6', question: ', çoğul eki hangisidir?', options: ['-ler/-lar', '-lık/-lik', '-cı/-ci', '-ca/-ce'], answer: 0, explanation: '-ler/-lar çoğul eki; diğerleri yapım ekleridir.', difficulty: 1 },
            ]
        },
        {
            id: 'tur_anlam', label: 'Anlam Bilgisi & Deyimler',
            questions: [
                { id: 'tr_a1', question: '"Ayakta uyumak" deyimi ne anlama gelir?', options: ['Dikkatli olmamak', 'Yorgun olmak', 'Ayakta durmak', 'Uyumak istemek'], answer: 0, explanation: 'Gereken ilgi ve dikkati göstermemek.', difficulty: 1 },
                { id: 'tr_a2', question: '"Kanayan yarayı tuzla ovmak" ne anlama gelir?', options: ['Zaten kötü durumu kötüleştirmek', 'Yardım etmek', 'İyi niyetle hareket', 'Aceleyle karar vermek'], answer: 0, explanation: 'Zaten acı çeken birine daha fazla acı çektirmek.', difficulty: 1 },
                { id: 'tr_a3', question: '"Ağzı sıkı olmak" deyimi ne anlama gelir?', options: ['Sır saklamak', 'Çok konuşmak', 'Yemek yememek', 'Kısık sesle konuşmak'], answer: 0, explanation: 'Duyduklarını başkalarına söylemeyen.', difficulty: 1 },
                { id: 'tr_a4', question: '"Gittim." cümlesinde özne nedir?', options: ['Gizli (ben)', 'Açık (ben)', 'Yok', 'Belirtisiz'], answer: 0, explanation: '"Gittim" cümlesinin öznesi gizlidir (ben).', difficulty: 2 },
            ]
        },
        {
            id: 'tur_anlatim', label: 'Anlatım Bozuklukları & Yazım',
            questions: [
                { id: 'tr_y1', question: '"Koşmak" sözcüğü hangi tür sözcüktür?', options: ['Fiil', 'İsim', 'Sıfat', 'Zarf'], answer: 0, explanation: '"Koşmak" eylem (fiil)dir.', difficulty: 1 },
                { id: 'tr_y2', question: '"Çok çalışırsan başarırsın." cümlesinde yan cümle türü?', options: ['Koşul', 'Amaç', 'Neden', 'Sonuç'], answer: 0, explanation: '"Çalışırsan" koşul (şart) yan cümlesidir.', difficulty: 2 },
                { id: 'tr_y3', question: '"O kitabı zaten okumuştum." cümlesinde fiil zamanı?', options: ['Miş\'li geçmişin hikâyesi', 'Geniş zaman', 'Gelecek zaman', 'Şimdiki zaman'], answer: 0, explanation: '"Okumuştum" geçmişte geçmiş zamanın hikâyesidir.', difficulty: 3 },
            ]
        },
    ],

    // ═════════════════════════════════════════════════════════════════════════════
    //  EĞİTİM BİLİMLERİ
    // ═════════════════════════════════════════════════════════════════════════════
    eb: [
        {
            id: 'eb_gelisim', label: 'Gelişim Psikolojisi',
            questions: [
                { id: 'eb_g1', question: 'Piaget\'ye göre 7-11 yaş dönemi hangisidir?', options: ['Somut İşlemler', 'Sezgiöncesi', 'Biçimsel İşlemler', 'Duyusal-Motor'], answer: 0, explanation: '7-11 yaş = Somut İşlemler Dönemi.', difficulty: 1 },
                { id: 'eb_g2', question: 'Vygotsky\'nin Yakınsak Gelişim Alanı (ZPD) neyi ifade eder?', options: ['Bağımsız ile yardımlı performans arası mesafe', 'Öğretmen rehberliği', 'Akran öğrenimi', 'Kalıcı öğrenme alanı'], answer: 0, explanation: 'ZPD: bağımsız çözüm ile potansiyel performans arasındaki aralık.', difficulty: 2 },
                { id: 'eb_g3', question: 'Erikson\'un gelişim kuramına göre okul çağı (6-12 yaş) krizi?', options: ['Başarı - Aşağılık', 'Girişimcilik - Suçluluk', 'Kimlik - Rol Karmaşası', 'Güven - Güvensizlik'], answer: 0, explanation: '6-12 yaş: Başarı (çalışkanlık) - Aşağılık duygusu krizi.', difficulty: 2 },
                { id: 'eb_g4', question: 'Freud\'a göre 6-12 yaş dönemine ne denir?', options: ['Latent Dönem', 'Fallik Dönem', 'Oral Dönem', 'Genital Dönem'], answer: 0, explanation: '6-12 yaş Latent (gizillik) dönemdir.', difficulty: 2 },
            ]
        },
        {
            id: 'eb_ogrenme', label: 'Öğrenme Kuramları',
            questions: [
                { id: 'eb_o1', question: 'Pavlov\'un klasik koşullanmasında koşulsuz uyarıcı nedir?', options: ['Et tozu', 'Zil sesi', 'Işık', 'Köpek'], answer: 0, explanation: 'Et tozu doğal uyarıcı (koşulsuz uyarıcı), zil koşullu uyarıcıdır.', difficulty: 1 },
                { id: 'eb_o2', question: 'Skinner\'ın edimsel koşullanmasında davranışı artıran unsur?', options: ['Pekiştireç', 'Ceza', 'Uyarıcı', 'Model'], answer: 0, explanation: 'Pekiştireç davranışın tekrarlanma olasılığını artırır.', difficulty: 1 },
                { id: 'eb_o3', question: 'Anlamlı öğrenme kavramını geliştiren eğitimci?', options: ['Ausubel', 'Bruner', 'Vygotsky', 'Piaget'], answer: 0, explanation: 'David Ausubel anlamlı sözel öğrenme kavramını geliştirdi.', difficulty: 2 },
                { id: 'eb_o4', question: 'Bloom taksonomisinde en üst düzey bilişsel hedef?', options: ['Yaratma', 'Değerlendirme', 'Analiz', 'Uygulama'], answer: 0, explanation: 'Yeni Bloom taksonomisinde en üst düzey "Yaratma"dır.', difficulty: 2 },
                { id: 'eb_o5', question: 'Olumlu transfer ne demektir?', options: ['Önceki öğrenmenin yeniyi kolaylaştırması', 'Olumsuz etki', 'Sıfır etki', 'Anlamsız öğrenme'], answer: 0, explanation: 'Olumlu transfer: önceki öğrenmenin yeni öğrenmeyi desteklemesi.', difficulty: 2 },
            ]
        },
        {
            id: 'eb_olcme', label: 'Ölçme & Değerlendirme',
            questions: [
                { id: 'eb_m1', question: 'Ölçme sonuçlarının tutarlılığı neyi ifade eder?', options: ['Güvenirlik', 'Geçerlik', 'Kullanışlılık', 'Ayırt edicilik'], answer: 0, explanation: 'Güvenirlik: tekrar ölçümlerin tutarlılığı.', difficulty: 1 },
                { id: 'eb_m2', question: 'Norm referanslı değerlendirmede başarı neye göre değerlendirilir?', options: ['Diğer öğrencilerin performansına', 'Belirlenen kriterlere', 'Kendi geçmişine', 'Öğretmen beklentisine'], answer: 0, explanation: 'Norm referanslı: gruptaki göreceli performansı esas alır.', difficulty: 2 },
                { id: 'eb_m3', question: 'Portfolyo değerlendirme hangi kategoriye girer?', options: ['Otantik değerlendirme', 'Geleneksel', 'Norm referanslı', 'Standart sınav'], answer: 0, explanation: 'Portfolyo gerçek performansı yansıtan otantik değerlendirmedir.', difficulty: 2 },
            ]
        },
        {
            id: 'eb_sinif', label: 'Sınıf Yönetimi & Öğretim',
            questions: [
                { id: 'eb_s1', question: '"Önleyici disiplin" ne anlama gelir?', options: ['Sorun çıkmadan önlem almak', 'Cezalandırmak', 'Sınıftan çıkarmak', 'Aileyi bilgilendirmek'], answer: 0, explanation: 'Önleyici disiplin istenmeyen davranışları önceden engeller.', difficulty: 2 },
                { id: 'eb_s2', question: 'Yapılandırmacı yaklaşımın özelliği değil olan hangisi?', options: ['Öğretmen merkezli öğretim', 'Aktif katılım', 'Bilginin yapılandırılması', 'Keşfetme'], answer: 0, explanation: 'Yapılandırmacı yaklaşım öğrenci merkezlidir.', difficulty: 2 },
                { id: 'eb_s3', question: 'Sokratik sorgulama yönteminin temel özelliği?', options: ['Soru-cevap diyaloğu', 'Dinleme', 'Yazma', 'Proje yapma'], answer: 0, explanation: 'Sokratik yöntem felsefi diyaloga dayalı soru-cevap tekniğidir.', difficulty: 2 },
            ]
        },
    ],

};

// Tüm soruları düz dizi olarak al (eski uyumluluk için)
export function getAllQuestions(categoryId) {
    const topics = QUIZ_DATA[categoryId] || [];
    return topics.flatMap(t => t.questions);
}

// Konu listesi
export function getTopics(categoryId) {
    return QUIZ_DATA[categoryId] || [];
}
