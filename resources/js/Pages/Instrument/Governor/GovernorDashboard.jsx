
import React from 'react';
import GovernorLayout from '@/Pages/Instrument/Governor/GovernorLayout';
import {
    Settings,
    Wrench,
    Cog,
    Gauge,
    CalendarDays,
    FileText,
    ChartNoAxesColumnIncreasing,
    Layers3,
} from 'lucide-react';

const GovernorDashboard = ({ stats = {} }) => {
   
    const cards = [
        {
            title: 'Total Governor',
            value: stats.total,
            description: 'Total seluruh data governor',
            image: '/governor/turbine.jpg',
            icon: Settings,
            color: 'blue',
        },
        {
            title: 'Governor 1A',
            value: stats.governor_1a,
            description: 'Jumlah governor pabrik 1A',
            image: '/governor/governor-1a.jpg',
            icon: Wrench,
            color: 'indigo',
        },
        {
            title: 'Governor 1B',
            value: stats.governor_1b,
            description: 'Jumlah governor pabrik 1B',
            image: '/governor/governor-1b.jpg',
            icon: Cog,
            color: 'cyan',
        },
    ];


    const colorStyles = {
        blue: {
            accent: 'bg-blue-600',
            value: 'text-blue-700',
            icon: 'bg-blue-100 text-blue-700',
        },
        indigo: {
            accent: 'bg-indigo-600',
            value: 'text-indigo-700',
            icon: 'bg-indigo-100 text-indigo-700',
        },
        cyan: {
            accent: 'bg-cyan-600',
            value: 'text-cyan-700',
            icon: 'bg-cyan-100 text-cyan-700',
        },
    };

    const features = [
        {
            title: 'Monitoring Inventaris',
            subtitle: 'Informasi jumlah peralatan',
            icon: Gauge,
        },
        {
            title: 'Masa Berlaku Kalibrasi',
            subtitle: 'Pemantauan sertifikat',
            icon: CalendarDays,
        },
        {
            title: 'Dokumentasi Peralatan',
            subtitle: 'Data dan dokumen alat',
            icon: FileText,
        },
        {
            title: 'Status & Rekapitulasi',
            subtitle: 'Ringkasan kondisi alat',
            icon: ChartNoAxesColumnIncreasing,
        },
    ];

    return (
        <GovernorLayout>
            <div className="min-h-screen space-y-6 bg-slate-50/60 p-4 sm:p-6 lg:p-8">

                {/* HERO BANNER */}
                <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-r from-[#082F60] via-[#104D83] to-[#1674B8] shadow-md">

                    <img
                        src="/governor/banner.jpg"
                        alt="Governor Industrial Equipment"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
                    />

                    <div className="absolute inset-0 -z-15 bg-gradient-to-r from-[#082F60] via-[#082F60]/95 to-[#082F60]/20" />

                    <div className="relative flex min-h-[260px] flex-col justify-center gap-6 p-7 sm:min-h-[290px] sm:p-10 lg:flex-row lg:items-center lg:justify-between">

                        <div className="max-w-2xl">
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-200 sm:text-sm">
                                Instrument Management System
                            </p>

                            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Governor Dashboard
                            </h1>

                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                                Ringkasan inventaris dan data peralatan
                                governor di area Pabrik 1A dan Pabrik 1B.
                            </p>

                            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/20 px-4 py-2.5">
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                <span className="text-sm font-semibold text-white">
                                    Data Terhubung
                                </span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* STATISTICS CARDS */}
                <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card) => {
                        const styles = colorStyles[card.color];
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            >
                                <div className={`absolute left-0 top-0 h-1 w-full ${styles.accent}`} />

                                <div className="flex items-center gap-4 p-5 sm:p-6">

                                    {/* Equipment Image */}
                                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-32">
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                            }}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 -z-0 flex items-center justify-center text-slate-300">
                                            <Cog size={40} />
                                        </div>
                                    </div>

                                    {/* Card Information */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <p className="text-sm font-bold text-slate-700 sm:text-base">
                                                {card.title}
                                            </p>

                                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}>
                                                <Icon size={21} />
                                            </div>
                                        </div>

                                        <p className={`mt-2 text-4xl font-extrabold tracking-tight ${styles.value}`}>
                                            {Number(card.value ?? 0).toLocaleString('id-ID')}
                                        </p>

                                        <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* EXPANDED INVENTORY SUMMARY */}
                <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <Layers3 size={27} />
                        </div>

                        <div>
                            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                                Ringkasan Inventaris Governor
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Instrument Management System
                            </p>
                        </div>
                    </div>

                    <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base">
                        Dashboard ini menampilkan jumlah data governor
                        berdasarkan database. Tambahkan atau hapus data
                        melalui halaman data peralatan untuk memperbarui
                        jumlah inventaris yang ditampilkan.
                    </p>

                    {/* INFORMATION FEATURES */}
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="flex min-h-[145px] flex-col items-center justify-center rounded-2xl border border-blue-50 bg-gradient-to-br from-blue-50 to-blue-100/80 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="text-sm font-bold text-slate-800">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {feature.subtitle}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </section>

            </div>
        </GovernorLayout>
    );
};

export default GovernorDashboard;
