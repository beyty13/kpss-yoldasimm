import React, { useState, useCallback, useMemo } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { CheckCircle2, XCircle, RotateCcw, Home, ChevronRight } from 'lucide-react';
import { GEO_LAYERS, getLayerData, normalize, CITY_POINTS } from '../data/geo_data';

const TR_GEO_URL = 'https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json';

const MAP_W = 550;
const MAP_H = 250;
const MAP_CFG = { center: [35, 39.2], scale: 1480 };

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ─── Zengin bilgi veri tabanı ────────────────────────────────────────────────
const CARD_DATA = {
    adana: { unlu: "Sabanci Merkez Camii", yemek: "Adana Kebabi", bilgi: "Turkiye 4. buyuk sehri; pamuk ve narenciye tarimiyla one cikar." },
    adiyaman: { unlu: "Nemrut Dagi heykelleri", yemek: "Katmer", bilgi: "UNESCO mirasi Nemrut Dagi bu ilin sinirindadir." },
    afyon: { unlu: "Afyon Kalesi", yemek: "Afyon Kaymagi", bilgi: "Tibbi hashas uretiminde Turkiye birinci siradadir." },
    agri: { unlu: "Agri Dagi 5137 m", yemek: "Keskek", bilgi: "Agri Dagi bu ilin simgesidir; efsaneyle dunya genelinde tanınmıştır." },
    amasya: { unlu: "Kral Kaya Mezarlari", yemek: "Amasya Elmasi", bilgi: "Strabo nun dogdugu yer; Osmanli sehzadelerinin yetistirildigi sehir." },
    ankara: { unlu: "Anitkabir", yemek: "Ankara Tava", bilgi: "Cumhuriyetin baskenti; Ataturk direktifiyle 1923 yilinda belirlendi." },
    antalya: { unlu: "Kaleici ve Duden Selalesi", yemek: "Piyaz", bilgi: "Turkiye nin turizm baskenti; her yil on milyonlarca turist agilar." },
    artvin: { unlu: "Artvin Kalesi", yemek: "Muhlama", bilgi: "Turkiye nin en cok yagis alan ve en yesil illerinden biri." },
    aydin: { unlu: "Efes Antik Kenti", yemek: "Cokertme Kebabi", bilgi: "Incir ve zeytin uretiminde lider; Efes antik kenti buradaydi." },
    balikesir: { unlu: "Ayvalik Sahili", yemek: "Bandirma Körizi", bilgi: "12 ilcesiyle Turkiye nin en fazla ilceli ilidir." },
    bilecik: { unlu: "Sogut - Osmanli Baslangici", yemek: "Yenisehir Ekmegi", bilgi: "Osmanli Devleti nin kuruldugu Sogut kasabasi bu ildedir." },
    bingol: { unlu: "Solhan Ormanlari", yemek: "Bingol Bali", bilgi: "Turkiye nin en temiz havasina ve en yesil dogasina sahip illerinden biri." },
    bitlis: { unlu: "Ahlat Selcuklu Mezarligi", yemek: "Merekse", bilgi: "Suphan Dagi bu ilin sinirindadir; Ahlat mezarligi UNESCO adayidir." },
    bolu: { unlu: "Abant Golu", yemek: "Eksili Beyin Corbasi", bilgi: "Bolu ascilari Osmanli saray mutfaginin temelini olusturmustur." },
    burdur: { unlu: "Burdur Golu ve Flamingolar", yemek: "Burdur Tarhana", bilgi: "Burdur Golu flamingo populasyonuyla onemli bir Ramsar alanidir." },
    bursa: { unlu: "Uludag ve Yesil Camii", yemek: "Iskender Kebabi", bilgi: "Osmanli ilk baskenti; ipek ve otomotiv sanayi merkezi." },
    canakkale: { unlu: "Truva Harabeleri", yemek: "Ezine Peyniri", bilgi: "Canakkale Bogazi bu ilde; antik Truva sehri burada yer almaktadir." },
    cankiri: { unlu: "Kaya Tuzu Magaralari", yemek: "Cankiri Ekmegi", bilgi: "Tuz magaralari sifali havası ile astim tedavisinde kullanilmaktadir." },
    corum: { unlu: "Hattusas - Hitit Baskenti", yemek: "Corum Leblebisi", bilgi: "Hitit baskenti Hattusas UNESCO Dunya Mirasi olarak listede yer alir." },
    denizli: { unlu: "Pamukkale Travertenleri", yemek: "Cal Peyniri", bilgi: "Beyaz kirectas terraslariyla unlu Pamukkale dünyanın gozde turistik noktasi." },
    diyarbakir: { unlu: "Diyarbakir Surlari", yemek: "Ciger Kebabi", bilgi: "Dunyanin en uzun bazalt surlarina sahip sehir; UNESCO Dunya Mirasi." },
    edirne: { unlu: "Selimiye Camii", yemek: "Tava Cigeri", bilgi: "Mimar Sinan eseri Selimiye Camii bu ilin en onemli tarihi yapisıdır." },
    elazig: { unlu: "Harput Kalesi", yemek: "Elazig Sillik", bilgi: "Karakaya Baraji golu kiyisindaki Harput tarihi bir yerlesimidir." },
    erzincan: { unlu: "Ilic Altin Madeni", yemek: "Tulum Peyniri", bilgi: "Turkiye nin kisi en sert illerinden biridir." },
    erzurum: { unlu: "Cifte Minareli Medrese", yemek: "Cag Kebabi", bilgi: "Turkiye nin en soguk ili; Dadaslarin yurdu olarak bilinir." },
    eskisehir: { unlu: "Odunpazari Tarihi Evler", yemek: "Ciborek", bilgi: "Turkiye nin en genc nufusuna sahip sehri; kultur ve sanat merkezi." },
    gaziantep: { unlu: "Zeugma Mozaik Muzesi", yemek: "Antep Baklavasi", bilgi: "Dunyanin en buyuk mozaik muzesi; UNESCO Gastronomi Kenti unvani var." },
    giresun: { unlu: "Giresun Adasi", yemek: "Laz Boregi", bilgi: "Findik anavatani; hazelnut kelimesi Giresun (Kerasous) adina dayanir." },
    gumushane: { unlu: "Karaca Magarasi", yemek: "Gumushane Pestili", bilgi: "Karaca Magarasi Turkiye nin en buyuk sarkiit-dikit magıralari arasinda." },
    hakkari: { unlu: "Cilo-Sat Daglari", yemek: "Hakkari Bali", bilgi: "Turkiye nin en az nufuslu ve en engebeli arazi yapisina sahip ilidir." },
    hatay: { unlu: "Saint Pierre Kilisesi", yemek: "Kunefe", bilgi: "13 farkli dini topluluk bir arada yasıyor; İlk Hristiyan kilisesi burada." },
    isparta: { unlu: "Gul Bahceleri", yemek: "Isparta Gulu Receli", bilgi: "Dunya gul yagi uretiminin yuzde 70 ini karsilar; Gul Sehri olarak bilinir." },
    mersin: { unlu: "Kiz Kalesi", yemek: "Tantuni", bilgi: "Turkiye nin en uzun kiyi seridinе sahip ili ve onemli konteyner limani." },
    istanbul: { unlu: "Ayasofya ve Topkapi Sarayi", yemek: "Balik Ekmek", bilgi: "Iki kitaya yayilan tek buyuksehir; 3 imparatorluga baskentlik yapti." },
    izmir: { unlu: "Efes Antik Kenti ve Kordon", yemek: "Boyoz", bilgi: "Antik Smyrna uzerine kurulan Izmir Ege tarihinin merkezi kentlerinden biri." },
    kars: { unlu: "Ani Harabeleri", yemek: "Kars Kasari", bilgi: "Ani Orta Cag in en buyuk sehirlerinden biri; UNESCO listesindedir." },
    kastamonu: { unlu: "Kastamonu Kalesi", yemek: "Kastamonu Pastirmasi", bilgi: "Turkiye nin ilk pastirmasinin yapildigi kent; tarihi ahsap mimarisiyle unlu." },
    kayseri: { unlu: "Erciyes Dagi ve Kapali Carsi", yemek: "Manti", bilgi: "Selcuklu kulturunun baskenti; en kucuk boyutlu Turk mantisiyla unludur." },
    kirklareli: { unlu: "Dupnisa Magarasi", yemek: "Kirklareli Koftesi", bilgi: "Trakya nin kuzeyi; Avrupa ile kara sinirinin bir bolumu bu ildedir." },
    kirsehir: { unlu: "Asikpasa Turbesi", yemek: "Kirsehir Kirmasi", bilgi: "Bektasilik merkezi; Haci Bektas Veli turbesi Nevsehir sinirındadır." },
    kocaeli: { unlu: "Seka Kagit Muzesi", yemek: "Izmit Pismaniyesi", bilgi: "Turkiye nin en buyuk organize sanayi bolgesi; Ford ve Hyundai fabrikalari." },
    konya: { unlu: "Mevlana Muzesi", yemek: "Etli Ekmek", bilgi: "Turkiye nin yuzolcumu en buyuk ili; Selcuklu medeniyetinin kalbi." },
    kutahya: { unlu: "Kutahya Cinileri", yemek: "Kutahya Sutlac", bilgi: "600 yillik cini gelenegiyle Cini Sehri olarak bilinir." },
    malatya: { unlu: "Aslantepe Hoyugu", yemek: "Malatya Kayisisi", bilgi: "Dunya kayisi uretiminin yuzde 40 ini tek basına karsilar." },
    manisa: { unlu: "Spil Dagi Kibele Aniti", yemek: "Mesir Macunu", bilgi: "Mesir Macunu UNESCO listesinde; tarihi bir gelenektir." },
    kahramanmaras: { unlu: "Dulkadirogullari Kulliyesi", yemek: "Maras Dondurması", bilgi: "Uzayan ve yapisan dondurmasiyla tüm dünyada bilinen Maras Dondurmasi." },
    mardin: { unlu: "Dara Antik Kenti", yemek: "Mardin Kaburga", bilgi: "2000 yillik tas mimarisi ve 8 farkli dini toplulukla UNESCO listesinde." },
    mugla: { unlu: "Bodrum Kalesi", yemek: "Bodrum Manda Kaymagi", bilgi: "Tekne turizmi merkezi; antik Halikarnassos bu ildeydi." },
    mus: { unlu: "Mus Ovasi", yemek: "Mus Peskutu", bilgi: "Turkiye nin en buyuk tarim ovalariindan birine sahiptir." },
    nevsehir: { unlu: "Kapadokya Peribacalari", yemek: "Testi Kebabi", bilgi: "Kapadokya merkezi; yeralti sehirleri ve balon turları ile meshurdur." },
    nigde: { unlu: "Ihlara Vadisi", yemek: "Nigde Elmasi", bilgi: "105 kilisesiyle Ihlara Vadisi bu ildedir; tarihı keşiş yuvalari mevcuttur." },
    ordu: { unlu: "Boztepe", yemek: "Ordu Findigi", bilgi: "Turkiye findik ihracatinin kalbi; Ordu findigi cografi isarete sahip." },
    rize: { unlu: "Rize Kalesi", yemek: "Rize Cayi", bilgi: "Turkiye cay uretiminin tamami bu ilden saglanir; Türkiye nin en yagisli ili." },
    sakarya: { unlu: "Sapanca Golu", yemek: "Sapanca Levregi", bilgi: "1999 depremi bu ilde yasandi; Kurtulus Savasinin onemli muharebeleri burada." },
    samsun: { unlu: "19 Mayis Anit Parki", yemek: "Samsun Pidesi", bilgi: "Kurtulus Savasini baslatan 19 Mayis 1919 Samsun dan basladi." },
    siirt: { unlu: "Siirt Ulucamii", yemek: "Siirt Buryani", bilgi: "Buryan kebabi tarihi firinlarda asili sekilde pisirilir; Siirt gelenegidir." },
    sinop: { unlu: "Sinop Cezaevi", yemek: "Sinop Kalkani", bilgi: "Antik filozofun dogdugu yer; Turkiye nin en kuzey noktasındaki ili." },
    sivas: { unlu: "Divrigi Camii UNESCO mirasi", yemek: "Sivas Koftesi", bilgi: "4 Eylul Sivas Kongresi burada toplandı; Divrigi Camii UNESCO Mirasi." },
    tekirdag: { unlu: "Namik Kemal Evi", yemek: "Tekirdag Koftesi", bilgi: "Trakya nin gururu Tekirdag Koftesi cografi isarete sahip bir yoresel lezzet." },
    tokat: { unlu: "Ballica Magarasi", yemek: "Tokat Kebabi", bilgi: "Ballica Magarasi Turkiye nin en buyuk dogal magarasindan biridir." },
    trabzon: { unlu: "Sumela Manastiri", yemek: "Trabzon Ekmegi", bilgi: "Karadeniz in buyuk liman kenti; Sumela manastiri kayaya oyulmustur." },
    tunceli: { unlu: "Munzur Vadisi Milli Parki", yemek: "Tunceli Bali", bilgi: "Turkiye nin en sarp illerinden biri; endemik Munzur Cicegi burada yetisir." },
    sanliurfa: { unlu: "Balikligol ve Gobeklitepe", yemek: "Lahmacun", bilgi: "MO 9600 lere uzanan Gobeklitepe insanligin bilinen ilk tapınak kompleksi." },
    usak: { unlu: "Usak Halisi", yemek: "Usak Sogus", bilgi: "Osmanli saray hallarinin cogu Usak ta dokunmus; 500 yillik halicllik gelenegei." },
    van: { unlu: "Van Kalesi ve Van Kedisi", yemek: "Van Otlu Peyniri", bilgi: "Van Kedisi dunyanin tek iki farkli renkli gozlu kedidir; bu ilin simgesidir." },
    yozgat: { unlu: "Camlik Muze Tren Gari", yemek: "Yozgat Corbasi", bilgi: "Ic Anadolu bozkir platosunda kurulu; tarihi agac mimarisi ile bilinir." },
    zonguldak: { unlu: "Uzun Mehmet Aniti", yemek: "Zonguldak Pidesi", bilgi: "Turkiye nin tas komuru uretim merkezi; Maden sehri olarak tarihe gecmistir." },
    aksaray: { unlu: "Ihlara Vadisi ve Hasan Dagi", yemek: "Aksaray Tarhana", bilgi: "Kapadokya nin bati kapisi; Hasan Dagi volkanik topraginda sarap uretimi var." },
    bayburt: { unlu: "Bayburt Kalesi", yemek: "Ci Borek", bilgi: "Turkiye nin en az nufuslu ili; Coruh Nehri vadisindeki kalesiyle meshur." },
    karaman: { unlu: "Binbirkilise", yemek: "Karaman Divle Peyniri", bilgi: "Karamanoglullari Turkcey ilk resmi dil ilan eden beyliktir." },
    kirikkale: { unlu: "Kirikkale Silah Fabrikasi", yemek: "Kirikkale Ekmegi", bilgi: "Turkiye savunma sanayinin onemli merkezlerinden biridir." },
    batman: { unlu: "Hasankeyf", yemek: "Batman Durumu", bilgi: "12000 yillik tarihin merkezi Hasankeyf artık büyük ölçüde baraj altindadir." },
    sirnak: { unlu: "Cudi Dagi", yemek: "Sirnak Meftuni", bilgi: "Habur Sinir Kapisi Turkiye nin en islek kara sinir kapisindan biridir." },
    bartin: { unlu: "Bartin Vadisi", yemek: "Bartin Inciri", bilgi: "Turkiye nin en kucuk illerinden; degerli Bartin inciri ile taninir." },
    ardahan: { unlu: "Cildir Golu", yemek: "Ardahan Bali", bilgi: "Turkiye nin en soguk ili; kisin Cildir Golu atmosferi dondurucu sogukta buzlanır." },
    igdir: { unlu: "Agri Dagi Manzarasi", yemek: "Igdir Kayisisi", bilgi: "Turkiye nin en sicak noktalari arasinda; nar ve kayisi uretiminde one cikar." },
    yalova: { unlu: "Termal Kaplıcalar", yemek: "Yalova Iskelesi Baligi", bilgi: "Istanbul a en yakin termal turizm merkezi; tarihi kaplicalariyla bilinir." },
    karabuk: { unlu: "Karabuk Demir-Celik", yemek: "Safranbolu Lokumu", bilgi: "Safranbolu ilcesi Osmanli konak mimarisiyle UNESCO Dunya Mirasi listesinde." },
    kilis: { unlu: "Ravanda Kalesi", yemek: "Kilis Kebabi", bilgi: "Turkiye nin en kucuk ikinci ili; zeytin ve sarap uretimiyle taninir." },
    osmaniye: { unlu: "Karatepe-Aslantas", yemek: "Osmaniye Kepsesi", bilgi: "Acik hava muzesi Karatepe-Aslantas taki Hitit yazitlari burada cozumlendi." },
    duzce: { unlu: "Kartalkaya Kayak Merkezi", yemek: "Duzce Findigi", bilgi: "1999 depremi bu ilde yasandi; orman alani en zengin iller arasindadir." },
    // Daglar
    agri_d: { unlu: "Buyuk Agri Zirvesi", yemek: "-", bilgi: "5137 m ile Turkiye nin en yuksek dagi; Buz cagi kalintilariyla Irak ve Iran sinirinda gorulebilir." },
    erciyes: { unlu: "Erciyes Kayak Merkezi", yemek: "-", bilgi: "3917 m yuksekligiyle Kayseri nin simgesi; Orta Dogu nun sayili kayak merkezlerinden." },
    suphan: { unlu: "Van Golu kuzeyi", yemek: "-", bilgi: "4058 m; Van Golu nun kuzeyindedir. Bitlis sinirinda yer alir." },
    kackar: { unlu: "Karadeniz Zirvesi", yemek: "-", bilgi: "3937 m; Dogu Karadeniz in en yuksek noktasi. Dagculuk ve trekking merkezi." },
    cilo: { unlu: "Guneydogu zirvesi", yemek: "-", bilgi: "4135 m; Cilo Dagi Guneydogu Anadolu nun en yuksek noktasidir; Hakkari ilindedir." },
    uludag: { unlu: "Bursa Kayak Merkezi", yemek: "-", bilgi: "2543 m; Bursanin kayak merkezi. Marmara nin en yuksek dagi ve milli park." },
    munzur: { unlu: "Munzur Vadisi MP", yemek: "-", bilgi: "3462 m; Tunceli sinirinda Munzur Vadisi Milli Parki ile unlu. Endemik turler barındirir." },
    // Akarsular
    kizilirmak: { unlu: "Kizilirmak Deltasi", yemek: "-", bilgi: "1355 km ile Turkiye nin en uzun ic nehri. Karadeniz e dokulur; Samsun deltasi flamingo yuvasidir." },
    firat: { unlu: "Ataturk Baraji", yemek: "-", bilgi: "1263 km; Basra Korfezi ne dokulur. Mezopotamya medeniyetinin kaynagi; 4 buyuk baraj besler." },
    dicle: { unlu: "Mezopotamya nehri", yemek: "-", bilgi: "523 km (TR ici); Basra Korfezi ne dokulur. Hezil Cayi (Zap) araciligiyla Irak sinir ozelligi." },
    sakarya_n: { unlu: "Sakarya Meydan Muharebesi", yemek: "-", bilgi: "824 km; Karadeniz e dokulur. Kurtuluş Savasi nin kritik Sakarya Meydan Muharebesi burada." },
    yesil: { unlu: "Yesilirmak Deltasi", yemek: "-", bilgi: "519 km; Carsamba Ovasi ni sularak Karadeniz e dokulur. Samsun yakininda deltasi var." },
    coruh: { unlu: "Coruh Baraji", yemek: "-", bilgi: "431 km; Gurtistandan Karadeniz e dokulur (sinir disi). Artvin de Deriner Barajı (249 m) yer alir." },
    aras: { unlu: "Hazar Denizi nehri", yemek: "-", bilgi: "548 km; Hazar Golu ne dokulur. Turkiye-Ermenistan sinir nehri; Kura ile birlesir." },
    murat: { unlu: "Firat kolu", yemek: "-", bilgi: "722 km; Firat in en buyuk kolu. Keban Baraji bu birleşme noktasinda kurulmustur." },
    seyhan: { unlu: "Seyhan Baraji", yemek: "-", bilgi: "560 km; Cukurova Ovasi ni sulayan can damari. Adana da denize dokulur." },
    ceyhan: { unlu: "Berke Baraji", yemek: "-", bilgi: "509 km; Akdeniz e dokulur. Kahramanmaras-Adana arasini sulayan onemli nehir." },
    menderes: { unlu: "Menderes Meanderi", yemek: "-", bilgi: "584 km; Ege ye dokulur. Mendereslenmek kelimesi bu nehrin kivrik yatagindan gelir." },
    meric: { unlu: "Sinir nehri", yemek: "-", bilgi: "Bulgaristan dan gelir; Ege ye dokulur. Yunanistan-Turkiye sinir nehri. Uzunkopru isimli koprusu var." },
    asi: { unlu: "Orontes nehri", yemek: "-", bilgi: "Suriye den gelir; Akdeniz e dokulur. Turkiye sinirları disina dokulen sinir olusturan nehirdir." },
    // Gecitler & Tuneller
    gulek: { unlu: "Kilikya Kapisi", yemek: "-", bilgi: "Adana ile Ic Anadolu yu birbirine baglayan tarihi gecit. İskender ve Napolyon orduları buradan gecmistir." },
    zigana: { unlu: "Karadeniz-Dogu gec.", yemek: "-", bilgi: "2025 m; Trabzon-Gumushane arasi. Karadeniz Bolgesinin Dogu ya acilan en onemli gecididir." },
    sakaltutan: { unlu: "Sivas-Erzincan gec.", yemek: "-", bilgi: "2170 m; Sivas ile Erzincan i baglayan yuksek gecit. Kis aylarinda kapanabilir." },
    kop: { unlu: "Bayburt-Erzurum gec.", yemek: "-", bilgi: "2392 m; Bayburt-Erzurum arasi cok yuksek ve tehlikeli daglik gecit." },
    ovit: { unlu: "Rize-Erzurum tuneli", yemek: "-", bilgi: "Turkiye nin en uzun tuneli (14.3 km). Rize ile Erzurum u baglar; 2640 m irtifada." },
    avrasya: { unlu: "Bogazici tup tüneli", yemek: "-", bilgi: "Istanbul Bogazi altindan gecen kara yolu tup gecidi. Avrupa-Asya otomobil baglantisi saglar." },
    cankurtaran: { unlu: "Hopa-Borcka tuneli", yemek: "-", bilgi: "Artvin ilinde Hopa-Borcka arasini baglar. Karadeniz sahil yolu kritik noktasi." },
    belen: { unlu: "Hatay-Iskenderun gec.", yemek: "-", bilgi: "Belen Gecidi Amanos Daglari ni asarak Hatay i Iskenderun a baglar. Stratejik gumruk kapisi yakini." },
    ilgaz_g: { unlu: "Kastamonu-Cankiri gec.", yemek: "-", bilgi: "1750 m; Ilgaz Daglari uzerinden gecen yol. Kastamonu ile Cankiri yi baglar." },
    pulumur: { unlu: "Erzincan-Tunceli gec.", yemek: "-", bilgi: "2260 m; Erzincan ile Tunceli yi baglayan dag gecidi. Kis aylarinda kapanabilir niteliktedir." },
    // Limanlar
    ist_l: { unlu: "Haydarpasa/Ambarli", yemek: "-", bilgi: "Turkiye nin en buyuk ticaret hacmine sahip limani. Ithalat ve ihracatta 1. sirada. Demiryolu var." },
    izmir_l: { unlu: "Alsancak Limani", yemek: "-", bilgi: "Hinterlanti cok genis; ihracat acisindan Turkiye de onemli. Demiryolu baglantisi mevcuttur." },
    mersin_l: { unlu: "Mersin Konteyner", yemek: "-", bilgi: "Turkiye nin en buyuk konteyner limani. Serbest ticaret, petrol ve dogalgaz ithalat limani." },
    samsun_l: { unlu: "Karadeniz ihracat hub", yemek: "-", bilgi: "Karadeniz Bolgesinin en buyuk ihracat limani; hinterlanti genis. Demiryolu baglantisi var." },
    zongul_l: { unlu: "Maden ihracat limani", yemek: "-", bilgi: "Tas komuru sayesinde gelismistir; demir-celik sanayine hizmet. Ham madde tasimaciligi yapilir." },
    isken_l: { unlu: "Celik sanayi limani", yemek: "-", bilgi: "Maden ve celik ihracatinda onemli; en genis kita sahanligi konumunda. Demiryolu var." },
    bartin_l: { unlu: "Asyaport Konteyner", yemek: "-", bilgi: "Turkiye nin ilk transit konteyner limanidir; hinterlanti genis. Demiryolu baglantisi mevcuttur." },
    sinop_l: { unlu: "Dogal liman", yemek: "-", bilgi: "Karadeniz in tek dogal limani; tombolo ozelligine sahip. Hinterlanti en dar; demiryolu yok." },
    trabzon_l: { unlu: "Iran transit limani", yemek: "-", bilgi: "Iran ile transit ticaret limani. Hinterlanti dar; demir yolu ile baglanmamistir." },
    bandirma: { unlu: "Bor madeni limani", yemek: "-", bilgi: "Bor isleme tesisi burada; bor minerali ihrac eden onemli liman. Demiryolu baglantisi var." },
    antalya_l: { unlu: "Yat ve marina limani", yemek: "-", bilgi: "Hinterlanti dardir; marina ve yat limani ozelligi tasir. Turizm odakli. Demiryolu yok." },
    // Sinir Kapilari
    kapikule: { unlu: "Avrupa giriş kapısı", yemek: "-", bilgi: "Bulgaristan siniri. Avrupa ya acilan kapı; Turkiye nin en islek kara sinir kapisidir. Demiryolu var." },
    habur: { unlu: "Orta Dogu kapisi", yemek: "-", bilgi: "Irak siniri; Orta Dogu ya acilan kapı. Turkiye nin Irak ile en islek sinir kapisidir. Sirnak." },
    gurbulak: { unlu: "Iran transit kapı", yemek: "-", bilgi: "Iran siniri Agri ili. Transit tasimaciligin en onemli Turkiye-Iran kapisidir. Gurbulak." },
    sarp: { unlu: "Gürcistan kapısı", yemek: "-", bilgi: "Gurtistan siniri Artvin. Yuk ve yolcu tasimaciliginda onemli. Demiryolu var." },
    kapikoy: { unlu: "Van-Iran demiryolu", yemek: "-", bilgi: "Van ilinden Iran a gecen demiryolu sinir kapisi. Kapikoy-Razi hatti uzerinde." },
    ipsala: { unlu: "Yunanistan kara kapisi", yemek: "-", bilgi: "Yunanistan sinirinda Edirne province. Avrupa otoyoluyla doğrudan baglanti saglar." },
    nusaybin: { unlu: "Suriye demiryolu gec.", yemek: "-", bilgi: "Mardin ilinde Suriye sinirinda; demiryolu kapisi ancak siyasi nedenlerle simdilik KAPALI." },
    akyaka: { unlu: "Ermenistan KAPALI", yemek: "-", bilgi: "Ermenistan ile olan sinir kapilarimiz siyasi sorunlar nedeniyle KAPALIDIR. Kars ili." },
    // Demiryolsuz iller
    nr_bursa: { unlu: "Buyuk sehir demiryolsuz", yemek: "-", bilgi: "Nufusuna gore Turkiye nin en buyuk sehri olmasina ragmen demiryolu baglantisindan yoksundur." },
    nr_antalya: { unlu: "Turizm baskenti", yemek: "-", bilgi: "Her yil 10 milyonun uzerinde turist agirlamasina ragmen demiryolu baglantisi bulunmamaktadir." },
    nr_mugla: { unlu: "Mavi yolculuk bolgesi", yemek: "-", bilgi: "Bodrum ve Marmaris i cevreleyen Mugla ili demiryolu sebekesine dahil degildir." },
    nr_trabzon: { unlu: "Karadeniz liman kenti", yemek: "-", bilgi: "Onemli bir liman kenti olmasina karsin demiryolu yoktur; hinterlandi dar kabul edilir." },
    nr_bolu: { unlu: "O-2 uzerinde fakat raysiz", yemek: "-", bilgi: "Bolu Dagi Tuneli ile TEM otoyolunda kritik konum; ancak demiryolu hatti bulunmamaktadir." },
    nr_tunceli: { unlu: "Ulasimi en zor il", yemek: "-", bilgi: "Engebeli terrain nedeniyle Turkiye nin ulasimi en guc illerinden biri; demiryolu yok." },
};

