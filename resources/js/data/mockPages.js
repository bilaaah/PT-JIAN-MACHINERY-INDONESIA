import { COMPANY_INFO } from '../config/company.js';

export const HOME_MOCK_PROPS = {
    hero: {
        eyebrow: 'Berdiri 2006 di Tiongkok, 2023 di Indonesia',
        titleParts: {
            topFirst: 'PRESISI',
            topHighlight: 'DIGITAL',
            bottomFirst: 'KARYA',
            bottomAccent: 'MAKSIMAL',
        },
        subtitle: COMPANY_INFO.shortDescription,
        primaryCta: 'Konsultasi Via WhatsApp',
        secondaryCta: 'Lihat Mesin',
    },
    coreValues: {
        title: 'Nilai Utama',
        accent: 'Kami',
        subtitle:
            'PT JIAN MACHINERY INDONESIA berkomitmen menghadirkan mesin kayu solid, panel CNC, dan peralatan terpadu yang tangguh dengan layanan purna jual terpercaya.',
        items: [
            {
                number: '01',
                title: 'Presisi Pemotongan',
                description:
                    'Setiap unit mesin dirancang dengan struktur kokoh dan kontrol digital presisi tinggi untuk pemotongan kayu solid, panel kabinet, hingga ukiran 3D yang akurat.',
                image: '/images/cnc-machine.jpg',
                imageAlt: 'Mesin CNC kayu berpresisi tinggi PT Jian Machinery Indonesia',
            },
            {
                number: '02',
                title: 'Layanan Responsif',
                description:
                    'Didukung perencanaan pra-penjualan seluruh pabrik, jaminan kualitas penjualan, serta tim teknisi purna jual responsif untuk menjaga kelancaran produksi.',
                image: '/images/factory-jian.jpg',
                imageAlt: 'Fasilitas pabrik dan layanan responsif Jian Machinery',
            },
            {
                number: '03',
                title: 'Tersedia Suku Cadang',
                description:
                    'Stok lengkap peralatan penggilingan, motor spindle, konveyor, sistem pengisap debu, hingga mata pisau CNC habis pakai tersedia untuk pengiriman cepat.',
                image: '/images/cnc-machine.jpg',
                imageAlt: 'Ketersediaan suku cadang mesin CNC kayu',
            },
            {
                number: '04',
                title: 'Pelatihan Operator',
                description:
                    'Bimbingan teknis, debugging mesin, dan pelatihan operasional komprehensif langsung oleh teknisi berpengalaman hingga operator workshop Anda mahir.',
                image: '/images/hero-workshop.jpg',
                imageAlt: 'Pelatihan operator mesin CNC kayu bersama teknisi',
            },
            {
                number: '05',
                title: 'Kustomisasi',
                description:
                    'Solusi peralatan kayu solid (A), panel (B), umum (C), hingga suku cadang (D) yang disesuaikan dengan tata letak pabrik, target kapasitas, dan anggaran Anda.',
                image: '/images/edge-banding.jpg',
                imageAlt: 'Solusi kustomisasi lini mesin woodworking sesuai kebutuhan usaha',
            },
        ],
    },
    featuredProducts: {
        title: 'Produk Unggulan',
        accent: 'Kami',
        items: [
            {
                id: 'mh3248x120t',
                name: 'MH3248×120T Hot Press',
                description:
                    'Mesin press panas hidrolik 3 lapis bertekanan 120T (pelat 2500×1300 mm, 8 silinder terintegrasi anti-bocor) untuk laminasi pintu kayu & veneer.',
                image: '/images/product-hot-press.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: 'asah-gergaji',
                name: 'JN870D Saw Grinder',
                description:
                    'Mesin asah mata gergaji otomatis dengan panel kontrol layar sentuh digital untuk menjaga ketajaman serta presisi potongan pisau produksi.',
                image: '/images/product-saw-grinder.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: '069-ht7-t8',
                name: 'HT7-T8 Pembuka CNC 12 Alat',
                description:
                    'Mesin nesting CNC 12 alat otomatis (area kerja 2480×1240 mm, vacuum pump 7.5 kW) untuk pemotongan panel furniture sekali proses yang presisi.',
                image: '/images/cnc-machine.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: '077-kl-468j',
                name: 'KL-468J Pita Tepi Otomatis',
                description:
                    'Automatic Edge Banding berkecepatan 17–25 m/menit dengan pisau pre-milling berlian 35 mm untuk hasil pengeleman dan pemotongan tepi panel yang rapi.',
                image: '/images/edge-banding.jpg',
                ctaLabel: 'Lihat Detail',
            },
        ],
    },
    businessScales: {
        title: 'Pilih Mesin Sesuai Usaha Anda',
        items: [
            {
                id: 'umkm',
                title: 'UMKM',
                description:
                    'Pilihan mesin ringkas dan efisien seperti gergaji meja presisi MJ6128D atau pita tepi manual untuk pengrajin mebel dan bengkel kayu yang bertumbuh.',
                ctaLabel: 'Lihat Produk',
            },
            {
                id: 'menengah',
                title: 'Usaha Menengah',
                description:
                    'Kombinasi CNC Pembuka HT7-T8, mesin potong kayu solid JA-1210, dan pita tepi otomatis KL-468J untuk mempercepat proyek interior & kitchen set.',
                ctaLabel: 'Lihat Produk',
            },
            {
                id: 'manufaktur',
                title: 'Manufaktur',
                description:
                    'Lini produksi terintegrasi mulai dari CNC 5-sumbu, CNC bor 6 sisi, sistem bongkar-muat otomatis, hingga lini pengecatan dan pengisap debu terpusat.',
                ctaLabel: 'Lihat Produk',
            },
        ],
    },
    workflow: {
        title: 'Alur Kerja',
        steps: [
            {
                step: '01',
                title: 'Konsultasi Kebutuhan',
                description: 'Analisis alur produksi',
            },
            {
                step: '02',
                title: 'Rekomendasi Mesin',
                description: 'Layout & spesifikasi tepat',
            },
            {
                step: '03',
                title: 'Pengiriman dan Instalasi',
                description: 'Pasang & uji akurasi',
            },
            {
                step: '04',
                title: 'Pelatihan Operator',
                description: 'Bimbingan hingga mahir',
            },
            {
                step: '05',
                title: 'Perawatan dan Suku Cadang',
                description: 'Garansi & spare parts',
            },
        ],
    },
    testimonials: {
        title: 'Bukti dan Testimoni',
        items: [
            {
                id: 'testi-1',
                name: 'CV Karya Jati Jepara',
                quote:
                    'Mesin JA-1210 membuat produksi komponen kursi dan ukiran kayu solid jauh lebih cepat serta konsisten tanpa banyak sisa bahan.',
                image: '/images/cnc-machine.jpg',
            },
            {
                id: 'testi-2',
                name: 'PT Ruang Interior Semarang',
                quote:
                    'Kombinasi HT7-T8 dan edge banding KL-468J memangkas waktu produksi kitchen set kami hingga setengahnya. Teknisi di Genuk sangat responsif.',
                image: '/images/edge-banding.jpg',
            },
            {
                id: 'testi-3',
                name: 'PT Mebel Ekspor Nusantara',
                quote:
                    'Perencanaan layout pabrik sebelum instalasi hingga pelatihan operator berjalan sangat rapi. Stok suku cadangnya juga lengkap.',
                image: '/images/factory-jian.jpg',
            },
        ],
    },
    aboutPreview: {
        title: 'TENTANG KAMI',
        milestones: [
            {
                year: '2006',
                text: 'Bermula dari Dongguan Jiyian Machinery Technology Co., LTD di Tiongkok, kami membangun fondasi manufaktur serta kemitraan dengan produsen mesin woodworking ternama (SUBS, SUNMAC, JUNRAN, HUAWEI, HONFENG, BAOYING, dll.) untuk menghadirkan peralatan kayu solid, panel, dan suku cadang berstandar industri.',
            },
            {
                year: '2023',
                text: 'PT JIAN MACHINERY INDONESIA resmi beroperasi di Kecamatan Genuk, Kota Semarang, membawa layanan terpadu mulai dari perencanaan pra-penjualan seluruh pabrik, jaminan kualitas, pelatihan operator, hingga penyediaan suku cadang lengkap bagi industri perkayuan Indonesia.',
            },
        ],
        ctaLabel: 'Lihat Selengkapnya',
        visionTitle: 'Visi Kami',
        visionText: COMPANY_INFO.vision,
        missionTitle: 'Misi Kami',
        missions: COMPANY_INFO.missions,
        image: '/images/factory-jian.jpg',
    },
    faqs: {
        title: 'Frequently Asked Questions (FAQ)',
        items: [
            {
                id: 'faq-1',
                question: 'Apakah pembelian mesin CNC sudah termasuk instalasi dan pelatihan operator?',
                answer:
                    'Ya. Setiap pembelian unit mesin di PT Jian Machinery Indonesia sudah termasuk jasa instalasi, kalibrasi, serta pelatihan pengoperasian dan perawatan mesin hingga operator Anda siap produksi.',
            },
            {
                id: 'faq-2',
                question: 'Kategori mesin apa saja yang tersedia di PT Jian Machinery Indonesia?',
                answer:
                    'Kami menyediakan 4 kategori lengkap: (A) Peralatan Kayu Solid, (B) Peralatan Panel CNC & Edge Banding, (C) Peralatan Umum & Pengecatan, serta (D) Suku Cadang Mesin & Aksesoris Habis Pakai.',
            },
            {
                id: 'faq-3',
                question: 'Bagaimana dengan ketersediaan suku cadang (spare parts) dan garansi mesin?',
                answer:
                    'Kami menyediakan garansi resmi serta menyimpan stok suku cadang lengkap (spindle, pisau router, sabuk, sensor, pengisap debu, dll.) di gudang Semarang agar downtime workshop Anda minimal.',
            },
            {
                id: 'faq-4',
                question: 'Apakah tersedia layanan perencanaan layout pabrik sebelum membeli mesin?',
                answer:
                    'Ya. Salah satu pilar layanan utama kami adalah Perencanaan Pra-Penjualan Seluruh Pabrik untuk membantu menyusun alur produksi dan pemilihan kombinasi mesin yang paling efisien.',
            },
            {
                id: 'faq-5',
                question: 'Apakah spesifikasi mesin bisa disesuaikan dengan kebutuhan produksi workshop?',
                answer:
                    'Bisa. Kami menyediakan konsultasi bisnis dan kustomisasi konfigurasi mesin (area kerja, kapasitas spindle, Auto Tool Changer, hingga sistem bongkar-muat otomatis) sesuai target output Anda.',
            },
            {
                id: 'faq-6',
                question: 'Di mana lokasi kantor dan showroom PT Jian Machinery Indonesia?',
                answer: `Kantor dan showroom kami berlokasi di ${COMPANY_INFO.address}. Hubungi kami via WhatsApp di 0812-5225-9862 atau 0811-2917-136 untuk jadwal kunjungan.`,
            },
        ],
    },
    ctaBanner: {
        headlineLines: ['KEMBANGKAN', 'USAHA ANDA', 'SEKARANG'],
        image: '/images/hero-workshop.jpg',
    },
};

