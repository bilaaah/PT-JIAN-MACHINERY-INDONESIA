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
                name: 'MH3248x120T Hot Press',
                description:
                    'Mesin press panas hidrolik 3 lapis bertekanan 120T (pelat 2500×1300 mm, daya pemanas 54 kW) untuk laminasi pintu kayu & veneer.',
                image: '/images/produk/mh3248x120t.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: 'asah-gergaji',
                name: 'JN870D Saw Grinder',
                description:
                    'Mesin asah mata gergaji otomatis dengan panel kontrol layar sentuh digital untuk menjaga ketajaman serta presisi potongan pisau produksi.',
                image: '/images/produk/asah-gergaji.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: '069-ht7-t8',
                name: 'HT7-T8 Pembuka CNC 12 Alat',
                description:
                    'Mesin nesting CNC 12 alat otomatis (area kerja 2480×1240 mm, vacuum pump 7.5 kW) untuk pemotongan panel furniture sekali proses.',
                image: '/images/produk/069.jpg',
                ctaLabel: 'Lihat Detail',
            },
            {
                id: '077-kl-468j',
                name: 'KL-468J Pita Tepi Otomatis',
                description:
                    'Automatic Edge Banding berkecepatan 17–25 m/menit (ketebalan pita 0.4–3 mm) untuk hasil pengeleman dan pemotongan tepi panel yang rapi.',
                image: '/images/produk/077.jpg',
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
                answer: `Kantor dan showroom kami berlokasi di ${COMPANY_INFO.address}. Hubungi kami via WhatsApp di ${COMPANY_INFO.whatsapp.primaryDisplay} untuk jadwal kunjungan.`,
            },
        ],
    },
    ctaBanner: {
        headlineLines: ['KEMBANGKAN', 'USAHA ANDA', 'SEKARANG'],
        image: '/images/hero-workshop.jpg',
    },
};