// ─── Harita üstünde overlay bilgi kartı ─────────────────────────────────────
function MapInfoOverlay({ point, isCity, onNext, isLast }) {
    const cd = CARD_DATA[point.id] || {};
    return (
        <>
            {/* Karanlık arka plan — harita tıklamalarını engeller */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 10,
                cursor: 'default', background: 'rgba(0,0,0,0.22)',
                borderRadius: 'inherit',
            }} />

            {/* Bilgi kartı */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%,-50%)',
                width: '94%', maxWidth: 380,
                zIndex: 20,
                background: 'rgba(8,15,38,0.97)',
                backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                borderRadius: 20,
                border: '1px solid rgba(16,185,129,0.55)',
                padding: '18px 18px 16px',
                boxShadow: '0 16px 48px rgba(0,0,0,0.72)',
            }}>
                {/* Başlık */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <CheckCircle2 size={18} className="text-success flex-shrink-0" />
                    <p style={{ fontSize: 15, fontWeight: 800, color: '#10B981', flex: 1, margin: 0 }}>{point.name}</p>
                    {isCity && point.plate && (
                        <span style={{
                            fontSize: 13, fontWeight: 900, color: 'rgba(255,255,255,0.78)',
                            background: 'rgba(255,255,255,0.12)', padding: '2px 8px', borderRadius: 8,
                        }}>
                            {String(point.plate).padStart(2, '0')}
                        </span>
                    )}
                </div>

                {/* Veri satırları */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {isCity && point.region && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)', width: 60, flexShrink: 0 }}>🗺️ Bölge</span>
                            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>{point.region}</span>
                        </div>
                    )}
                    {cd.unlu && (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)', width: 60, flexShrink: 0 }}>🏛️ Ünlü</span>
                            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)' }}>{cd.unlu}</span>
                        </div>
                    )}
                    {cd.yemek && cd.yemek !== '—' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)', width: 60, flexShrink: 0 }}>🍽️ Lezzet</span>
                            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)' }}>{cd.yemek}</span>
                        </div>
                    )}
                    <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />
                    {(cd.bilgi || point.desc) && (
                        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.64)', lineHeight: 1.65, margin: 0 }}>
                            {cd.bilgi || point.desc}
                        </p>
                    )}
                </div>

                {/* Sonraki butonu */}
                <button onClick={onNext} style={{
                    marginTop: 14, width: '100%', padding: '10px 0',
                    borderRadius: 12, fontSize: 13, fontWeight: 700,
                    color: '#818cf8',
                    background: 'rgba(99,102,241,0.15)',
                    border: '1px solid rgba(99,102,241,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    cursor: 'pointer',
                }}>
                    {isLast
                        ? '🏆 Sonuçları Gör'
                        : <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Sonraki <ChevronRight size={14} /></span>
                    }
                </button>
            </div>
        </>
    );
}

