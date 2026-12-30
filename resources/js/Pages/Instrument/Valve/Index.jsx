
import React, { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Search,
    Plus,
    Layers,
    Gauge,
    Settings,
    CircleDot,
    Factory,
    RefreshCw,
    Eye,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Database,
    Home,
} from 'lucide-react';

import ValveLayout from './ValveLayout';

const valveTypes = [
    {
        name: 'Control Valve',
        image: '/Valve/ControlValve.png',
        color: 'green',
        icon: Settings,
    },
    {
        name: 'Ball Valve',
        image: '/Valve/BallValve.png',
        color: 'blue',
        icon: CircleDot,
    },
    {
        name: 'Gate Valve',
        image: '/Valve/GateValve.png',
        color: 'amber',
        icon: Gauge,
    },
    {
        name: 'Globe Valve',
        image: '/Valve/GlobeValve.png',
        color: 'purple',
        icon: Factory,
    },
];

const itemColors = {
    'Control Valve': 'bg-emerald-100 text-emerald-800',
    'Ball Valve': 'bg-blue-100 text-blue-800',
    'Gate Valve': 'bg-violet-100 text-violet-800',
    'Globe Valve': 'bg-purple-100 text-purple-800',
};

export default function Index({ valves = [] }) {

    const [search, setSearch] = useState('');
    const [selectedItem, setSelectedItem] = useState('');
    const [selectedArea, setSelectedArea] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const perPage = 8;

    // ==========================================
    // FILTER OPTIONS
    // ==========================================

    const areas = useMemo(() => {
        return [...new Set(
            valves.map(valve => valve.area).filter(Boolean)
        )].sort();
    }, [valves]);

    // ==========================================
    // GLOBAL SEARCH
    // Search seluruh kolom data
    // ==========================================

    const filteredValves = useMemo(() => {

        const keyword = search.trim().toLowerCase();

        return valves.filter(valve => {

            const searchableValues = [
                valve.item,
                valve.model,
                valve.nama_brand,
                valve.serial_number,
                valve.area,
                valve.valve_size,
                valve.body_rating,
            ];

            const matchesSearch = searchableValues.some(value =>
                String(value ?? '')
                    .toLowerCase()
                    .includes(keyword)
            );

            const matchesItem =
                !selectedItem || valve.item === selectedItem;

            const matchesArea =
                !selectedArea || valve.area === selectedArea;

            return matchesSearch && matchesItem && matchesArea;
        });

    }, [valves, search, selectedItem, selectedArea]);

    // ==========================================
    // PAGINATION
    // ==========================================

    const totalPages = Math.ceil(filteredValves.length / perPage);

    const paginatedValves = filteredValves.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    const startNumber =
        filteredValves.length === 0
            ? 0
            : (currentPage - 1) * perPage + 1;

    const endNumber = Math.min(
        currentPage * perPage,
        filteredValves.length
    );

    const resetFilter = () => {
        setSearch('');
        setSelectedItem('');
        setSelectedArea('');
        setCurrentPage(1);
    };

    // ==========================================
    // STATISTICS
    // ==========================================

    const stats = [
        {
            title: 'Total Valve',
            value: valves.length,
            icon: Gauge,
            color: 'blue',
        },
        ...valveTypes.map(type => ({
            title: type.name,
            value: valves.filter(
                valve => valve.item === type.name
            ).length,
            icon: type.icon,
            color: type.color,
        })),
    ];

    const statColors = {
        blue: 'bg-blue-50 border-blue-100 text-blue-700',
        green: 'bg-emerald-50 border-emerald-100 text-emerald-700',
        amber: 'bg-amber-50 border-amber-100 text-amber-700',
        purple: 'bg-purple-50 border-purple-100 text-purple-700',
    };

    // ==========================================
    // VALVE IMAGE
    // ==========================================

    const getValveImage = (item) => {
        const selected = valveTypes.find(
            type => type.name === item
        );

        return selected?.image || '/Valve/IndexValve.png';
    };

    return (
        <ValveLayout>
            <Head title="Data Inventaris Valve" />

            <div className="min-h-screen bg-[#F3F7F4] p-4 md:p-6">

                {/* =================================
                    HERO BANNER
                ================================= */}

                <section className="relative overflow-hidden
                    rounded-2xl h-[190px] md:h-[230px] shadow-lg">

                    <img
                        src="/Valve/IndexValve.png"
                        alt="Valve Management"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r
                        from-[#092F29]/95 via-[#104C40]/85
                        to-[#123F36]/20" />

                    <div className="relative z-10 h-full flex flex-col
                        justify-center px-6 md:px-10 text-white">

                        <p className="text-xs font-bold tracking-[0.18em]
                            text-emerald-200">
                            ● INSTRUMENT MANAGEMENT SYSTEM
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold mt-3">
                            Valve Management
                        </h1>

                        <p className="text-sm md:text-base text-white/85 mt-2">
                            Pengelolaan dan pemantauan data inventaris valve.
                        </p>

                    </div>
                </section>

                {/* =================================
                    BREADCRUMB
                ================================= */}

                <div className="flex items-center gap-2 mt-5 mb-5
                    text-sm text-slate-500">

                    <Link
                        href={route('dashboard')}
                        className="hover:text-emerald-700"
                    >
                        <Home size={16} />
                    </Link>

                    <ChevronRight size={15} />

                    <Link
                        href={route('valve.dashboard')}
                        className="hover:text-emerald-700"
                    >
                        Valve
                    </Link>

                    <ChevronRight size={15} />

                    <span className="font-semibold text-emerald-700">
                        Data Inventaris
                    </span>
                </div>

                {/* =================================
                    MAIN INVENTORY PANEL
                ================================= */}

                <section className="bg-white rounded-2xl
                    border border-slate-200/70 shadow-sm
                    p-4 md:p-6">

                    {/* HEADER */}

                    <div className="flex flex-col md:flex-row
                        md:items-center justify-between gap-4">

                        <div className="flex items-center gap-4">

                            <div className="w-14 h-14 rounded-xl
                                bg-[#DDF1E6] text-[#176B50]
                                flex items-center justify-center">
                                <Layers size={29} />
                            </div>

                            <div>
                                <h2 className="text-xl md:text-2xl
                                    font-bold text-slate-800">
                                    Data Inventaris Valve
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Daftar seluruh data valve yang terdaftar
                                    dalam sistem.
                                </p>
                            </div>

                        </div>

                        <Link
                            href={route('valve.create')}
                            className="inline-flex items-center
                                justify-center gap-2 px-5 py-3
                                bg-[#146B4D] hover:bg-[#0D543B]
                                text-white rounded-xl text-sm
                                font-semibold shadow-sm transition"
                        >
                            <Plus size={19} />
                            Tambah Valve
                        </Link>

                    </div>

                    {/* =================================
                        STATISTICS
                    ================================= */}

                    <div className="grid grid-cols-2
                        md:grid-cols-3 xl:grid-cols-5
                        gap-3 mt-7">

                        {stats.map((stat, index) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={index}
                                    className={`relative overflow-hidden
                                        rounded-xl border p-4
                                        ${statColors[stat.color]}`}
                                >

                                    <div className="flex items-center
                                        justify-between gap-2">

                                        <div className="min-w-0">
                                            <p className="text-xs
                                                font-semibold opacity-80">
                                                {stat.title}
                                            </p>

                                            <div className="flex items-baseline
                                                gap-1.5 mt-2">

                                                <span className="text-2xl
                                                    md:text-3xl font-bold">
                                                    {stat.value}
                                                </span>

                                                <span className="text-xs
                                                    opacity-70">
                                                    Unit
                                                </span>
                                            </div>
                                        </div>

                                        <div className="w-10 h-10
                                            shrink-0 rounded-xl
                                            bg-white/70 flex items-center
                                            justify-center">
                                            <Icon size={22} />
                                        </div>

                                    </div>
                                </div>
                            );
                        })}

                    </div>

                    {/* =================================
                        SEARCH AND FILTER
                    ================================= */}

                    <div className="mt-7">

                        <div className="grid grid-cols-1
                            lg:grid-cols-[2fr_1fr_1fr_auto]
                            gap-3">

                            {/* SEARCH */}

                            <div className="relative">

                                <Search
                                    size={19}
                                    className="absolute left-4 top-3.5
                                        text-emerald-700"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    placeholder="Cari data valve (item, model, brand, serial number, area, valve size, body rating)..."
                                    className="w-full pl-11 pr-4 py-3
                                        border border-emerald-300
                                        rounded-xl bg-white text-sm
                                        text-slate-800
                                        placeholder:text-slate-400
                                        focus:ring-2 focus:ring-emerald-500/20
                                        focus:border-emerald-600 outline-none"
                                />

                            </div>

                            {/* ITEM FILTER */}

                            <select
                                value={selectedItem}
                                onChange={(e) => {
                                    setSelectedItem(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full px-4 py-3
                                    border border-slate-200 rounded-xl
                                    bg-white text-sm text-slate-700
                                    focus:ring-2 focus:ring-emerald-500/20
                                    outline-none"
                            >
                                <option value="">Semua Item</option>

                                {valveTypes.map(type => (
                                    <option
                                        key={type.name}
                                        value={type.name}
                                    >
                                        {type.name}
                                    </option>
                                ))}
                            </select>

                            {/* AREA FILTER */}

                            <select
                                value={selectedArea}
                                onChange={(e) => {
                                    setSelectedArea(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full px-4 py-3
                                    border border-slate-200 rounded-xl
                                    bg-white text-sm text-slate-700
                                    focus:ring-2 focus:ring-emerald-500/20
                                    outline-none"
                            >
                                <option value="">Semua Area</option>

                                {areas.map(area => (
                                    <option key={area} value={area}>
                                        {area}
                                    </option>
                                ))}
                            </select>

                            {/* RESET */}

                            <button
                                type="button"
                                onClick={resetFilter}
                                className="inline-flex items-center
                                    justify-center gap-2 px-5 py-3
                                    border border-[#176B50]
                                    text-[#176B50] rounded-xl
                                    text-sm font-semibold
                                    hover:bg-emerald-50 transition"
                            >
                                <RefreshCw size={17} />
                                Reset Filter
                            </button>

                        </div>

                        <div className="flex items-center gap-2
                            mt-2 px-3 py-2 rounded-lg
                            bg-[#EFF8F2] text-[#176B50]">

                            <Database size={15} />

                            <p className="text-xs font-medium">
                                Pencarian berlaku di semua kolom tabel.
                            </p>

                        </div>

                    </div>

                    {/* =================================
                        INVENTORY TABLE
                    ================================= */}

                    <div className="mt-5 overflow-x-auto
                        rounded-xl border border-slate-100">

                        <table className="w-full min-w-[1050px]
                            text-sm text-left">

                            <thead>
                                <tr className="bg-[#105B43] text-white">

                                    <th className="px-4 py-4 text-center
                                        font-semibold w-14">
                                        No
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Item
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Model
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Nama Brand
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Serial Number
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Area
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Valve Size
                                    </th>

                                    <th className="px-4 py-4 font-semibold">
                                        Body Rating
                                    </th>

                                    <th className="px-4 py-4 text-center
                                        font-semibold">
                                        Aksi
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {paginatedValves.length > 0 ? (

                                    paginatedValves.map((valve, index) => (

                                        <tr
                                            key={valve.id}
                                            className="odd:bg-white
                                                even:bg-[#F5F8F6]
                                                hover:bg-[#EAF5EE]
                                                transition-colors"
                                        >

                                            <td className="px-4 py-4
                                                text-center text-slate-600">
                                                {startNumber + index}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex
                                                    items-center gap-2">

                                                    <img
                                                        src={getValveImage(valve.item)}
                                                        alt={valve.item}
                                                        className="w-8 h-8
                                                            object-contain"
                                                        onError={(e) => {
                                                            e.currentTarget.onerror = null;
                                                            e.currentTarget.src =
                                                                '/Valve/IndexValve.png';
                                                        }}
                                                    />

                                                    <span className={`px-3 py-1
                                                        rounded-full text-xs
                                                        font-semibold whitespace-nowrap
                                                        ${itemColors[valve.item]
                                                            || 'bg-slate-100 text-slate-700'}`}>
                                                        {valve.item || '-'}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-4 py-4
                                                font-medium text-slate-700">
                                                {valve.model || '-'}
                                            </td>

                                            <td className="px-4 py-4
                                                text-slate-700">
                                                {valve.nama_brand || '-'}
                                            </td>

                                            <td className="px-4 py-4
                                                text-slate-700 font-medium">
                                                {valve.serial_number || '-'}
                                            </td>

                                            <td className="px-4 py-4
                                                text-slate-700">
                                                {valve.area || '-'}
                                            </td>

                                            <td className="px-4 py-4
                                                text-slate-700">
                                                {valve.valve_size || '-'}
                                            </td>

                                            <td className="px-4 py-4
                                                text-slate-700">
                                                {valve.body_rating || '-'}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex
                                                    items-center justify-center
                                                    gap-2">

                                                    <button
                                                        type="button"
                                                        disabled
                                                        title="Detail akan dihubungkan setelah route dibuat"
                                                        className="w-9 h-9 rounded-lg
                                                            bg-blue-50 text-blue-700
                                                            flex items-center justify-center
                                                            opacity-60 cursor-not-allowed"
                                                    >
                                                        <Eye size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled
                                                        title="Edit akan dihubungkan setelah route dibuat"
                                                        className="w-9 h-9 rounded-lg
                                                            bg-emerald-50 text-emerald-700
                                                            flex items-center justify-center
                                                            opacity-60 cursor-not-allowed"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled
                                                        title="Hapus akan dihubungkan setelah route dibuat"
                                                        className="w-9 h-9 rounded-lg
                                                            bg-red-50 text-red-600
                                                            flex items-center justify-center
                                                            opacity-60 cursor-not-allowed"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="9"
                                            className="px-4 py-16 text-center"
                                        >

                                            <div className="flex flex-col
                                                items-center justify-center">

                                                <div className="w-16 h-16
                                                    rounded-full bg-emerald-50
                                                    text-emerald-600
                                                    flex items-center justify-center">
                                                    <Database size={30} />
                                                </div>

                                                <h3 className="text-lg
                                                    font-bold text-slate-700 mt-4">
                                                    {valves.length === 0
                                                        ? 'Belum Ada Data Valve'
                                                        : 'Data Tidak Ditemukan'}
                                                </h3>

                                                <p className="text-sm
                                                    text-slate-400 mt-2">
                                                    {valves.length === 0
                                                        ? 'Silakan tambahkan data valve untuk memulai inventaris.'
                                                        : 'Coba kata kunci atau filter yang berbeda.'}
                                                </p>

                                                {valves.length === 0 && (
                                                    <Link
                                                        href={route('valve.create')}
                                                        className="mt-5 inline-flex
                                                            items-center gap-2
                                                            px-5 py-3 rounded-xl
                                                            bg-[#146B4D] text-white
                                                            font-semibold text-sm"
                                                    >
                                                        <Plus size={17} />
                                                        Tambah Valve
                                                    </Link>
                                                )}

                                            </div>

                                        </td>
                                    </tr>

                                )}

                            </tbody>
                        </table>
                    </div>

                    {/* =================================
                        PAGINATION
                    ================================= */}

                    {filteredValves.length > 0 && (

                        <div className="flex flex-col sm:flex-row
                            justify-between items-center gap-4
                            mt-5 pt-4 border-t border-slate-100">

                            <p className="text-sm text-slate-600">
                                Menampilkan{' '}
                                <span className="font-semibold text-slate-800">
                                    {startNumber} – {endNumber}
                                </span>
                                {' '}dari{' '}
                                <span className="font-semibold text-slate-800">
                                    {filteredValves.length}
                                </span>
                                {' '}data
                            </p>

                            <div className="flex items-center gap-2">

                                <button
                                    type="button"
                                    disabled={currentPage <= 1}
                                    onClick={() =>
                                        setCurrentPage(page => Math.max(1, page - 1))
                                    }
                                    className="w-10 h-10 flex items-center
                                        justify-center rounded-lg
                                        border border-slate-200
                                        text-slate-600 hover:bg-emerald-50
                                        disabled:opacity-30"
                                >
                                    <ChevronLeft size={18} />
                                </button>

                                <span className="min-w-11 h-10 px-3
                                    flex items-center justify-center
                                    rounded-lg bg-[#146B4D]
                                    text-white text-sm font-bold">
                                    {currentPage}
                                </span>

                                <span className="text-sm text-slate-500">
                                    dari {totalPages}
                                </span>

                                <button
                                    type="button"
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        setCurrentPage(page =>
                                            Math.min(totalPages, page + 1)
                                        )
                                    }
                                    className="w-10 h-10 flex items-center
                                        justify-center rounded-lg
                                        border border-slate-200
                                        text-slate-600 hover:bg-emerald-50
                                        disabled:opacity-30"
                                >
                                    <ChevronRight size={18} />
                                </button>

                            </div>
                        </div>
                    )}

                </section>

            </div>
        </ValveLayout>
    );
}
