import { COMPANY_INFO } from '../config/company.js';

export const HOME_MOCK_PROPS = {
    hero: {
        eyebrow: 'Berdiri 2006 di China, 2023 di Indonesia',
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
            'Teknologi Tepat untuk Hasil Kayu Lebih Akurat — Mitra Terbaik untuk Detail Sempurna Woodworking Anda.',
        items: [
            {
                number: '01',
                title: 'Teknologi Presisi High-End',
                description:
                    'Menghadirkan rangkaian mesin CNC kayu berteknologi mutakhir yang andal, presisi tinggi, dan efisien untuk berbagai skala usaha (UKM hingga industri manufaktur skala besar).',
                image: '/images/cnc-machine.jpg',
                imageAlt: 'Mesin CNC kayu berpresisi tinggi PT Jian Machinery Indonesia',
            },
            {
                number: '02',
                title: 'Dukungan Purna Jual Terbaik',
                description:
                    'Memberikan jaminan layanan purna jual (after-sales service) secara responsif serta didukung tim teknisi berpengalaman sesuai jam operasional perusahaan.',
                image: '/images/value-service.jpg',
                imageClass: '-scale-x-100 object-center',
                imageAlt: 'Dukungan teknis dan layanan purna jual PT Jian Machinery Indonesia',
            },
            {
                number: '03',
                title: 'Suku Cadang Lengkap',
                description:
                    'Menjamin ketersediaan suku cadang (spare parts) secara lengkap bersama dukungan tim teknisi berpengalaman untuk menjaga keandalan mesin Anda.',
                image: '/images/value-parts.jpg',
                imageClass: '-scale-x-100 object-center',
                imageAlt: 'Ketersediaan suku cadang lengkap mesin CNC kayu',
            },
            {
                number: '04',
                title: 'Edukasi & Pelatihan',
                description:
                    'Memberikan pelatihan operasional dan perawatan mesin secara komprehensif kepada pelanggan untuk memaksimalkan produktivitas dan hasil produksi kayu.',
                image: '/images/value-training.jpg',
                imageAlt: 'Pelatihan operasional dan perawatan mesin CNC kayu',
            },
            {
                number: '05',
                title: 'Solusi Kustomisasi Terintegrasi',
                description:
                    'Menyediakan konsultasi bisnis dan rekomendasi mesin yang tepat sasaran sesuai kebutuhan spesifik, anggaran, dan target produksi mitra usaha.',
                image: '/images/value-custom.jpg',
                imageAlt: 'Solusi kustomisasi mesin CNC kayu sesuai target produksi',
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
                    'Menjembatani pelaku UMKM dengan pilihan mesin CNC kayu yang presisi, handal, dan efisien sesuai kebutuhan spesifik serta anggaran usaha Anda — Mesin Tangguh, Potongan Akurat.',
                ctaLabel: 'Lihat Produk',
                href: '/produk',
            },
            {
                id: 'menengah',
                title: 'Usaha Menengah',
                description:
                    'Memberikan konsultasi bisnis dan rekomendasi mesin tepat sasaran beserta pelatihan operasional dan perawatan untuk memaksimalkan produktivitas serta hasil produksi kayu.',
                ctaLabel: 'Lihat Produk',
                href: '/produk',
            },
            {
                id: 'manufaktur',
                title: 'Manufaktur',
                description:
                    'Menghadirkan teknologi mesin CNC kayu modern untuk menggerakkan digitalisasi serta efisiensi industri perkayuan dan mebel dengan dukungan layanan purna jual terbaik.',
                ctaLabel: 'Lihat Produk',
                href: '/produk',
            },
        ],
    },
    aboutPreview: {
        title: 'TENTANG KAMI',
        milestones: [
            {
                year: '2006',
                text: 'Berdiri sejak tahun 2006 di China pada bidang penjualan mesin kayu (CNC), menghadirkan teknologi tepat untuk hasil kayu lebih akurat dan detail sempurna woodworking.',
            },
            {
                year: '2023',
                text: 'Berdiri di Indonesia pada tahun 2023 sebagai PT JIAN MACHINERY INDONESIA di Jl. Raya Semarang–Demak KM 5.5 No. 569, Kec. Genuk, Kota Semarang, untuk menjembatani pelaku UMKM hingga industri manufaktur kayu skala besar.',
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
        hoursNote: `${COMPANY_INFO.operationalHours.weekdays.id} • ${COMPANY_INFO.operationalHours.saturday.id} • ${COMPANY_INFO.operationalHours.holidays.id} • ${COMPANY_INFO.operationalHours.responsePolicy.id}`,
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
    coreValues: {
        title: 'Our Core',
        accent: 'Values',
        subtitle:
            'The Right Technology for More Accurate Wood Results — Your Best Partner for Perfect Woodworking Detail.',
        items: [
            {
                number: '01',
                title: 'High-End Precision Technology',
                description:
                    'Delivering a lineup of advanced CNC woodworking machines that are reliable, high-precision, and efficient across business scales (SMEs to large-scale manufacturing).',
                image: '/images/cnc-machine.jpg',
                imageAlt: 'High-precision CNC woodworking machine from PT Jian Machinery Indonesia',
            },
            {
                number: '02',
                title: 'Best After-Sales Support',
                description:
                    'Providing responsive after-sales service backed by an experienced technical team within our official operational hours.',
                image: '/images/value-service.jpg',
                imageClass: '-scale-x-100 object-center',
                imageAlt: 'After-sales technical support PT Jian Machinery Indonesia',
            },
            {
                number: '03',
                title: 'Complete Spare Parts',
                description:
                    'Ensuring comprehensive availability of spare parts alongside experienced technical support to maintain your CNC wood machinery performance.',
                image: '/images/value-parts.jpg',
                imageClass: '-scale-x-100 object-center',
                imageAlt: 'Complete CNC woodworking spare parts availability',
            },
            {
                number: '04',
                title: 'Education & Training',
                description:
                    'Providing comprehensive machine operation and maintenance training for customers to maximize productivity and woodworking output.',
                image: '/images/value-training.jpg',
                imageAlt: 'Comprehensive machine operation and maintenance training',
            },
            {
                number: '05',
                title: 'Integrated Customization',
                description:
                    'Providing business consultation and targeted machine recommendations tailored to specific partner needs, budget, and production targets.',
                image: '/images/value-custom.jpg',
                imageAlt: 'Customized CNC woodworking machinery solutions',
            },
        ],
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
    businessScales: {
        title: 'Choose Machines for Your Scale',
        items: [
            {
                id: 'umkm',
                title: 'SMEs (UMKM)',
                description:
                    'Connecting SMEs with precise, reliable, and efficient CNC woodworking machinery matched to your workshop needs and budget — Robust Machines, Accurate Cuts.',
                ctaLabel: 'View Products',
                href: '/produk',
            },
            {
                id: 'menengah',
                title: 'Medium Enterprise',
                description:
                    'Providing business consultation and targeted machine recommendations along with operation and maintenance training to maximize woodworking productivity.',
                ctaLabel: 'View Products',
                href: '/produk',
            },
            {
                id: 'manufaktur',
                title: 'Manufacturing',
                description:
                    'Delivering modern CNC wood machinery technology to drive digitalization and efficiency in the woodworking and furniture industry with responsive after-sales service.',
                ctaLabel: 'View Products',
                href: '/produk',
            },
        ],
    },
    aboutPreview: {
        title: 'ABOUT US',
        milestones: [
            {
                year: '2006',
                text: 'Established in 2006 in China focusing on CNC woodworking machinery sales, bringing the right technology for more accurate cuts and quality woodcraft.',
            },
            {
                year: '2023',
                text: 'Established in 2023 in Indonesia as PT JIAN MACHINERY INDONESIA at Jl. Raya Semarang–Demak KM 5.5 No. 569, Genuk, Semarang, connecting SMEs to large-scale wood manufacturing industries.',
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
        hoursNote: `${COMPANY_INFO.operationalHours.weekdays.en} • ${COMPANY_INFO.operationalHours.saturday.en} • ${COMPANY_INFO.operationalHours.holidays.en} • ${COMPANY_INFO.operationalHours.responsePolicy.en}`,
    },
};

export const SERVICES_MOCK_PROPS = {
    pageTitle: 'LAYANAN KAMI',
    quickCards: [
        {
            id: 'layanan-purna-jual',
            title: 'Layanan Purna Jual',
            image: '/images/value-service.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'suku-cadang',
            title: 'Suku Cadang',
            image: '/images/value-parts.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'pelatihan',
            title: 'Pelatihan',
            image: '/images/value-training.jpg',
            ctaLabel: 'Lihat Detail',
        },
        {
            id: 'kustomisasi',
            title: 'Kustomisasi',
            image: '/images/value-custom.jpg',
            ctaLabel: 'Lihat Detail',
        },
    ],
    sections: [
        {
            id: 'layanan-purna-jual',
            title: 'Layanan Purna Jual',
            caption: '01 / Layanan Purna Jual',
            image: '/images/value-service.jpg',
            ctaLabel: 'Hubungi Layanan Purna Jual via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai layanan purna jual mesin.',
            subCards: [
                {
                    title: 'Layanan Purna Jual Responsif',
                    description:
                        'Memberikan jaminan layanan purna jual (after-sales service) secara responsif untuk menunjang keandalan mesin CNC kayu Anda.',
                },
                {
                    title: 'Didukung Tim Teknisi Berpengalaman',
                    description:
                        'Menghadirkan dukungan layanan teknis terbaik yang ditangani oleh tim teknisi berpengalaman di bidang mesin kayu CNC.',
                },
                {
                    title: 'Respons Sesuai Jam Operasional',
                    description:
                        'Tim kami melayani konsultasi dan dukungan teknis pada Senin–Jumat pukul 08.00–16.00 dan Sabtu pukul 08.00–12.00 (tanggal merah libur).',
                },
            ],
        },
        {
            id: 'suku-cadang',
            title: 'Suku Cadang',
            caption: '02 / Suku Cadang',
            image: '/images/value-parts.jpg',
            ctaLabel: 'Tanyakan Suku Cadang via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin menanyakan ketersediaan suku cadang (spare parts) mesin.',
            subCards: [
                {
                    title: 'Ketersediaan Suku Cadang Lengkap',
                    description:
                        'Menjamin ketersediaan suku cadang (spare parts) yang lengkap sebagai bagian dari dukungan purna jual dan layanan teknis terbaik.',
                },
                {
                    title: 'Menjaga Keandalan & Efisiensi Mesin',
                    description:
                        'Mendukung mesin CNC kayu Anda tetap presisi, handal, dan efisien untuk operasional UMKM hingga industri manufaktur kayu skala besar.',
                },
                {
                    title: 'Pengecekan via WhatsApp Resmi',
                    description:
                        'Informasi dan kebutuhan suku cadang dilayani melalui WhatsApp resmi setiap Senin–Jumat (08.00–16.00) dan Sabtu (08.00–12.00), tanggal merah libur.',
                },
            ],
        },
        {
            id: 'pelatihan',
            title: 'Pelatihan',
            caption: '03 / Pelatihan',
            image: '/images/value-training.jpg',
            ctaLabel: 'Konsultasi Pelatihan via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai pelatihan operasional mesin.',
            subCards: [
                {
                    title: 'Edukasi & Transfer Pengetahuan',
                    description:
                        'Menghadirkan program edukasi dan transfer pengetahuan agar pelanggan menguasai teknologi mesin CNC kayu secara optimal.',
                },
                {
                    title: 'Pelatihan Operasional & Perawatan',
                    description:
                        'Memberikan pelatihan operasional serta perawatan mesin secara komprehensif kepada pelanggan untuk memaksimalkan produktivitas dan hasil produksi kayu.',
                },
                {
                    title: 'Hasil Kayu Lebih Akurat',
                    description:
                        'Membantu mitra usaha menerapkan teknologi tepat untuk hasil kayu lebih akurat dan detail sempurna woodworking Anda.',
                },
            ],
        },
        {
            id: 'kustomisasi',
            title: 'Kustomisasi',
            caption: '04 / Kustomisasi',
            image: '/images/value-custom.jpg',
            ctaLabel: 'Konsultasi Kustomisasi via WhatsApp',
            whatsappText:
                'Halo PT JIAN MACHINERY INDONESIA, saya ingin berkonsultasi mengenai rekomendasi & kustomisasi mesin.',
            subCards: [
                {
                    title: 'Solusi Kustomisasi Terintegrasi',
                    description:
                        'Menyediakan konsultasi bisnis untuk menentukan solusi mesin CNC kayu modern sesuai alur dan kebutuhan usaha Anda.',
                },
                {
                    title: 'Rekomendasi Mesin Tepat Sasaran',
                    description:
                        'Memberikan rekomendasi mesin yang tepat sasaran sesuai kebutuhan spesifik, anggaran, serta target produksi mitra usaha.',
                },
                {
                    title: 'Untuk UMKM hingga Skala Besar',
                    description:
                        'Menjembatani pelaku UMKM hingga industri manufaktur kayu skala besar dengan mesin-mesin yang presisi, handal, dan efisien.',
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
            image: '/images/value-service.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'suku-cadang',
            title: 'Spare Parts',
            image: '/images/value-parts.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'pelatihan',
            title: 'Training',
            image: '/images/value-training.jpg',
            ctaLabel: 'View Details',
        },
        {
            id: 'kustomisasi',
            title: 'Customization',
            image: '/images/value-custom.jpg',
            ctaLabel: 'View Details',
        },
    ],
    sections: [
        {
            id: 'layanan-purna-jual',
            title: 'After-Sales Service',
            caption: '01 / After-Sales Service',
            image: '/images/value-service.jpg',
            ctaLabel: 'Contact After-Sales via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to inquire about after-sales machine service.',
            subCards: [
                {
                    title: 'Responsive After-Sales Support',
                    description:
                        'Providing responsive after-sales service assurance to maintain the reliability of your CNC woodworking machinery.',
                },
                {
                    title: 'Experienced Technical Team',
                    description:
                        'Delivering top technical support handled by an experienced CNC woodworking machinery technical team.',
                },
                {
                    title: 'Response Within Operational Hours',
                    description:
                        'Our team handles inquiries and technical support Monday–Friday 08:00–16:00 and Saturday 08:00–12:00 (closed on public holidays).',
                },
            ],
        },
        {
            id: 'suku-cadang',
            title: 'Spare Parts',
            caption: '02 / Spare Parts',
            image: '/images/value-parts.jpg',
            ctaLabel: 'Inquire Spare Parts via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to inquire about machine spare parts.',
            subCards: [
                {
                    title: 'Complete Spare Parts Availability',
                    description:
                        'Guaranteeing comprehensive spare parts availability as part of our best after-sales and technical support.',
                },
                {
                    title: 'Maintaining Precision & Efficiency',
                    description:
                        'Keeping your CNC wood machinery precise, reliable, and efficient for both SMEs and large-scale wood manufacturers.',
                },
                {
                    title: 'Verified via Official WhatsApp',
                    description:
                        'Spare parts inquiries are served via official WhatsApp Monday–Friday (08:00–16:00) and Saturday (08:00–12:00), excluding public holidays.',
                },
            ],
        },
        {
            id: 'pelatihan',
            title: 'Training',
            caption: '03 / Training',
            image: '/images/value-training.jpg',
            ctaLabel: 'Consult Training via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about operator training.',
            subCards: [
                {
                    title: 'Education & Knowledge Transfer',
                    description:
                        'Delivering education and knowledge transfer so customers master modern CNC wood machinery operation effectively.',
                },
                {
                    title: 'Operation & Maintenance Training',
                    description:
                        'Providing comprehensive machine operation and maintenance training to maximize productivity and woodworking output.',
                },
                {
                    title: 'More Accurate Wood Results',
                    description:
                        'Helping partners apply the right technology for more accurate woodcuts and seamless woodworking detail.',
                },
            ],
        },
        {
            id: 'kustomisasi',
            title: 'Customization',
            caption: '04 / Customization',
            image: '/images/value-custom.jpg',
            ctaLabel: 'Consult Customization via WhatsApp',
            whatsappText:
                'Hello PT JIAN MACHINERY INDONESIA, I would like to consult about machine customization & recommendations.',
            subCards: [
                {
                    title: 'Integrated Customization Solutions',
                    description:
                        'Offering business consultation to determine modern CNC woodworking machinery solutions aligned with your needs.',
                },
                {
                    title: 'Targeted Machine Recommendations',
                    description:
                        'Providing accurate machine recommendations tailored to specific partner needs, budget, and production targets.',
                },
                {
                    title: 'For SMEs to Large-Scale Industry',
                    description:
                        'Bridging SMEs through large-scale wood manufacturers with precise, reliable, and efficient machinery.',
                },
            ],
        },
    ],
};

export const ABOUT_MOCK_PROPS = {
    hero: {
        title: 'TENTANG KAMI',
        description:
            'Didirikan pada tahun 2006 di China dan tahun 2023 di Indonesia, PT JIAN MACHINERY INDONESIA bergerak di bidang penjualan mesin kayu (CNC) — menjembatani pelaku UMKM hingga industri manufaktur kayu skala besar dengan mesin-mesin yang presisi, handal, dan efisien.',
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
            location: 'China',
            description:
                'Didirikan pada tahun 2006 di China dengan fokus penjualan mesin kayu (CNC) berteknologi tepat untuk hasil kayu lebih akurat dan detail sempurna woodworking.',
        },
        {
            year: '2023',
            location: 'Indonesia — Semarang',
            description:
                'Didirikan di Indonesia pada tahun 2023 sebagai PT JIAN MACHINERY INDONESIA di Jl. Raya Semarang–Demak KM 5.5 No. 569, Kec. Genuk, Kota Semarang, untuk melayani kebutuhan mesin kayu presisi dari UMKM hingga skala besar.',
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
            'Established in 2006 in China and 2023 in Indonesia, PT JIAN MACHINERY INDONESIA specializes in CNC woodworking machinery sales — connecting SMEs through large-scale wood manufacturers with precise, reliable, and efficient machines.',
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
            location: 'China',
            description:
                'Established in 2006 in China focusing on CNC woodworking machinery sales with the right technology for more accurate woodcuts and quality craft.',
        },
        {
            year: '2023',
            location: 'Indonesia — Semarang',
            description:
                'Established in Indonesia in 2023 as PT JIAN MACHINERY INDONESIA at Jl. Raya Semarang–Demak KM 5.5 No. 569, Genuk, Semarang, serving precision CNC machinery needs from SMEs to large-scale factories.',
        },
    ],
    vision: HOME_MOCK_PROPS_EN.aboutPreview.visionText,
    missions: HOME_MOCK_PROPS_EN.aboutPreview.missions,
    organization: COMPANY_INFO.organization.map((member) => ({
        role: member.roleEn,
        name: member.name,
    })),
};