// ─── Harita wrapper ───────────────────────────────────────────────────────────
function TurkeyMapWrapper({ children, overlayContent }) {
    return (
        <div style={{
            position: 'relative', width: '100%', maxWidth: '100%',
            overflow: 'hidden', borderRadius: 14,
            border: '1px solid rgba(255,255,255,0.08)',
            background: '#0d1e45', boxSizing: 'border-box',
        }}>
            <ComposableMap projection="geoMercator" projectionConfig={MAP_CFG}
                width={MAP_W} height={MAP_H}
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: '100%' }}>
                {children}
            </ComposableMap>
            {overlayContent}
        </div>
    );
}

// ─── 81 İL ────────────────────────────────────────────────────────────────────
function CityBoundaryGame({ count, onFinish }) {
    const questions = useMemo(() => shuffle(CITY_POINTS).slice(0, count), []);
    const [idx, setIdx] = useState(0);
    const [phase, setPhase] = useState('ask');
    const [solvedNames, setSolvedNames] = useState(new Set());
    const [flashName, setFlashName] = useState(null);
    const [flashRed, setFlashRed] = useState(false);
    const [wrongCount, setWrongCount] = useState(0);
    const [results, setResults] = useState([]);

    const target = questions[idx];
    const totalWrong = results.reduce((s, r) => s + r.wrong, 0) + (phase === 'ask' ? wrongCount : 0);

    const getColor = useCallback((geoName) => {
        const norm = normalize(geoName);
        if (solvedNames.has(norm)) return '#10B981';
        if (flashName && normalize(flashName) === norm) return flashRed ? '#EF4444' : '#10B981';
        return '#e8dcc8';
    }, [solvedNames, flashName, flashRed]);

    const handleClick = useCallback((geo) => {
        if (phase !== 'ask') return;
        const geoName = geo.properties.name || geo.properties.NAME_1 || '';
        const norm = normalize(geoName);
        if (solvedNames.has(norm)) return;
        if (norm === normalize(target?.name || '')) {
            setSolvedNames(prev => new Set([...prev, norm]));
            setFlashName(geoName); setFlashRed(false);
            setResults(r => [...r, { ...target, wrong: wrongCount }]);
            setPhase('info');
        } else {
            setFlashName(geoName); setFlashRed(true);
            setWrongCount(c => c + 1);
            setTimeout(() => setFlashName(null), 600);
        }
    }, [phase, target, solvedNames, wrongCount]);

    const handleNext = () => {
        setFlashName(null); setWrongCount(0);
        if (idx + 1 >= questions.length) { onFinish([...results]); return; }
        setIdx(i => i + 1); setPhase('ask');
    };

    const overlay = phase === 'info' ? (
        <MapInfoOverlay
            point={results[results.length - 1] || target}
            isCity={true}
            onNext={handleNext}
            isLast={idx + 1 >= questions.length}
        />
    ) : null;

    return (
        <div className="space-y-3">
            <div className="flex justify-between text-xs">
                <span className="text-primary font-bold">{idx + 1}<span className="text-text-dim">/{questions.length}</span></span>
                <span className="text-text-dim">Hata: <strong className="text-accent">{totalWrong}</strong></span>
            </div>
            <div className="progress-bar" style={{ height: 5 }}>
                <div className="progress-fill transition-all duration-500" style={{ width: `${(idx / questions.length) * 100}%` }} />
            </div>
            <div className="card p-4 text-center">
                <p className="text-[10px] text-text-dim mb-1">📍 Haritada bu ili bul ve tıkla</p>
                <p className="text-3xl font-black text-text">{target?.name}</p>
                {phase === 'ask' && wrongCount > 0 && (
                    <p className="text-[10px] text-accent mt-1">{wrongCount} yanlış tıklama</p>
                )}
            </div>
            <TurkeyMapWrapper overlayContent={overlay}>
                <Geographies geography={TR_GEO_URL}>
                    {({ geographies }) => geographies.map(geo => {
                        const name = geo.properties.name || geo.properties.NAME_1 || '';
                        const fill = getColor(name);
                        return (
                            <Geography key={geo.rsmKey} geography={geo}
                                onClick={() => handleClick(geo)}
                                className="map-fill map-stroke"
                                strokeWidth={0.4}
                                style={{
                                    default: { outline: 'none', cursor: 'pointer' },
                                    hover: { outline: 'none', fill, cursor: 'pointer' },
                                    pressed: { outline: 'none', fill },
                                }}
                            />
                        );
                    })}
                </Geographies>
            </TurkeyMapWrapper>
            {phase === 'ask' && (
                <p className="text-center text-[10px] text-text-dim animate-pulse">
                    👆 {target?.name} iline tıkla
                </p>
            )}
        </div>
    );
}