export const SERVICES_MOCK_PROPS = {
    pageTitle: 'LAYANAN KAMI',
    quickCards: [
        {
            id: 'layanan-purna-jual',
            title: 'Layanan Purna Jual',
            image: '/images/factory-jian.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'suku-cadang',
            title: 'Suku Cadang',
            image: '/images/produk/asah-gergaji.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'pelatihan',
            title: 'Pelatihan',
            image: '/images/hero-workshop.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'kustomisasi',
            title: 'Kustomisasi',
            image: '/images/produk/069.jpg',
            ctaLabel: 'Lihat Detail',
        },
    ],
    sections: [
        {
            id: 'layanan-purna-jual',
            title: 'Layanan Purna Jual',
            caption: '01 / Layanan Purna Jual',
            image: '/images/factory-jian.jpg',
            ctaLabel: 'Jadwalkan Kunjungan Teknisi',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin menjadwalkan kunjungan teknisi / layanan purna jual.',
            subCards: [
                {
                    title: 'Waktu Tanggap',
                    description:
                        'Tim teknis kami merespons laporan kendala mesin secara cepat melalui konsultasi jarak jauh (telepon/video) untuk diagnosa awal sebelum penanganan lapangan.',
                },
                {
                    title: 'Jadwal Kunjungan Teknisi',
                    description:
                        'Penjadwalan teknisi berpengalaman langsung ke workshop Anda untuk perbaikan, kalibrasi ulang sumbu, maupun perawatan berkala mesin CNC.',
                },
                {
                    title: 'Cakupan Wilayah',
                    description:
                        'Melayani area Semarang, Jawa Tengah, seluruh Pulau Jawa, hingga pengiriman teknisi ke luar pulau sesuai jadwal kerja sama.',
                    linkLabel: 'Lihat Zona',
                },
            ],
            tableTitle: 'Cakupan Wilayah Layanan Teknisi',
            tableHeaders: ['ZONA WILAYAH', 'ESTIMASI WAKTU TIBA', 'CAKUPAN AREA UTAMA'],
            tableRows: [
                ['Zona 1 — Jawa Tengah & DIY', '1 × 24 Jam (Hari Kerja)', 'Semarang, Demak, Jepara, Kudus, Solo, Yogyakarta'],
                ['Zona 2 — Jawa Barat & Jawa Timur', '1 – 2 Hari Kerja', 'Jabodetabek, Bandung, Cirebon, Surabaya, Pasuruan, Malang'],
                ['Zona 3 — Luar Pulau Jawa', '2 – 4 Hari Kerja (Terjadwal)', 'Sumatera, Kalimantan, Sulawesi, Bali & Kawasan Industri'],
            ],
        },
        {
            id: 'suku-cadang',
            title: 'Suku Cadang',
            caption: '02 / Suku Cadang',
            image: '/images/produk/asah-gergaji.jpg',
            ctaLabel: 'Pesan Suku Cadang',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin memesan suku cadang (spare parts) mesin kayu.',
            subCards: [
                {
                    title: 'Daftar Suku Cadang Umum',
                    description:
                        'Tersedia komponen vital mulai dari spindle motor, inverter, driver servo, mata pisau router, sabuk konveyor, hingga vacuum pump & dust collector.',
                    linkLabel: 'Lihat Daftar',
                },
                {
                    title: 'Cara Pemesanan',
                    description:
                        'Kirimkan foto komponen atau tipe model mesin Anda kepada tim kami agar kecocokan part dipastikan 100% sebelum pengiriman.',
                },
                {
                    title: 'Estimasi Ketersediaan',
                    description:
                        'Komponen fast-moving tersedia ready stock di gudang Semarang untuk pengiriman hari yang sama.',
                },
            ],
            tableTitle: 'Daftar Suku Cadang Umum',
            tableHeaders: ['KOMPONEN SUKU CADANG', 'STATUS KESEDIAAN', 'ESTIMASI PENGIRIMAN'],
            tableRows: [
                ['Spindle Motor, Inverter & Driver Servo', 'Ready Stock (Gudang Semarang)', '1 – 2 Hari Kerja'],
                ['Mata Pisau CNC, Collet, Sabuk & Sensor Limit', 'Ready Stock Lengkap', 'Hari yang Sama / Ekspedisi Kilat'],
                ['Vacuum Pump, Rel Linier & Sistem Pengisap Debu', 'Ready Stock / Indent Terjadwal', '1 – 3 Hari Kerja'],
            ],
            orderSteps: [
                {
                    title: 'Cara Pemesanan 1',
                    description:
                        'Hubungi tim kami via WhatsApp dengan menyebutkan model mesin serta foto bagian komponen yang dibutuhkan.',
                },
                {
                    title: 'Cara Pemesanan 2',
                    description:
                        'Teknisi memverifikasi kecocokan kode part, ketersediaan stok gudang Semarang, dan estimasi ongkos kirim.',
                },
                {
                    title: 'Cara Pemesanan 3',
                    description:
                        'Setelah konfirmasi pembayaran, suku cadang segera dikemas aman dan dikirim disertai panduan pemasangan.',
                },
            ],
        },
        {
            id: 'pelatihan',
            title: 'Pelatihan',
            caption: '03 / Pelatihan',
            image: '/images/hero-workshop.jpg',
            ctaLabel: 'Jadwalkan Pelatihan Operator',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin menjadwalkan pelatihan operator mesin CNC kayu.',
            subCards: [
                {
                    title: 'Materi Operasional & Perawatan',
                    description:
                        'Mencakup pengenalan kontroler mesin, alur file desain CAD/CAM ke G-Code, penyetelan pisau, serta perawatan harian mesin.',
                    linkLabel: 'Lihat Materi',
                },
                {
                    title: 'Durasi Pelatihan',
                    description:
                        'Program intensif terstruktur selama 2 hingga 5 hari kerja menyesuaikan kompleksitas unit mesin dan kesiapan operator di lapangan.',
                },
                {
                    title: 'Lokasi Pelaksanaan',
                    description:
                        'Dapat dilaksanakan langsung di workshop pelanggan bersamaan dengan instalasi unit maupun di showroom Semarang.',
                },
            ],
            tableTitle: 'Rincian Materi Operasional, Durasi & Lokasi Pelaksanaan',
            tableHeaders: ['MODUL PELATIHAN', 'DURASI', 'LOKASI & FOKUS PRAKTIK'],
            tableRows: [
                ['Pengenalan Mesin, Keselamatan & Kalibrasi Nol', 'Hari 1 (6 Jam)', 'Workshop Pelanggan — Setup & Uji Axis'],
                ['Desain CAD/CAM, Nesting & Simulasi Potong', 'Hari 2 – 3', 'Workshop / Showroom — Praktik Produksi Nyata'],
                ['Perawatan Harian, Pengasahan & Troubleshooting', 'Hari 4 – 5', 'Workshop Pelanggan — Checklist Mandiri Operator'],
            ],
        },
        {
            id: 'kustomisasi',
            title: 'Kustomisasi',
            caption: '04 / Kustomisasi',
            image: '/images/produk/069.jpg',
            ctaLabel: 'Konsultasi Kustomisasi Mesin',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai kustomisasi spesifikasi mesin.',
            subCards: [
                {
                    title: 'Alur Konsultasi Kebutuhan',
                    description:
                        'Pemetaan jenis material kayu solid atau panel, dimensi benda kerja, serta alur tata letak pabrik untuk menentukan spesifikasi paling efisien.',
                    linkLabel: 'Lihat Alur',
                },
                {
                    title: 'Anggaran',
                    description:
                        'Penyesuaian konfigurasi komponen (spindle, Auto Tool Changer, sistem bongkar muat) agar investasi seimbang dengan ROI usaha Anda.',
                },
                {
                    title: 'Target Produksi',
                    description:
                        'Perhitungan kapasitas output harian (unit/lembar per shift) agar lini mesin mampu mengejar target pesanan UMKM hingga pabrik ekspor.',
                },
            ],
            tableTitle: 'Alur Konsultasi Kebutuhan, Anggaran & Target Produksi',
            tableHeaders: ['TAHAP KONSULTASI', 'PARAMETER YANG DIBAHAS', 'HASIL UNTUK PELANGGAN'],
            tableRows: [
                ['1. Audit Material & Ruang', 'Jenis kayu/MDF, dimensi maksimum, daya listrik workshop', 'Rekomendasi tipe rangka & ukuran meja kerja'],
                ['2. Penyesuaian Anggaran', 'Opsi manual, semi-otomatis, hingga ATC & Auto Loading', 'Penawaran konfigurasi mesin paling efisien'],
                ['3. Proyeksi Output Produksi', 'Target kapasitas per hari, jumlah operator & layout pabrik', 'Rencana lini mesin siap ekspansi'],
            ],
        },
    ],
};

