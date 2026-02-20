
// Türkiye 81 İl SVG Haritası
// ViewBox: "0 0 960 520"
// Koordinat dönüşümü: x=(lon-25.5)*48, y=(42.5-lat)*80
// Her il approximate polygon (geographic accuracy ~70%)

export const VIEWBOX = "0 0 960 520";

export const PROVINCE_PATHS = [
    // ─── MARMARA ───────────────────────────────────────────────────────────────
    { plate: 22, name: "Edirne", region: "Marmara", d: "M 29,24 L 77,24 L 77,128 L 50,132 L 29,120 Z" },
    { plate: 39, name: "Kırklareli", region: "Marmara", d: "M 77,24 L 120,20 L 125,72 L 100,80 L 77,72 Z" },
    { plate: 59, name: "Tekirdağ", region: "Marmara", d: "M 55,128 L 120,80 L 135,100 L 140,140 L 90,148 L 55,140 Z" },
    { plate: 34, name: "İstanbul", region: "Marmara", d: "M 120,80 L 200,84 L 210,120 L 190,136 L 140,140 L 120,120 Z" },
    { plate: 41, name: "Kocaeli", region: "Marmara", d: "M 200,84 L 244,88 L 248,136 L 210,136 L 200,120 Z" },
    { plate: 77, name: "Yalova", region: "Marmara", d: "M 168,136 L 210,136 L 208,160 L 168,158 Z" },
    { plate: 54, name: "Sakarya", region: "Marmara", d: "M 220,120 L 260,116 L 265,160 L 220,164 L 210,148 Z" },
    { plate: 81, name: "Düzce", region: "Karadeniz", d: "M 260,116 L 296,110 L 298,150 L 265,152 Z" },
    { plate: 14, name: "Bolu", region: "Karadeniz", d: "M 255,148 L 310,140 L 320,180 L 260,186 Z" },
    { plate: 16, name: "Bursa", region: "Marmara", d: "M 154,150 L 222,142 L 228,224 L 160,228 Z" },
    { plate: 11, name: "Bilecik", region: "Marmara", d: "M 222,142 L 260,148 L 258,220 L 228,220 Z" },
    { plate: 17, name: "Çanakkale", region: "Marmara", d: "M 12,148 L 82,148 L 88,250 L 42,256 L 12,220 Z" },
    { plate: 10, name: "Balıkesir", region: "Marmara", d: "M 60,220 L 162,216 L 172,290 L 82,300 L 60,270 Z" },

    // ─── EGE ────────────────────────────────────────────────────────────────────
    { plate: 45, name: "Manisa", region: "Ege", d: "M 72,240 L 172,230 L 180,320 L 100,326 L 72,290 Z" },
    { plate: 35, name: "İzmir", region: "Ege", d: "M 30,268 L 102,264 L 112,380 L 40,386 L 20,330 Z" },
    { plate: 43, name: "Kütahya", region: "Ege", d: "M 162,220 L 248,216 L 252,320 L 168,322 Z" },
    { plate: 64, name: "Uşak", region: "Ege", d: "M 152,290 L 200,286 L 208,352 L 152,354 Z" },
    { plate: 3, name: "Afyonkarahisar", region: "Ege", d: "M 200,248 L 300,244 L 304,358 L 200,360 Z" },
    { plate: 9, name: "Aydın", region: "Ege", d: "M 74,348 L 160,342 L 166,418 L 76,420 Z" },
    { plate: 20, name: "Denizli", region: "Ege", d: "M 138,328 L 228,322 L 236,424 L 140,428 Z" },
    { plate: 48, name: "Muğla", region: "Ege", d: "M 74,408 L 188,406 L 192,488 L 76,490 Z" },

    // ─── AKDENİZ ────────────────────────────────────────────────────────────────
    { plate: 32, name: "Isparta", region: "Akdeniz", d: "M 224,320 L 284,316 L 290,412 L 224,416 Z" },
    { plate: 15, name: "Burdur", region: "Akdeniz", d: "M 196,390 L 250,386 L 256,450 L 196,452 Z" },
    { plate: 7, name: "Antalya", region: "Akdeniz", d: "M 168,390 L 352,380 L 360,500 L 170,504 Z" },
    { plate: 42, name: "Konya", region: "İç Anadolu", d: "M 274,272 L 432,268 L 440,452 L 278,458 Z" },
    { plate: 70, name: "Karaman", region: "İç Anadolu", d: "M 330,380 L 432,376 L 438,462 L 330,464 Z" },
    { plate: 51, name: "Niğde", region: "İç Anadolu", d: "M 394,334 L 490,330 L 496,398 L 394,400 Z" },
    { plate: 33, name: "Mersin", region: "Akdeniz", d: "M 330,374 L 468,366 L 476,496 L 334,500 Z" },
    { plate: 1, name: "Adana", region: "Akdeniz", d: "M 432,344 L 528,340 L 536,448 L 432,452 Z" },
    { plate: 80, name: "Osmaniye", region: "Akdeniz", d: "M 502,348 L 544,344 L 550,440 L 502,442 Z" },
    { plate: 31, name: "Hatay", region: "Akdeniz", d: "M 488,412 L 540,408 L 544,512 L 486,514 Z" },
    { plate: 46, name: "Kahramanmaraş", region: "Akdeniz", d: "M 516,296 L 590,290 L 598,388 L 516,392 Z" },
    { plate: 79, name: "Kilis", region: "Güneydoğu Anadolu", d: "M 530,404 L 572,400 L 576,456 L 530,458 Z" },

    // ─── İÇ ANADOLU ─────────────────────────────────────────────────────────────
    { plate: 26, name: "Eskişehir", region: "İç Anadolu", d: "M 212,166 L 305,160 L 308,250 L 212,254 Z" },
    { plate: 6, name: "Ankara", region: "İç Anadolu", d: "M 296,148 L 396,142 L 402,270 L 296,274 Z" },
    { plate: 71, name: "Kırıkkale", region: "İç Anadolu", d: "M 368,168 L 420,164 L 424,236 L 368,238 Z" },
    { plate: 18, name: "Çankırı", region: "Karadeniz", d: "M 326,110 L 412,104 L 414,180 L 326,182 Z" },
    { plate: 40, name: "Kırşehir", region: "İç Anadolu", d: "M 374,226 L 449,222 L 452,284 L 374,286 Z" },
    { plate: 68, name: "Aksaray", region: "İç Anadolu", d: "M 376,284 L 450,280 L 454,358 L 376,360 Z" },
    { plate: 50, name: "Nevşehir", region: "İç Anadolu", d: "M 420,264 L 486,260 L 490,334 L 420,336 Z" },
    { plate: 38, name: "Kayseri", region: "İç Anadolu", d: "M 444,250 L 530,244 L 538,342 L 444,346 Z" },
    { plate: 66, name: "Yozgat", region: "İç Anadolu", d: "M 428,162 L 524,156 L 528,250 L 428,254 Z" },
    { plate: 58, name: "Sivas", region: "İç Anadolu", d: "M 504,180 L 645,174 L 650,318 L 504,322 Z" },

    // ─── KARADENİZ ──────────────────────────────────────────────────────────────
    { plate: 67, name: "Zonguldak", region: "Karadeniz", d: "M 268,56 L 326,52 L 328,116 L 268,118 Z" },
    { plate: 74, name: "Bartın", region: "Karadeniz", d: "M 314,44 L 362,40 L 364,100 L 314,102 Z" },
    { plate: 78, name: "Karabük", region: "Karadeniz", d: "M 326,82 L 374,78 L 376,136 L 326,138 Z" },
    { plate: 37, name: "Kastamonu", region: "Karadeniz", d: "M 350,24 L 445,18 L 448,138 L 350,142 Z" },
    { plate: 57, name: "Sinop", region: "Karadeniz", d: "M 432,8  L 524,4  L 526,108 L 432,112 Z" },
    { plate: 19, name: "Çorum", region: "Karadeniz", d: "M 396,56 L 500,50 L 502,178 L 396,182 Z" },
    { plate: 5, name: "Amasya", region: "Karadeniz", d: "M 444,96 L 524,90 L 526,180 L 444,182 Z" },
    { plate: 55, name: "Samsun", region: "Karadeniz", d: "M 474,18 L 574,12 L 576,140 L 474,144 Z" },
    { plate: 60, name: "Tokat", region: "Karadeniz", d: "M 484,110 L 588,106 L 592,206 L 484,210 Z" },
    { plate: 52, name: "Ordu", region: "Karadeniz", d: "M 546,50 L 618,46 L 622,158 L 546,162 Z" },
    { plate: 28, name: "Giresun", region: "Karadeniz", d: "M 590,92 L 666,88 L 668,180 L 590,182 Z" },
    { plate: 29, name: "Gümüşhane", region: "Karadeniz", d: "M 618,130 L 696,126 L 698,196 L 618,198 Z" },
    { plate: 61, name: "Trabzon", region: "Karadeniz", d: "M 656,84 L 732,80 L 734,154 L 656,156 Z" },
    { plate: 69, name: "Bayburt", region: "Karadeniz", d: "M 666,128 L 732,124 L 734,192 L 666,194 Z" },
    { plate: 53, name: "Rize", region: "Karadeniz", d: "M 706,66 L 768,62 L 770,124 L 706,126 Z" },
    { plate: 8, name: "Artvin", region: "Karadeniz", d: "M 754,52 L 808,48 L 810,122 L 754,124 Z" },

    // ─── DOĞU ANADOLU ───────────────────────────────────────────────────────────
    { plate: 24, name: "Erzincan", region: "Doğu Anadolu", d: "M 598,158 L 700,152 L 702,256 L 598,260 Z" },
    { plate: 62, name: "Tunceli", region: "Doğu Anadolu", d: "M 638,240 L 706,236 L 708,298 L 638,300 Z" },
    { plate: 23, name: "Elazığ", region: "Doğu Anadolu", d: "M 641,286 L 712,282 L 714,346 L 641,348 Z" },
    { plate: 44, name: "Malatya", region: "Doğu Anadolu", d: "M 582,298 L 648,294 L 650,370 L 582,372 Z" },
    { plate: 12, name: "Bingöl", region: "Doğu Anadolu", d: "M 697,234 L 762,230 L 764,296 L 697,298 Z" },
    { plate: 25, name: "Erzurum", region: "Doğu Anadolu", d: "M 705,112 L 812,108 L 814,240 L 705,242 Z" },
    { plate: 75, name: "Ardahan", region: "Doğu Anadolu", d: "M 826,56 L 874,52 L 876,116 L 826,118 Z" },
    { plate: 36, name: "Kars", region: "Doğu Anadolu", d: "M 790,50 L 852,46 L 854,190 L 790,192 Z" },
    { plate: 76, name: "Iğdır", region: "Doğu Anadolu", d: "M 860,162 L 928,158 L 930,214 L 860,216 Z" },
    { plate: 4, name: "Ağrı", region: "Doğu Anadolu", d: "M 818,192 L 910,188 L 912,266 L 818,268 Z" },
    { plate: 49, name: "Muş", region: "Doğu Anadolu", d: "M 762,268 L 832,264 L 834,330 L 762,332 Z" },
    { plate: 13, name: "Bitlis", region: "Doğu Anadolu", d: "M 794,316 L 862,312 L 864,380 L 794,382 Z" },
    { plate: 65, name: "Van", region: "Doğu Anadolu", d: "M 838,264 L 920,260 L 922,360 L 838,362 Z" },
    { plate: 30, name: "Hakkari", region: "Doğu Anadolu", d: "M 854,354 L 928,350 L 930,424 L 854,426 Z" },

    // ─── GÜNEYDOĞU ANADOLU ──────────────────────────────────────────────────────
    { plate: 2, name: "Adıyaman", region: "Güneydoğu Anadolu", d: "M 566,338 L 634,334 L 636,408 L 566,410 Z" },
    { plate: 27, name: "Gaziantep", region: "Güneydoğu Anadolu", d: "M 530,374 L 597,370 L 600,440 L 530,442 Z" },
    { plate: 63, name: "Şanlıurfa", region: "Güneydoğu Anadolu", d: "M 596,344 L 698,340 L 700,436 L 596,440 Z" },
    { plate: 21, name: "Diyarbakır", region: "Güneydoğu Anadolu", d: "M 690,316 L 796,312 L 798,408 L 690,410 Z" },
    { plate: 56, name: "Siirt", region: "Güneydoğu Anadolu", d: "M 790,356 L 850,352 L 852,406 L 790,408 Z" },
    { plate: 72, name: "Batman", region: "Güneydoğu Anadolu", d: "M 780,342 L 836,338 L 838,398 L 780,400 Z" },
    { plate: 47, name: "Mardin", region: "Güneydoğu Anadolu", d: "M 742,388 L 836,384 L 838,440 L 742,442 Z" },
    { plate: 73, name: "Şırnak", region: "Güneydoğu Anadolu", d: "M 818,400 L 890,396 L 892,462 L 818,464 Z" },
];

// Bölge renkleri
export const REGION_FILL = {
    "Marmara": "#4F46E5",
    "Ege": "#059669",
    "Akdeniz": "#D97706",
    "İç Anadolu": "#2563EB",
    "Karadeniz": "#0891B2",
    "Doğu Anadolu": "#DC2626",
    "Güneydoğu Anadolu": "#9333EA",
};

// İsme göre hızlı lookup
export const PROVINCE_BY_NAME = Object.fromEntries(
    PROVINCE_PATHS.map(p => [p.name, p])
);
