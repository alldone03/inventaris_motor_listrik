import React, { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import AlatPrimerLayout from './AlatPrimerLayout';
import {
    Activity,
    AlertCircle,
    AlertTriangle,
    ArrowRight,
    BriefcaseBusiness,
    CheckCircle2,
    Clock3,
    CalendarDays,
    List,
    PlusCircle,
    Search,
} from 'lucide-react';

export default function AlatPrimerDashboard({
    totalAlat = 0,
    calibrationStats = null,
    recentTools = [],
}) {
    const [search, setSearch] = useState('');
    const [selectedTool, setSelectedTool] = useState(null);

    const filteredTools = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return recentTools;

        return recentTools.filter((tool) =>
            [tool.nama, tool.merk, tool.serial_number, tool.range].some(
                (value) => String(value ?? '').toLowerCase().includes(keyword)
            )
        );
    }, [recentTools, search]);

    const statusConfig = {
        berlaku: {
            label: 'Berlaku',
            className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
            Icon: CheckCircle2,
        },
        'akan habis': {
            label: 'Akan Habis',
            className: 'bg-amber-50 text-amber-700 ring-amber-200',
            Icon: Clock3,
        },
        kedaluwarsa: {
            label: 'Kedaluwarsa',
            className: 'bg-rose-50 text-rose-700 ring-rose-200',
            Icon: AlertTriangle,
        },
    };

    const getStatus = (status) =>
        statusConfig[String(status ?? '').toLowerCase()] ?? null;


        const getCalibrationInfo = (tool) => {
            const tanggal = tool.tanggal_habis_berlaku;

            if (!tanggal) {
                return {
                    label: 'Belum tersedia',
                    days: null,
                    date: null,
                    className: 'bg-slate-100 text-slate-500',
                    Icon: CalendarDays,
                };
            }

            // Hindari perbedaan tanggal akibat UTC
            const [year, month, day] = tanggal.split('T')[0].split('-').map(Number);

            const expiryDate = new Date(year, month - 1, day);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const difference = Math.round(
                (expiryDate - today) / (1000 * 60 * 60 * 24)
            );

            const formattedDate = expiryDate.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            });

            if (difference < 0) {
                return {
                    label: 'Kedaluwarsa',
                    days: difference,
                    date: formattedDate,
                    className: 'bg-rose-50 text-rose-700',
                    Icon: AlertTriangle,
                };
            }

            if (difference <= 30) {
                return {
                    label: 'Segera Habis',
                    days: difference,
                    date: formattedDate,
                    className: 'bg-orange-50 text-orange-700',
                    Icon: AlertTriangle,
                };
            }

            if (difference <= 75) {
                return {
                    label: 'Akan Habis',
                    days: difference,
                    date: formattedDate,
                    className: 'bg-amber-50 text-amber-700',
                    Icon: Clock3,
                };
            }

            return {
                label: 'Berlaku',
                days: difference,
                date: formattedDate,
                className: 'bg-emerald-50 text-emerald-700',
                Icon: CheckCircle2,
            };
        };


    const MetricCard = ({ title, value, tone, Icon, note }) => {
        const tones = {
            blue: 'bg-blue-700 text-white',
            green: 'border border-emerald-100 bg-white text-emerald-800',
            amber: 'border border-amber-100 bg-white text-amber-800',
            red: 'border border-rose-100 bg-white text-rose-800',
        };

        const iconTones = {
            blue: 'bg-white/15 text-white',
            green: 'bg-emerald-50 text-emerald-600',
            amber: 'bg-amber-50 text-amber-600',
            red: 'bg-rose-50 text-rose-600',
        };

        return (
            <div className={`relative min-w-0 overflow-hidden rounded-2xl p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tones[tone]}`}>
                <div className="flex items-center gap-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${iconTones[tone]}`}>
                        <Icon size={27} />
                    </div>
                    <div className="min-w-0">
                        <p className={`text-sm font-semibold ${tone === 'blue' ? 'text-blue-100' : 'text-slate-500'}`}>
                            {title}
                        </p>
                        <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-3xl font-extrabold tracking-tight">
                                {value ?? '—'}
                            </span>
                            <span className={`text-xs font-medium ${tone === 'blue' ? 'text-blue-100' : 'text-slate-500'}`}>
                                Unit
                            </span>
                        </div>
                        {note && (
                            <p className={`mt-1 text-xs ${tone === 'blue' ? 'text-blue-100' : 'text-slate-400'}`}>
                                {note}
                            </p>
                        )}
                    </div>
                </div>
                <Icon className="absolute -bottom-4 -right-3 opacity-[0.08]" size={94} />
            </div>
        );
    };

    return (
        <AlatPrimerLayout
            
header={
    <div className="relative overflow-hidden rounded-2xl border border-slate-300 bg-white px-7 py-6 shadow-sm sm:px-9">

        {/* Gambar instrumen di sebelah kanan */}
        <div className="absolute inset-y-0 right-0 w-[90%] overflow-hidden">
            <img
                src="/AlatPrimerDashboard.png"
                alt="Industrial Instrumentation"
                className="h-full w-full object-cover object-right"
            />

            {/* Transisi putih agar menyatu dengan teks */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
        </div>

        {/* Konten header */}
        <div className="relative z-10 max-w-xl py-1">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Instrument Management System
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Dashboard Alat Primer
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Inventaris alat kalibrasi (alat primer)
                Departemen Har. Listrik, Instrument &amp; Alat Berat
            </p>
        </div>
    </div>
}

        >
            <div className="space-y-6">
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        title="Total Alat Primer"
                        value={totalAlat}
                        tone="blue"
                        Icon={BriefcaseBusiness}
                    />
                    <MetricCard
                        title="Masih Berlaku"
                        value={calibrationStats?.valid}
                        tone="green"
                        Icon={CheckCircle2}
                        note="Status kalibrasi masih aktif"
                    />
                    <MetricCard
                        title="Akan Habis"
                        value={calibrationStats?.expiring}
                        tone="amber"
                        Icon={Clock3}
                        note="Perlu dijadwalkan kalibrasi"
                    />
                    <MetricCard
                        title="Kedaluwarsa"
                        value={calibrationStats?.expired}
                        tone="red"
                        Icon={AlertTriangle}
                        note="Perlu tindak lanjut kalibrasi"
                    />
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Activity size={21} />
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-900">Aksi Cepat</h2>
                                <p className="text-xs text-slate-500">Kelola inventaris alat primer</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <Link
                                href={route('alatprimer.create')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <PlusCircle size={18} />
                                Tambah Alat
                            </Link>
                            <Link
                                href={route('alatprimer.index')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <List size={18} />
                                Lihat Daftar
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    {/* HEADER */}
                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <List size={21} />
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-900">Daftar Alat Primer Terbaru</h2>
                                <p className="mt-0.5 text-xs text-slate-500">Informasi dan kondisi alat kalibrasi yang terdaftar</p>
                            </div>
                        </div>
                        <Link
                            href={route('alatprimer.index')}
                            className="inline-flex items-center gap-1 self-start text-sm font-semibold text-blue-700 transition hover:text-blue-900 sm:self-auto"
                        >
                            Lihat Semua Data <ArrowRight size={16} />
                        </Link>
                    </div>

                    {/* SEARCH */}
                    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-md">
                            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Cari nama alat, merk, atau serial number..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                            />
                        </div>
                        <p className="text-xs text-slate-500">
                            Menampilkan <span className="font-semibold text-slate-700">{filteredTools.length}</span> dari {recentTools.length} alat terbaru
                        </p>
                    </div>

                    {/* CARD LIST */}
                    <div className="grid grid-cols-1 gap-4 px-5 pb-5 md:grid-cols-2 xl:grid-cols-3">
                        {filteredTools.map((tool) => {
                            const calibration = getCalibrationInfo(tool);
                            const StatusIcon = calibration.Icon;

                            return (
                                <div
                                    key={tool.id}
                                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-base font-bold text-slate-900">
                                                {tool.nama || 'Nama alat belum diisi'}
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {tool.serial_number || 'Serial number belum diisi'}
                                            </p>
                                        </div>
                                        {calibration.days !== null ? (
                                            <span className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ring-1 ring-inset ${calibration.className}`}>
                                                <StatusIcon size={13} />
                                                {calibration.label}
                                            </span>
                                        ) : (
                                            <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-500">
                                                Belum tersedia
                                            </span>
                                        )}
                                    </div>

                                    <div className="my-4 border-t border-slate-100" />

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500">Nama Alat</p>
                                            <p className="mt-1 text-sm font-semibold text-slate-800">{tool.nama || '—'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Merk</p>
                                            <p className="mt-1 text-sm font-semibold text-slate-800">{tool.merk || '—'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-xs text-slate-500">Serial Number</p>
                                            <p className="mt-1 text-sm font-semibold text-slate-800">{tool.serial_number || '—'}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-xs text-slate-500">Range Pengukuran</p>
                                            <p className="mt-1 text-sm font-semibold text-slate-800">{tool.range || '—'}</p>
                                        </div>
                                    </div>

                                    
                                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <div className="flex items-center gap-2">
                                        <CalendarDays size={17} className="text-blue-700" />
                                        <p className="text-sm font-semibold text-slate-800">
                                            Masa Berlaku Kalibrasi
                                        </p>
                                    </div>

                                    {calibration.days !== null ? (
                                        <>
                                            <div className="mt-4 flex items-center justify-between gap-2">
                                                <div>
                                                    <p className="text-xs text-slate-500">
                                                        {calibration.days < 0
                                                            ? 'Sudah melewati masa berlaku'
                                                            : 'Sisa masa berlaku'}
                                                    </p>

                                                    <p className={`mt-1 text-2xl font-extrabold ${
                                                        calibration.days < 0
                                                            ? 'text-rose-600'
                                                            : calibration.days <= 30
                                                                ? 'text-orange-600'
                                                                : calibration.days <= 75
                                                                    ? 'text-amber-600'
                                                                    : 'text-emerald-600'
                                                    }`}>
                                                        {calibration.days < 0
                                                            ? `${Math.abs(calibration.days)} Hari Lewat`
                                                            : calibration.days === 0
                                                                ? 'Hari Terakhir'
                                                                : `${calibration.days} Hari Lagi`}
                                                    </p>
                                                </div>

                                                <span className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${calibration.className}`}>
                                                    {calibration.label}
                                                </span>
                                            </div>

                                            <div className="mt-3 border-t border-slate-200 pt-3">
                                                <p className="text-xs text-slate-500">
                                                    Tanggal habis berlaku
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-slate-700">
                                                    {calibration.date}
                                                </p>
                                            </div>
                                        </>
                                    ) : (
                                        <p className="mt-3 text-xs text-slate-500">
                                            Belum ada tanggal berlaku
                                        </p>
                                    )}
                                </div>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedTool(tool)}
                                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-50 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                                    >
                                        Lihat Detail <ArrowRight size={16} />
                                    </button>
                                </div>
                            );
                        })}

                        {filteredTools.length === 0 && (
                            <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-12 text-slate-400">
                                <Search size={28} className="mb-2" />
                                <p className="font-semibold text-slate-600">Data tidak ditemukan</p>
                                <p className="mt-1 text-xs">Coba gunakan kata kunci pencarian yang lain.</p>
                            </div>
                        )}
                    </div>
                </section>

                    {selectedTool && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
                            onClick={() => setSelectedTool(null)}
                        >
                            <div
                                className="w-full max-w-lg rounded-2xl bg-white shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between border-b p-5">
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-900">
                                            Detail Alat Kalibrasi
                                        </h2>
                                        <p className="text-xs text-slate-500">
                                            Informasi lengkap alat primer
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setSelectedTool(null)}
                                        className="rounded-lg px-3 py-2 hover:bg-slate-100"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <div className="space-y-5 p-5">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            {selectedTool.nama || '—'}
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            {selectedTool.merk || '—'}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500">Serial Number</p>
                                            <p className="text-sm font-semibold">
                                                {selectedTool.serial_number || '—'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Range</p>
                                            <p className="text-sm font-semibold">
                                                {selectedTool.range || '—'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border p-4 space-y-3">
                                        <h3 className="text-sm font-bold">
                                            Sertifikat Kalibrasi
                                        </h3>

                                        <div>
                                            <p className="text-xs text-slate-500">
                                                Tanggal Surat Diterbitkan
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {selectedTool.tanggal_surat_keluar || 'Belum diisi'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-500">
                                                Tanggal Habis Berlaku
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {getCalibrationInfo(selectedTool).date || 'Belum diisi'}
                                            </p>
                                        </div>
                                    </div>

                                    {(() => {
                                        const info = getCalibrationInfo(selectedTool);

                                        return (
                                            <div className={`rounded-xl p-4 ${info.className}`}>
                                                <p className="text-xs font-semibold">
                                                    Sisa Masa Berlaku
                                                </p>
                                                <p className="mt-1 text-2xl font-extrabold">
                                                    {info.days === null
                                                        ? 'Belum tersedia'
                                                        : info.days < 0
                                                            ? `${Math.abs(info.days)} Hari Lewat`
                                                            : info.days === 0
                                                                ? 'Hari Terakhir'
                                                                : `${info.days} Hari Lagi`}
                                                </p>
                                                <p className="mt-1 text-xs">
                                                    Status: {info.label}
                                                </p>
                                            </div>
                                        );
                                    })()}
                                </div>

                                <div className="border-t p-5">
                                    <button
                                        onClick={() => setSelectedTool(null)}
                                        className="w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                                    >
                                        Tutup
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

            </div>
        </AlatPrimerLayout>
    );
}