export const ABOUT_MOCK_PROPS = {
    hero: {
        title: 'TENTANG KAMI',
        description:
            'Didukung grup manufaktur Dongguan Jiyian Machinery Technology Co., LTD sejak 2006, PT JIAN MACHINERY INDONESIA hadir di Semarang untuk menjembatani pelaku UMKM hingga industri manufaktur kayu skala besar dengan mesin CNC yang presisi, handal, dan efisien serta layanan purna jual terpercaya.',
        image: '/images/factory-jian.jpg',
    },
    milestones: [
        {
            year: '2006',
            location: 'Tiongkok',
            image: '/images/hero-workshop.jpg',
            description:
                'Dongguan Jiyian Machinery Technology Co., LTD berdiri di Guangdong dengan fokus penjualan dan rekayasa mesin pertukangan kayu, bermitra dengan produsen ternama untuk menghadirkan peralatan kayu solid, panel, dan suku cadang berkualitas tinggi.',
        },
        {
            year: '2023',
            location: 'Semarang, Indonesia',
            image: '/images/factory-jian.jpg',
            description:
                'PT JIAN MACHINERY INDONESIA resmi beroperasi di Kecamatan Genuk, Kota Semarang, membawa layanan terpadu mulai dari perencanaan layout pabrik, penyediaan mesin CNC kayu, pelatihan operator, hingga stok suku cadang lokal.',
        },
    ],
    vision: COMPANY_INFO.vision,
    missions: COMPANY_INFO.missions,
    team: [
        { name: 'Manajemen Utama', role: 'Direksi & Strategi Bisnis', image: '/images/factory-jian.jpg' },
        { name: 'Konsultan Mesin Kayu', role: 'Perencanaan Layout Pabrik', image: '/images/hero-workshop.jpg' },
        { name: 'Kepala Teknisi CNC', role: 'Instalasi & Kalibrasi Presisi', image: '/images/cnc-machine.jpg' },
        { name: 'Tim Pelatihan Operator', role: 'Edukasi CAD/CAM & Produksi', image: '/images/hero-workshop.jpg' },
        { name: 'Layanan Purna Jual', role: 'Dukungan Teknis & Garansi', image: '/images/factory-jian.jpg' },
        { name: 'Divisi Suku Cadang', role: 'Gudang Spare Parts Semarang', image: '/images/produk/asah-gergaji.jpg' },
        { name: 'Divisi Mesin Panel', role: 'CNC Nesting & Edge Banding', image: '/images/produk/069.jpg' },
        { name: 'Logistik & Pengiriman', role: 'Distribusi Seluruh Indonesia', image: '/images/produk/077.jpg' },
    ],
    certifications: [
        { title: 'Legalitas Resmi PT Indonesia', subtitle: 'Terdaftar & Beroperasi di Semarang' },
        { title: 'Standar Mutu Pabrik', subtitle: 'Inspeksi Kualitas Sebelum Kirim' },
        { title: 'Garansi Unit & Layanan', subtitle: 'Jaminan Purna Jual Resmi' },
        { title: 'Mitra SUBS & SUNMAC', subtitle: 'Teknologi Kayu Solid & Pintu' },
        { title: 'Mitra HUAWEI & JUNRAN', subtitle: 'CNC 5-Sumbu & Industri' },
        { title: 'Mitra HONFENG & BAOYING', subtitle: 'Mesin Tenon & Milling Presisi' },
    ],
    facilities: [
        { title: 'Kantor Utama', image: '/images/factory-jian.jpg' },
        { title: 'Gudang & Logistik', image: '/images/hero-workshop.jpg' },
    ],
    activities: [
        { title: 'Showroom Mesin Semarang', image: '/images/factory-jian.jpg' },
        { title: 'Uji Kalibrasi CNC Router', image: '/images/cnc-machine.jpg' },
        { title: 'Instalasi Edge Banding', image: '/images/edge-banding.jpg' },
        { title: 'Pengujian Hot Press 120T', image: '/images/produk/mh3248x120t.jpg' },
        { title: 'Pelatihan Operator Workshop', image: '/images/hero-workshop.jpg' },
        { title: 'Pengasahan Pisau Presisi', image: '/images/produk/asah-gergaji.jpg' },
        { title: 'Setup Mesin Nesting 12 Alat', image: '/images/produk/069.jpg' },
        { title: 'Pengecekan Pita Tepi Otomatis', image: '/images/produk/077.jpg' },
        { title: 'Konsultasi Mitra Industri', image: '/images/hero-workshop.jpg' },
    ],
};