export const SERVICES_MOCK_PROPS = {
    hero: {
        badge: 'PENDUKUNG INDUSTRI KAYU PENYEDIA LAYANAN TERPADU',
        title: 'Layanan Terpadu untuk Keberlanjutan Produksi Anda',
        subtitle:
            'Menanggapi kebutuhan pelanggan dengan cepat dan penuh dedikasi. Kami mendampingi industri perkayuan Anda mulai dari perencanaan pra-penjualan seluruh pabrik, jaminan kualitas, hingga layanan purna jual jangka panjang.',
    },
    pillars: [
        {
            number: '01',
            title: 'Perencanaan Pra-Penjualan Seluruh Pabrik',
            description:
                'Berdasarkan produk berkualitas tinggi dan alur produksi di lokasi Anda, tim kami merancang solusi tata letak dan pemilihan mesin yang paling sesuai kebutuhan.',
        },
        {
            number: '02',
            title: 'Jaminan Kualitas Penjualan',
            description:
                'Memproduksi dan menghadirkan unit mesin sesuai standar industrialisasi, pemeriksaan mutu ketat, serta pembaruan teknologi yang stabil dan aman.',
        },
        {
            number: '03',
            title: 'Layanan Perhatian Purna Penjualan',
            description:
                'Mulai dari bimbingan teknis, debugging peralatan, perbaikan kerusakan, hingga pelacakan berkala demi menjamin kelancaran produksi Anda.',
        },
    ],
    services: [
        {
            id: 'konsultasi-kustom',
            number: '01',
            title: 'Konsultasi & Perencanaan Tata Letak Pabrik',
            description:
                'Analisis kebutuhan material, alur kerja workshop, dan anggaran investasi untuk merekomendasikan kombinasi mesin yang paling tepat sasaran.',
            highlights: ['Audit kebutuhan workshop', 'Rekomendasi ROI & kapasitas', 'Penyesuaian area kerja & spindle'],
        },
        {
            id: 'instalasi-kalibrasi',
            number: '02',
            title: 'Pengiriman, Instalasi & Kalibrasi Presisi',
            description:
                'Pengiriman unit yang aman hingga ke lokasi workshop Anda, dilanjutkan dengan perakitan, debugging, dan kalibrasi presisi oleh tim teknisi berpengalaman.',
            highlights: ['Instalasi langsung di lokasi', 'Uji akurasi & leveling mesin', 'Checklist standar keselamatan'],
        },
        {
            id: 'pelatihan-operator',
            number: '03',
            title: 'Edukasi & Pelatihan Operator Komprehensif',
            description:
                'Transfer pengetahuan langsung kepada tim operator Anda meliputi pengoperasian kontroler, alur file desain ke mesin, serta prosedur perawatan harian.',
            highlights: ['Pelatihan software & pengoperasian', 'Simulasi produksi nyata', 'Panduan perawatan berkala'],
        },
        {
            id: 'garansi-after-sales',
            number: '04',
            title: 'Layanan Purna Jual Bergaransi & Responsif',
            description:
                'Dukungan teknis cepat via konsultasi jarak jauh maupun kunjungan teknisi ke lokasi guna meminimalkan gangguan pada jadwal produksi Anda.',
            highlights: ['Garansi resmi unit mesin', 'Dukungan troubleshooting cepat', 'Jadwal maintenance berkala'],
        },
        {
            id: 'spare-parts',
            number: '05',
            title: 'Penyediaan Suku Cadang (Kategori D) Lengkap',
            description:
                'Stok komponen vital seperti mesin asah pisau, motor spindle, konveyor, sistem pengisap debu, mata pisau CNC, dan rel presisi tersedia untuk pengiriman cepat.',
            highlights: ['Komponen orisinal & bergaransi', 'Stok tersedia di gudang Semarang', 'Pengiriman cepat ke seluruh Indonesia'],
        },
        {
            id: 'upgrade-digitalisasi',
            number: '06',
            title: 'Kemitraan Merek Industri Kayu Terkemuka',
            description:
                'Bekerja sama dengan 10+ produsen mesin woodworking ternama (SUBS, SUNMAC, JUNRAN, HUAWEI, HONFENG, BAOYING, dll.) untuk menjamin teknologi mutakhir.',
            highlights: ['Peralatan kayu solid & panel', 'Lini amplas & pengecatan otomatis', 'Pendampingan ekspansi lini mesin'],
        },
    ],
    workflow: HOME_MOCK_PROPS.workflow,
};