// ─── NOKTA TIKLAMA ────────────────────────────────────────────────────────────
function PointClickGame({ layerId, count, onFinish }) {
    const layer = GEO_LAYERS.find(l => l.id === layerId);
    const allPoints = useMemo(() => getLayerData(layerId), [layerId]);
    const questions = useMemo(() => shuffle(allPoints).slice(0, Math.min(count, allPoints.length)), []);

    const [idx, setIdx] = useState(0);
    const [phase, setPhase] = useState('ask');
    const [solvedIds, setSolvedIds] = useState(new Set());
    const [flashId, setFlashId] = useState(null);
    const [flashOk, setFlashOk] = useState(false);
    const [wrongCount, setWrongCount] = useState(0);
    const [results, setResults] = useState([]);

    const target = questions[idx];
    const totalWrong = results.reduce((s, r) => s + r.wrong, 0) + (phase === 'ask' ? wrongCount : 0);

    const markerFill = (pt) => {
        if (solvedIds.has(pt.id)) return '#10B981';
        if (flashId === pt.id) return flashOk ? '#10B981' : '#EF4444';
        return pt.iconColor || layer?.iconColor || '#6366F1';
    };

    const handleMarkerClick = useCallback((pt) => {
        if (phase !== 'ask' || solvedIds.has(pt.id)) return;
        if (pt.id === target?.id) {
            setSolvedIds(prev => new Set([...prev, pt.id]));
            setFlashId(pt.id); setFlashOk(true);
            setResults(r => [...r, { ...target, wrong: wrongCount }]);
            setPhase('info');
        } else {
            setFlashId(pt.id); setFlashOk(false);
            setWrongCount(c => c + 1);
            setTimeout(() => setFlashId(null), 600);
        }
    }, [phase, target, solvedIds, wrongCount]);

    const handleNext = () => {
        setFlashId(null); setWrongCount(0);
        if (idx + 1 >= questions.length) { onFinish([...results]); return; }
        setIdx(i => i + 1); setPhase('ask');
    };

    const overlay = phase === 'info' ? (
        <MapInfoOverlay
            point={results[results.length - 1] || target}
            isCity={false}
            onNext={handleNext}
            isLast={idx + 1 >= questions.length}
        />
    ) : null;

    return (
        <div className="space-y-3">
            <div className="flex justify-between text-xs">
                <span>{layer?.emoji} <span className="text-primary font-bold">{idx + 1}</span>/{questions.length}</span>
                <span className="text-text-dim">Hata: <strong className="text-accent">{totalWrong}</strong></span>
            </div>
            <div className="progress-bar" style={{ height: 5 }}>
                <div className="progress-fill transition-all duration-500" style={{ width: `${(idx / questions.length) * 100}%` }} />
            </div>
            <div className="card p-4 text-center">
                <p className="text-[10px] text-text-dim mb-1">👇 Haritadaki simgeye tıkla</p>
                <p className="text-2xl font-black text-text">{target?.name}</p>
                {phase === 'ask' && wrongCount > 0 && (
                    <p className="text-[10px] text-accent mt-1">{wrongCount} yanlış tıklama</p>
                )}
            </div>
            <TurkeyMapWrapper overlayContent={overlay}>
                <Geographies geography={TR_GEO_URL}>
                    {({ geographies }) => geographies.map(geo => (
                        <Geography key={geo.rsmKey} geography={geo}
                            className="map-fill map-stroke"
                            strokeWidth={0.4}
                            style={{
                                default: { outline: 'none' },
                                hover: { outline: 'none', fill: '#d4c9b2' },
                                pressed: { outline: 'none' },
                            }}
                        />
                    ))}
                </Geographies>
                {questions.map(pt => (
                    <Marker key={pt.id} coordinates={[pt.lon, pt.lat]}
                        onClick={() => handleMarkerClick(pt)}
                        style={{ cursor: solvedIds.has(pt.id) ? 'default' : 'pointer' }}>
                        <circle r={solvedIds.has(pt.id) ? 8 : 7}
                            fill={markerFill(pt)}
                            stroke={solvedIds.has(pt.id) ? '#34D399' : 'rgba(255,255,255,0.4)'}
                            strokeWidth={1.5} style={{ transition: 'all 0.2s' }} />
                        <text textAnchor="middle" dy={4}
                            style={{ fontSize: 8, fill: 'white', fontWeight: 'bold', pointerEvents: 'none' }}>
                            {solvedIds.has(pt.id) ? '✓' : pt.icon || layer?.icon || '●'}
                        </text>
                    </Marker>
                ))}
            </TurkeyMapWrapper>
            {phase === 'ask' && (
                <p className="text-center text-[10px] text-text-dim animate-pulse">
                    👆 {target?.name} simgesine tıkla
                </p>
            )}
        </div>
    );
}

