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
    aboutPreview: {
        title: 'TENTANG KAMI',
        milestones: [
            {
                year: '2006',
                text: 'Bermula dari Dongguan Jiyian Machinery Technology Co., LTD di Tiongkok, kami membangun fondasi manufaktur serta kemitraan dengan produsen mesin woodworking ternama untuk menghadirkan peralatan kayu solid, panel, dan suku cadang berstandar industri.',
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
    ctaBanner: {
        headlineLines: ['KEMBANGKAN', 'USAHA ANDA', 'SEKARANG'],
        image: '/images/hero-workshop.jpg',
        hoursNote: `${COMPANY_INFO.operationalHours.weekdays.id} • ${COMPANY_INFO.operationalHours.saturday.id} • ${COMPANY_INFO.operationalHours.holidays.id}`,
    },
};

export const HOME_MOCK_PROPS_EN = {
    hero: {
        eyebrow: 'Established 2006 in China, 2023 in Indonesia',
        titleParts: {
            topFirst: 'DIGITAL',
            topHighlight: 'PRECISION',
            bottomFirst: 'MAXIMUM',
            bottomAccent: 'CRAFT',
        },
        subtitle:
            'PT JIAN MACHINERY INDONESIA is your trusted partner for woodworking machinery needs. We connect SMEs to large-scale wood manufacturing industries with precise, reliable, and efficient CNC machines.',
        primaryCta: 'Consult via WhatsApp',
        secondaryCta: 'View Machines',
    },
    featuredProducts: {
        title: 'Our Featured',
        accent: 'Products',
        items: [
            {
                id: 'mh3248x120t',
                name: 'MH3248x120T Hot Press',
                description:
                    '3-layer hydraulic hot press machine with 120T pressure (2500×1300 mm platen, 54 kW heating) for wood door & veneer lamination.',
                image: '/images/produk/mh3248x120t.jpg',
                ctaLabel: 'View Details',
            },
            {
                id: 'asah-gergaji',
                name: 'JN870D Saw Grinder',
                description:
                    'Automatic saw blade grinding machine with digital touchscreen panel to keep production blades sharp and cutting accurately.',
                image: '/images/produk/asah-gergaji.jpg',
                ctaLabel: 'View Details',
            },
            {
                id: '069-ht7-t8',
                name: 'HT7-T8 12-Tool CNC Router',
                description:
                    'Automatic 12-tool nesting CNC router (2480×1240 mm working area, 7.5 kW vacuum pump) for single-pass furniture panel cutting.',
                image: '/images/produk/069.jpg',
                ctaLabel: 'View Details',
            },
            {
                id: '077-kl-468j',
                name: 'KL-468J Auto Edge Bander',
                description:
                    'Automatic Edge Banding at 17–25 m/min speed (0.4–3 mm tape thickness) for clean panel gluing and edge trimming.',
                image: '/images/produk/077.jpg',
                ctaLabel: 'View Details',
            },
        ],
    },
    aboutPreview: {
        title: 'ABOUT US',
        milestones: [
            {
                year: '2006',
                text: 'Starting from Dongguan Jiyian Machinery Technology Co., LTD in China, we built a manufacturing foundation and partnerships with leading woodworking machinery makers to deliver solid wood, panel, and industrial spare-part equipment.',
            },
            {
                year: '2023',
                text: 'PT JIAN MACHINERY INDONESIA officially began operations in Genuk District, Semarang, bringing integrated services from factory pre-sales planning, quality assurance, operator training, to complete spare parts for Indonesia’s woodworking industry.',
            },
        ],
        ctaLabel: 'Learn More',
        visionTitle: 'Our Vision',
        visionText:
            'To be the leading and trusted partner in modern CNC wood machinery technology to drive digitalization and efficiency across Indonesia’s woodworking and furniture industry.',
        missionTitle: 'Our Mission',
        missions: [
            {
                id: 'tech',
                title: 'Providing High-End Precision Technology',
                description:
                    'Delivering reliable, high-precision, and efficient CNC woodworking machinery across business scales (SMEs to large manufacturing plants).',
            },
            {
                id: 'after-sales',
                title: 'Best After-Sales & Technical Support',
                description:
                    'Providing responsive after-sales service, complete spare-parts availability, and an experienced technical support team.',
            },
            {
                id: 'education',
                title: 'Education & Knowledge Transfer',
                description:
                    'Providing comprehensive machine operation and maintenance training for customers to maximize workshop productivity and output quality.',
            },
            {
                id: 'custom',
                title: 'Integrated Customized Solutions',
                description:
                    'Offering business consultation and targeted machinery recommendations tailored to partner needs, budget, and production targets.',
            },
        ],
        image: '/images/factory-jian.jpg',
    },
    ctaBanner: {
        headlineLines: ['GROW YOUR', 'BUSINESS', 'NOW'],
        image: '/images/hero-workshop.jpg',
        hoursNote: `${COMPANY_INFO.operationalHours.weekdays.en} • ${COMPANY_INFO.operationalHours.saturday.en} • ${COMPANY_INFO.operationalHours.holidays.en}`,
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
            ctaLabel: 'Hubungi Layanan Purna Jual via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai layanan purna jual mesin.',
            subCards: [
                {
                    title: 'Respons Pelanggan Sesuai Jam Operasional',
                    description:
                        'Tim kami melayani pertanyaan teknis dan kebutuhan purna jual sesuai jam operasional perusahaan: Senin–Jumat pukul 08.00–16.00 dan Sabtu pukul 08.00–12.00 (tanggal merah libur).',
                },
                {
                    title: 'Dukungan Teknis & Debugging Mesin',
                    description:
                        'Memberikan bimbingan teknis, penyetelan awal (debugging), serta dukungan purna jual oleh tim teknisi berpengalaman agar performa mesin tetap terjaga.',
                },
                {
                    title: 'Jaminan Kualitas Penjualan',
                    description:
                        'Komitmen mutu unit mesin dan layanan berkelanjutan untuk menunjang kelancaran operasional industri perkayuan dan mebel Anda.',
                },
            ],
        },
        {
            id: 'suku-cadang',
            title: 'Suku Cadang',
            caption: '02 / Suku Cadang',
            image: '/images/produk/asah-gergaji.jpg',
            ctaLabel: 'Tanyakan Suku Cadang via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin menanyakan ketersediaan suku cadang (spare parts) mesin.',
            subCards: [
                {
                    title: 'Ketersediaan Suku Cadang Lengkap',
                    description:
                        'Mendukung penyediaan suku cadang kategori peralatan penggilingan & asah pisau, peralatan pengumpanan & konveyor, sistem pengisap debu, serta bahan aksesoris dan mata pisau habis pakai.',
                },
                {
                    title: 'Konsultasi Kecocokan Komponen',
                    description:
                        'Kirimkan informasi tipe mesin atau kebutuhan part Anda melalui WhatsApp resmi agar tim kami memastikan spesifikasi yang tepat.',
                },
                {
                    title: 'Layanan Pemesanan Sesuai Jam Operasional',
                    description:
                        'Pemesanan dan pengecekan suku cadang diproses setiap Senin–Jumat (08.00–16.00) dan Sabtu (08.00–12.00), kecuali tanggal merah.',
                },
            ],
        },
        {
            id: 'pelatihan',
            title: 'Pelatihan',
            caption: '03 / Pelatihan',
            image: '/images/hero-workshop.jpg',
            ctaLabel: 'Konsultasi Pelatihan via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai pelatihan operasional mesin.',
            subCards: [
                {
                    title: 'Edukasi & Transfer Pengetahuan',
                    description:
                        'Memberikan pelatihan operasional serta perawatan mesin secara komprehensif kepada pelanggan agar hasil produksi kayu lebih akurat dan konsisten.',
                },
                {
                    title: 'Pelatihan Operasional & Perawatan',
                    description:
                        'Membantu operator memahami pengoperasian mesin CNC kayu maupun peralatan konvensional serta langkah perawatan berkala untuk memaksimalkan produktivitas.',
                },
                {
                    title: 'Pendampingan Tim Berpengalaman',
                    description:
                        'Pelaksanaan dan koordinasi jadwal pelatihan dibantu langsung oleh tim teknisi kami sesuai kesepakatan operasional.',
                },
            ],
        },
        {
            id: 'kustomisasi',
            title: 'Kustomisasi',
            caption: '04 / Kustomisasi',
            image: '/images/produk/069.jpg',
            ctaLabel: 'Konsultasi Kustomisasi via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai rekomendasi & kustomisasi mesin.',
            subCards: [
                {
                    title: 'Perencanaan Pra-Penjualan Seluruh Pabrik',
                    description:
                        'Layanan konsultasi perencanaan kebutuhan mesin pabrik secara menyeluruh agar tata letak dan alur kerja workshop berjalan efisien.',
                },
                {
                    title: '4 Kategori Mesin & Peralatan Terpadu',
                    description:
                        'Menyediakan solusi kategori Peralatan Kayu Solid (A), Peralatan Panel (B), Peralatan Umum (C), hingga Suku Cadang Mesin (D).',
                },
                {
                    title: 'Sesuai Kebutuhan, Anggaran & Target Produksi',
                    description:
                        'Rekomendasi mesin yang tepat sasaran dari skala UMKM hingga industri manufaktur kayu skala besar sesuai kebutuhan spesifik mitra usaha.',
                },
            ],
        },
    ],
};

export const SERVICES_MOCK_PROPS_EN = {
    pageTitle: 'OUR SERVICES',
    quickCards: [
        {
            id: 'layanan-purna-jual',
            title: 'After-Sales Service',
            image: '/images/factory-jian.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'suku-cadang',
            title: 'Spare Parts',
            image: '/images/produk/asah-gergaji.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'pelatihan',
            title: 'Training',
            image: '/images/hero-workshop.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'kustomisasi',
            title: 'Customization',
            image: '/images/produk/069.jpg',
            ctaLabel: 'View Details',
        },
    ],
    sections: [
        {
            id: 'layanan-purna-jual',
            title: 'After-Sales Service',
            caption: '01 / After-Sales Service',
            image: '/images/factory-jian.jpg',
            ctaLabel: 'Contact After-Sales via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to inquire about after-sales machine service.',
            subCards: [
                {
                    title: 'Customer Response Within Operational Hours',
                    description:
                        'Our team handles technical inquiries and after-sales support during official operational hours: Monday–Friday 08:00–16:00 and Saturday 08:00–12:00 (closed on public holidays).',
                },
                {
                    title: 'Technical Support & Debugging',
                    description:
                        'Providing technical guidance, machine debugging, and after-sales support by experienced technicians to keep your machinery running reliably.',
                },
                {
                    title: 'Sales Quality Assurance',
                    description:
                        'Commitment to machine quality and continuous service support for Indonesia’s woodworking and furniture businesses.',
                },
            ],
        },
        {
            id: 'suku-cadang',
            title: 'Spare Parts',
            caption: '02 / Spare Parts',
            image: '/images/produk/asah-gergaji.jpg',
            ctaLabel: 'Inquire Spare Parts via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to inquire about machine spare parts.',
            subCards: [
                {
                    title: 'Complete Spare Parts Availability',
                    description:
                        'Supporting blade grinding equipment, feeding & conveyor equipment, dust collection systems, as well as consumable router bits and accessories.',
                },
                {
                    title: 'Component Compatibility Consultation',
                    description:
                        'Send your machine model or component details via official WhatsApp so our team can verify exact compatibility.',
                },
                {
                    title: 'Processed During Operational Hours',
                    description:
                        'Spare parts inquiries and orders are processed Monday–Friday (08:00–16:00) and Saturday (08:00–12:00), excluding public holidays.',
                },
            ],
        },
        {
            id: 'pelatihan',
            title: 'Training',
            caption: '03 / Training',
            image: '/images/hero-workshop.jpg',
            ctaLabel: 'Consult Training via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about operator training.',
            subCards: [
                {
                    title: 'Education & Knowledge Transfer',
                    description:
                        'Providing comprehensive operational and machine maintenance training to help customers achieve consistent, accurate woodworking output.',
                },
                {
                    title: 'Operation & Maintenance Guidance',
                    description:
                        'Helping operators master CNC and conventional wood machinery operation as well as routine care to maximize workshop productivity.',
                },
                {
                    title: 'Experienced Technical Team',
                    description:
                        'Training coordination and guidance are conducted by our experienced technical team based on agreed operational schedules.',
                },
            ],
        },
        {
            id: 'kustomisasi',
            title: 'Customization',
            caption: '04 / Customization',
            image: '/images/produk/069.jpg',
            ctaLabel: 'Consult Customization via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about machine customization & recommendations.',
            subCards: [
                {
                    title: 'Whole-Factory Pre-Sales Planning',
                    description:
                        'Comprehensive machinery planning consultation to ensure efficient factory layout and workshop production workflow.',
                },
                {
                    title: '4 Integrated Equipment Categories',
                    description:
                        'Covering Solid Wood Equipment (A), Panel Equipment (B), General Equipment (C), and Machine Spare Parts (D).',
                },
                {
                    title: 'Tailored to Needs, Budget & Output',
                    description:
                        'Targeted machinery recommendations from growing SMEs to large-scale wood manufacturers aligned with specific production goals.',
                },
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
    whoWeAre: {
        title: 'Siapakah',
        accent: 'Kami?',
        description: COMPANY_INFO.shortDescription,
    },
    sectionTitles: {
        history: 'Sejarah Perusahaan',
        visionMission: 'Visi dan Misi',
        visionCard: 'Visi',
        visionAccent: 'Kami',
        missionCard: 'Misi',
        missionAccent: 'Kami',
        organization: 'Struktur Organisasi',
        officeAddress: 'Alamat Kantor & Jam Operasional',
        operationalHoursLabel: 'Jam Operasional & Respons Pelanggan',
    },
    milestones: [
        {
            year: '2006',
            location: 'Dongguan, Tiongkok',
            description:
                'Dongguan Jiyian Machinery Technology Co., LTD berdiri pada tahun 2006 dengan fokus penjualan dan rekayasa mesin pertukangan kayu, bermitra dengan produsen ternama untuk menghadirkan peralatan kayu solid, panel, umum, serta suku cadang berkualitas.',
        },
        {
            year: '2023',
            location: 'Semarang, Indonesia',
            description:
                'PT JIAN MACHINERY INDONESIA resmi beroperasi di Kecamatan Genuk, Kota Semarang, membawa layanan terpadu mulai dari perencanaan pra-penjualan seluruh pabrik, penyediaan mesin CNC kayu, pelatihan operator, hingga suku cadang.',
        },
    ],
    vision: COMPANY_INFO.vision,
    missions: COMPANY_INFO.missions,
    organization: COMPANY_INFO.organization.map((member) => ({
        role: member.roleId,
        name: member.name,
    })),
};

export const ABOUT_MOCK_PROPS_EN = {
    hero: {
        title: 'ABOUT US',
        description:
            'Backed by Dongguan Jiyian Machinery Technology Co., LTD since 2006, PT JIAN MACHINERY INDONESIA operates in Semarang to connect SMEs through large-scale wood manufacturers with precise, reliable, and efficient CNC woodworking machinery.',
        image: '/images/factory-jian.jpg',
    },
    whoWeAre: {
        title: 'Who Are',
        accent: 'We?',
        description: HOME_MOCK_PROPS_EN.hero.subtitle,
    },
    sectionTitles: {
        history: 'Company History',
        visionMission: 'Vision and Mission',
        visionCard: 'Our',
        visionAccent: 'Vision',
        missionCard: 'Our',
        missionAccent: 'Mission',
        organization: 'Organization Structure',
        officeAddress: 'Office Address & Operational Hours',
        operationalHoursLabel: 'Operational Hours & Customer Response',
    },
    milestones: [
        {
            year: '2006',
            location: 'Dongguan, China',
            description:
                'Dongguan Jiyian Machinery Technology Co., LTD was founded in 2006 focusing on woodworking machinery sales and engineering, partnering with trusted manufacturers across solid wood, panel, general machinery, and spare parts.',
        },
        {
            year: '2023',
            location: 'Semarang, Indonesia',
            description:
                'PT JIAN MACHINERY INDONESIA officially began operations in Genuk District, Semarang, delivering whole-factory pre-sales planning, CNC woodworking machinery, operator training, and after-sales spare parts support.',
        },
    ],
    vision: HOME_MOCK_PROPS_EN.aboutPreview.visionText,
    missions: HOME_MOCK_PROPS_EN.aboutPreview.missions,
    organization: COMPANY_INFO.organization.map((member) => ({
        role: member.roleEn,
        name: member.name,
    })),
};