export const ABOUT_MOCK_PROPS = {
    hero: {
        badge: 'PROFIL PERUSAHAAN • JIAN 吉安',
        title: 'Pendukung Industri Kayu Penyedia Layanan Terpadu',
        subtitle:
            'Didukung grup manufaktur Dongguan Jiyian Machinery Technology Co., LTD, PT JIAN MACHINERY INDONESIA hadir di Semarang untuk melayani pasar perkayuan Indonesia dengan mesin kayu solid, panel CNC, peralatan umum, serta suku cadang lengkap.',
    },
    milestones: [
        {
            year: '2006',
            location: 'Dongguan, Tiongkok',
            title: 'Dongguan Jiyian Machinery Technology Co., LTD',
            description:
                'Mengkhususkan diri dalam penjualan dan layanan mesin serta peralatan pertukangan kayu, bermitra dengan produsen terkemuka dalam dan luar negeri untuk menghadirkan teknologi canggih dan performa optimal.',
        },
        {
            year: '2023',
            location: 'Semarang, Indonesia',
            title: 'PT Jian Machinery Indonesia',
            description:
                'Beroperasi resmi di Kecamatan Genuk, Kota Semarang dengan jaringan dukungan grup internasional (Tiongkok, Vietnam, Indonesia) untuk melayani pelaku UMKM hingga manufaktur mebel skala besar.',
        },
    ],
    categories: COMPANY_INFO.productCategories,
    partnerBrands: COMPANY_INFO.partnerBrands,
    branches: COMPANY_INFO.branches,
    slogans: COMPANY_INFO.slogans,
    vision: COMPANY_INFO.vision,
    missions: COMPANY_INFO.missions,
};
