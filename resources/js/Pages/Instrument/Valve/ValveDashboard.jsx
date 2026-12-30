import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Gauge,
    Factory,
    Settings,
    ArrowRight,
    Activity,
    Database,
    Layers,
    Plus
} from 'lucide-react';

import ValveLayout from './ValveLayout';

export default function ValveDashboard({ valves = [] }) {

    // ==============================
    // STATISTIK INVENTARIS
    // ==============================

    const totalValve = valves.length;

    const totalArea1A = valves.filter(
        valve => String(valve.area ?? '').trim().toLowerCase() === '1a'
    ).length;

    const totalArea1B = valves.filter(
        valve => String(valve.area ?? '').trim().toLowerCase() === '1b'
    ).length;

    const stats = [
        {
            code: '01',
            label: 'TOTAL INVENTARIS',
            title: 'Total Valve',
            value: totalValve,
            unit: 'Unit',
            icon: Gauge,
            color: 'blue',
        },
        {
            code: '02',
            label: 'AREA OPERASIONAL',
            title: 'Area 1A',
            value: totalArea1A,
            unit: 'Unit Valve',
            icon: Factory,
            color: 'green',
        },
        {
            code: '03',
            label: 'AREA OPERASIONAL',
            title: 'Area 1B',
            value: totalArea1B,
            unit: 'Unit Valve',
            icon: Factory,
            color: 'amber',
        },
    ];

    const statColors = {
    blue: {
        card: 'bg-gradient-to-br from-[#0B3D32] via-[#105747] to-[#176B59]',
        icon: 'bg-white/15 text-white',
        number: 'text-white',
        label: 'text-white',
        wave: 'bg-white/10',
        wave2: 'bg-white/[0.06]',
    },
    green: {
        card: 'bg-gradient-to-br from-[#087F6B] via-[#128B73] to-[#229C7E]',
        icon: 'bg-[#064E43]/40 text-white',
        number: 'text-white',
        label: 'text-white',
        wave: 'bg-white/15',
        wave2: 'bg-white/[0.07]',
    },
    amber: {
        card: 'bg-gradient-to-br from-[#159B7B] via-[#27A989] to-[#39B99A]',
        icon: 'bg-[#08745D]/35 text-white',
        number: 'text-white',
        label: 'text-white',
        wave: 'bg-white/15',
        wave2: 'bg-white/[0.07]',
    },
};

    // ==============================
    // KATEGORI VALVE
    // ==============================

    const categories = [
        {
            name: 'Control Valve',
            description: 'Pengaturan aliran, tekanan, dan proses operasional.',
            image: '/Valve/ControlValve.png',
            code: 'CV',
            number: '01',
        },
        {
            name: 'Ball Valve',
            description: 'Pengaturan buka dan tutup aliran menggunakan bola.',
            image: '/Valve/BallValve.png',
            code: 'BV',
            number: '02',
        },
        {
            name: 'Gate Valve',
            description: 'Isolasi aliran fluida pada sistem perpipaan.',
            image: '/Valve/GateValve.png',
            code: 'GV',
            number: '03',
        },
        {
            name: 'Globe Valve',
            description: 'Pengaturan debit dan laju aliran fluida.',
            image: '/Valve/GlobeValve.png',
            code: 'GL',
            number: '04',
        },
    ];

    return (
        <ValveLayout>
            <Head title="Dashboard Valve" />

            <div className="min-h-screen bg-[#f3f6f5] p-4 md:p-6">

                {/* HERO BANNER */}
                <section className="relative overflow-hidden rounded-2xl
                    min-h-[230px] md:min-h-[270px] shadow-lg">

                    <img
                        src="/Valve/IndexValve.png"
                        alt="Valve Management"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r
                        from-[#092f29]/95 via-[#104c40]/85 to-[#123f36]/30"
                    />

                    <div className="relative z-10 flex flex-col justify-center
                        min-h-[230px] md:min-h-[270px] px-6 md:px-10
                        text-white max-w-3xl">

                        <div className="flex items-center gap-2 text-xs
                            font-semibold tracking-[0.18em] text-emerald-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            INSTRUMENT MANAGEMENT SYSTEM
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold mt-4">
                            Valve Management
                        </h1>

                        <p className="text-sm md:text-base text-white/80
                            mt-3 max-w-xl leading-relaxed">
                            Sistem pemantauan dan pengelolaan inventaris valve
                            untuk mendukung kegiatan pemeliharaan instrumen.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-6">

                            <Link
                                href={route('valve.create')}
                                className="inline-flex items-center gap-2
                                    bg-white text-[#145442]
                                    hover:bg-emerald-50
                                    rounded-lg px-5 py-3
                                    text-sm font-semibold transition"
                            >
                                <Plus size={17} />
                                Tambah Valve
                            </Link>

                            <Link
                                href={route('valve.index')}
                                className="inline-flex items-center gap-2
                                    bg-white/10 border border-white/30
                                    hover:bg-white/20 text-white
                                    rounded-lg px-5 py-3
                                    text-sm font-semibold transition"
                            >
                                <Database size={17} />
                                Data Inventaris
                            </Link>

                        </div>
                    </div>
                </section>

                {/* RINGKASAN INVENTARIS */}
                <section className="mt-7">

                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-1 h-7 bg-emerald-600 rounded-full" />

                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Ringkasan Inventaris
                            </h2>

                            <p className="text-xs text-slate-500">
                                Informasi jumlah valve berdasarkan area
                            </p>
                        </div>
                    </div>

                    {/* SATU GRID, SATU MAP */}
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            const color = statColors[stat.color];

                            return (
                                <div
                                    key={stat.code}
                                    className={`relative overflow-hidden rounded-2xl
                                        ${color.card}
                                        min-h-[225px] p-7
                                        shadow-lg hover:shadow-xl
                                        hover:-translate-y-1
                                        transition-all duration-300`}
                                >

                                    {/* Dekorasi gelombang */}
                                    <div
                                        className={`absolute -bottom-20 -right-10
                                            w-80 h-40 rounded-[50%]
                                            rotate-[-12deg] ${color.wave}`}
                                    />

                                    <div
                                        className={`absolute -bottom-24 -right-20
                                            w-80 h-40 rounded-[50%]
                                            rotate-[-12deg] ${color.wave2}`}
                                    />

                                    <div className="relative z-10">

                                        {/* Icon dan judul */}
                                        <div className="flex items-center gap-4">

                                            <div className={`w-16 h-16 rounded-2xl
                                                flex items-center justify-center
                                                ${color.icon}
                                                border border-white/15 shadow-inner`}>
                                                <Icon size={32} strokeWidth={2.3} />
                                            </div>

                                            <div className="w-px h-12 bg-white/40" />

                                            <h3 className="text-2xl font-bold text-white">
                                                {stat.title}
                                            </h3>

                                        </div>

                                        {/* Angka statistik */}
                                        <div className="flex items-baseline gap-3 mt-7">

                                            <span className="text-6xl font-extrabold
                                                tracking-tight text-white">
                                                {stat.value}
                                            </span>

                                            <span className="text-base font-medium text-white/90">
                                                {stat.unit}
                                            </span>

                                        </div>

                                    </div>
                                </div>
                            );
                        })}

                    </div>

                </section>

                {/* KATEGORI VALVE */}
                <section className="mt-8">

                    <div className="flex flex-col sm:flex-row
                        sm:items-end justify-between gap-3 mb-5">

                        <div>
                            <div className="flex items-center gap-2">

                                <Layers
                                    size={21}
                                    className="text-emerald-700"
                                />

                                <h2 className="text-xl font-bold text-slate-800">
                                    Kategori Valve
                                </h2>

                            </div>

                            <p className="text-sm text-slate-500 mt-2">
                                Kenali jenis valve yang tersedia dalam sistem.
                            </p>
                        </div>

                        <Link
                            href={route('valve.index')}
                            className="inline-flex items-center gap-2
                                text-sm font-semibold text-emerald-700
                                hover:text-emerald-900"
                        >
                            Lihat Semua Inventaris
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                    {/* GRID KATEGORI */}
                    <div className="grid grid-cols-1 sm:grid-cols-2
                        xl:grid-cols-4 gap-5">

                        {categories.map((category) => (
                            <Link
                                key={category.code}
                                href={route('valve.index')}
                                className="group relative overflow-hidden
                                    bg-white rounded-2xl border
                                    border-slate-200 shadow-sm
                                    hover:shadow-xl hover:border-emerald-300
                                    transition-all duration-300"
                            >

                                <div className="relative h-48 bg-[#edf2f0]
                                    flex items-center justify-center p-5
                                    overflow-hidden">

                                    <span className="absolute top-4 left-4
                                        text-xs font-bold tracking-widest
                                        text-slate-400">
                                        {category.number} / {category.code}
                                    </span>

                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-contain
                                            group-hover:scale-110
                                            transition-transform duration-500"
                                    />

                                    <div className="absolute bottom-3 right-3
                                        bg-white/90 rounded-lg p-2
                                        text-emerald-700">
                                        <ArrowRight size={18} />
                                    </div>

                                </div>

                                <div className="p-5">

                                    <h3 className="text-lg font-bold
                                        text-slate-800
                                        group-hover:text-emerald-700
                                        transition-colors">
                                        {category.name}
                                    </h3>

                                    <p className="text-sm text-slate-500
                                        leading-relaxed mt-2 min-h-[42px]">
                                        {category.description}
                                    </p>

                                    <div className="mt-4 pt-4 border-t
                                        border-slate-100 flex items-center
                                        justify-between">

                                        <span className="text-xs font-semibold
                                            text-emerald-700">
                                            Lihat Inventaris
                                        </span>

                                        <ArrowRight
                                            size={16}
                                            className="text-emerald-600
                                                group-hover:translate-x-1
                                                transition-transform"
                                        />

                                    </div>
                                </div>

                            </Link>
                        ))}

                    </div>
                </section>

                {/* INVENTORY CTA */}
                <section className="mt-7 bg-white rounded-2xl
                    border border-slate-200 p-5 md:p-6
                    flex flex-col md:flex-row md:items-center
                    justify-between gap-4 shadow-sm">

                    <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-xl
                            bg-emerald-50 text-emerald-700
                            flex items-center justify-center">
                            <Settings size={24} />
                        </div>

                        <div>
                            <h3 className="font-bold text-slate-800">
                                Pengelolaan Data Valve
                            </h3>

                            <p className="text-sm text-slate-500 mt-1">
                                Kelola data, spesifikasi, dan informasi inventaris.
                            </p>
                        </div>

                    </div>

                    <Link
                        href={route('valve.index')}
                        className="inline-flex items-center justify-center
                            gap-2 px-5 py-3 rounded-xl
                            bg-[#145442] hover:bg-[#0e4033]
                            text-white text-sm font-semibold
                            transition-colors"
                    >
                        Buka Daftar Valve
                        <ArrowRight size={18} />
                    </Link>

                </section>

            </div>
        </ValveLayout>
    );
}