// ─── Sonuç ────────────────────────────────────────────────────────────────────
function ResultScreen({ results, layerLabel, onRestart, onHome }) {
    const perfect = results.filter(r => r.wrong === 0).length;
    const totalWrong = results.reduce((s, r) => s + r.wrong, 0);
    const pct = results.length > 0 ? Math.round((perfect / results.length) * 100) : 0;
    const medal = pct >= 90 ? '🏆' : pct >= 70 ? '🥇' : pct >= 50 ? '🥈' : '🥉';
    return (
        <div className="space-y-4 animate-fade-in">
            <h1 className="text-xl font-bold text-text pt-2">Sonuç — {layerLabel}</h1>
            <div className="card p-6 text-center">
                <div className="text-5xl mb-2">{medal}</div>
                <div className={`text-4xl font-black mb-1 ${pct >= 70 ? 'text-success' : pct >= 50 ? 'text-warning' : 'text-accent'}`}>%{pct}</div>
                <div className="text-xs text-text-dim">{perfect}/{results.length} hatasız · {totalWrong} hatalı tıklama</div>
                <div className="progress-bar mt-4" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 70 ? '#10B981' : '#F59E0B' }} />
                </div>
            </div>
            <div className="card p-4 max-h-64 overflow-y-auto space-y-1.5">
                {results.map((r, i) => (
                    <div key={i} className={`flex items-center justify-between p-2.5 rounded-xl border text-xs
                        ${r.wrong === 0 ? 'border-success/20 bg-success/5' : 'border-accent/20 bg-accent/5'}`}>
                        <div className="flex items-center gap-2">
                            {r.wrong === 0 ? <CheckCircle2 size={12} className="text-success" /> : <XCircle size={12} className="text-accent" />}
                            <span className="font-semibold text-text">{r.name}</span>
                            {r.region && <span className="text-text-dim text-[10px]">{r.region}</span>}
                        </div>
                        {r.wrong > 0 && <span className="text-accent font-bold">{r.wrong} hata</span>}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
                <button onClick={onRestart} className="btn-secondary flex items-center justify-center gap-2"><RotateCcw size={14} /> Tekrar</button>
                <button onClick={onHome} className="btn-primary flex items-center justify-center gap-2"><Home size={14} /> Menü</button>
            </div>
        </div>
    );
}

// ─── Kurulum ──────────────────────────────────────────────────────────────────
function SetupScreen({ onStart }) {
    const [selLayer, setSelLayer] = useState(null);
    const [count, setCount] = useState(10);
    const layer = GEO_LAYERS.find(l => l.id === selLayer);
    const maxCount = selLayer ? getLayerData(selLayer).length : 10;
    const counts = [...new Set([5, 10, 15, Math.min(20, maxCount)].filter(n => n <= maxCount))];
    return (
        <div className="space-y-5 animate-fade-in">
            <div className="pt-2">
                <h1 className="text-xl font-bold text-text">🗺️ Harita Oyunu</h1>
                <p className="text-text-muted text-sm">Katman seç — isim çıkar, haritada bul!</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {GEO_LAYERS.map(l => (
                    <button key={l.id} onClick={() => { setSelLayer(l.id); setCount(Math.min(10, getLayerData(l.id).length)); }}
                        className={`card p-3 text-center active:scale-95 transition-all ${selLayer === l.id ? `${l.bg} ${l.border} ring-1` : ''}`}>
                        <div className="text-xl mb-1">{l.emoji}</div>
                        <p className={`text-[10px] font-bold ${l.color}`}>{l.label}</p>
                        <p className="text-[9px] text-text-dim">{getLayerData(l.id).length} öğe</p>
                    </button>
                ))}
            </div>
            {selLayer && (
                <div className="card p-4 space-y-3 animate-fade-in">
                    <p className="text-xs text-text-dim">Soru sayısı</p>
                    <div className="flex gap-2">
                        {counts.map(n => (
                            <button key={n} onClick={() => setCount(n)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${count === n ? 'bg-primary/15 text-primary border-primary/40' : 'bg-surface border-border/40 text-text-dim'}`}>
                                {n}
                            </button>
                        ))}
                    </div>
                    <button onClick={() => onStart(selLayer, count)} className="btn-primary w-full flex items-center justify-center gap-2">
                        {layer?.emoji} Başla
                    </button>
                </div>
            )}
            <div className="card p-4 text-xs text-text-muted space-y-1">
                <p className="font-bold text-text mb-1">💡 Nasıl oynanır?</p>
                <p>🏙️ <strong className="text-text">İl modu:</strong> İl sınırına tıkla</p>
                <p>⛰️ <strong className="text-text">Diğer modlar:</strong> Simgeye tıkla</p>
                <p>✅ Doğruysa harita üstünde bilgi kartı çıkar</p>
            </div>
        </div>
    );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function GeoMapPractice() {
    const [phase, setPhase] = useState('setup');
    const [config, setConfig] = useState(null);
    const [results, setResults] = useState([]);
    const handleStart = (layerId, count) => { setConfig({ layerId, count }); setPhase('game'); };
    const handleFinish = (res) => { setResults(res); setPhase('result'); };
    const layer = config ? GEO_LAYERS.find(l => l.id === config.layerId) : null;
    const wrap = (child) => (
        <div style={{ maxWidth: '100%', overflowX: 'hidden', padding: '12px 12px 16px' }}>{child}</div>
    );
    if (phase === 'setup') return wrap(<SetupScreen onStart={handleStart} />);
    if (phase === 'game') {
        const { layerId, count } = config;
        return wrap(layerId === 'iller'
            ? <CityBoundaryGame count={count} onFinish={handleFinish} />
            : <PointClickGame layerId={layerId} count={count} onFinish={handleFinish} />
        );
    }
    if (phase === 'result') return wrap(
        <ResultScreen results={results} layerLabel={`${layer?.emoji} ${layer?.label}`}
            onRestart={() => handleStart(config.layerId, config.count)}
            onHome={() => setPhase('setup')} />
    );
}
