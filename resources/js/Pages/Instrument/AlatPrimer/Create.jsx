import React from 'react';
import { Link, useForm } from '@inertiajs/react';
import AlatPrimerLayout from './AlatPrimerLayout';
import {
    Gauge,
    Tag,
    Hash,
    Ruler,
    ArrowLeft,
    Save,
    CalendarDays,
    Clock3,
    AlertTriangle,
    CheckCircle2,
} from 'lucide-react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nama: '',
        merk: '',
        serial_number: '',
        range: '',
        tanggal_surat_keluar: '',
        tanggal_habis_berlaku: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('alatprimer.store'));
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

    // Hitung countdown berdasarkan tanggal habis berlaku.
    // Menggunakan tanggal lokal agar tidak bergeser karena timezone.
    const getCountdown = () => {
        if (!data.tanggal_habis_berlaku) {
            return {
                type: 'empty',
                label: 'Tanggal habis berlaku belum diisi',
                days: null,
            };
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const [year, month, day] = data.tanggal_habis_berlaku
            .split('-')
            .map(Number);

        const expiryDate = new Date(year, month - 1, day);
        expiryDate.setHours(0, 0, 0, 0);

        const difference = Math.ceil(
            (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) {
            return {
                type: 'expired',
                label: `Kedaluwarsa ${Math.abs(difference)} hari yang lalu`,
                days: difference,
            };
        }

        if (difference === 0) {
            return {
                type: 'today',
                label: 'Habis berlaku hari ini',
                days: 0,
            };
        }

        // 0–30 hari: MERAH
        if (difference <= 30) {
            return {
                type: 'critical',
                label: `${difference} hari lagi`,
                days: difference,
            };
        }

        // 31–75 hari: KUNING
        if (difference <= 75) {
            return {
                type: 'warning',
                label: `${difference} hari lagi`,
                days: difference,
            };
        }

        return {
            type: 'valid',
            label: `${difference} hari lagi`,
            days: difference,
        };
    };

   const countdown = getCountdown();

const countdownStyle = {
    empty: {
        wrapper: 'border-slate-200 bg-slate-50',
        icon: 'text-slate-500',
        title: 'text-slate-700',
        value: 'text-slate-500',
        Icon: CalendarDays,
        status: 'Menunggu tanggal',
    },
    expired: {
        wrapper: 'border-rose-200 bg-rose-50',
        icon: 'text-rose-600',
        title: 'text-rose-800',
        value: 'text-rose-700',
        Icon: AlertTriangle,
        status: 'Kedaluwarsa',
    },
    today: {
        wrapper: 'border-rose-200 bg-rose-50',
        icon: 'text-rose-600',
        title: 'text-rose-800',
        value: 'text-rose-700',
        Icon: AlertTriangle,
        status: 'Habis hari ini',
    },
    critical: {
        wrapper: 'border-rose-200 bg-rose-50',
        icon: 'text-rose-600',
        title: 'text-rose-800',
        value: 'text-rose-700',
        Icon: AlertTriangle,
        status: 'Segera habis',
    },
    warning: {
        wrapper: 'border-amber-200 bg-amber-50',
        icon: 'text-amber-600',
        title: 'text-amber-800',
        value: 'text-amber-700',
        Icon: Clock3,
        status: 'Segera habis',
    },
    valid: {
        wrapper: 'border-emerald-200 bg-emerald-50',
        icon: 'text-emerald-600',
        title: 'text-emerald-800',
        value: 'text-emerald-700',
        Icon: CheckCircle2,
        status: 'Masih berlaku',
    },
}[countdown.type];

const CountdownIcon = countdownStyle.Icon;

    return (
        <AlatPrimerLayout
            header={
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        <Gauge size={27} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Tambah Alat Primer
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Tambahkan data inventaris alat kalibrasi.
                        </p>
                    </div>
                </div>
            }
        >
            <div className="space-y-5">
                {/* INFORMASI ALAT PRIMER */}
                <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                        <Gauge size={30} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-blue-900">
                            Informasi Alat Primer
                        </h2>
                        <p className="mt-1 text-sm text-blue-800">
                            Masukkan informasi alat dan sertifikat kalibrasi ke dalam inventaris.
                        </p>
                    </div>
                </div>

                {/* FORM DATA ALAT */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-6 py-5">
                        <h2 className="text-lg font-bold text-slate-800">
                            Form Data Alat
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Isi identitas alat dan masa berlaku sertifikat kalibrasinya.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6 p-6">
                            {/* IDENTITAS ALAT */}
                            <div className="space-y-5">
                                <div className="border-b border-slate-100 pb-2">
                                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
                                        Identitas Alat
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <Gauge size={18} className="text-slate-500" />
                                        Nama Alat
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="nama"
                                            value={data.nama}
                                            onChange={(e) => setData('nama', e.target.value)}
                                            placeholder="Contoh: Pressure Calibrator"
                                            className={inputClass}
                                        />
                                        {errors.nama && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.nama}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <Tag size={18} className="text-slate-500" />
                                        Merk
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="merk"
                                            value={data.merk}
                                            onChange={(e) => setData('merk', e.target.value)}
                                            placeholder="Contoh: Fluke, Beamex, WIKA"
                                            className={inputClass}
                                        />
                                        {errors.merk && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.merk}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <Hash size={18} className="text-slate-500" />
                                        Serial Number
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="serial_number"
                                            value={data.serial_number}
                                            onChange={(e) => setData('serial_number', e.target.value)}
                                            placeholder="Masukkan serial number alat"
                                            className={inputClass}
                                        />
                                        {errors.serial_number && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.serial_number}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <Ruler size={18} className="text-slate-500" />
                                        Range Pengukuran
                                    </label>
                                    <div>
                                        <input
                                            type="text"
                                            name="range"
                                            value={data.range}
                                            onChange={(e) => setData('range', e.target.value)}
                                            placeholder="Contoh: 0 – 10 bar"
                                            className={inputClass}
                                        />
                                        {errors.range && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.range}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* MASA BERLAKU KALIBRASI */}
                            <div className="space-y-5 border-t border-slate-100 pt-6">
                                <div>
                                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-700">
                                        <CalendarDays size={18} className="text-blue-600" />
                                        Masa Berlaku Kalibrasi
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Masukkan tanggal yang tercantum pada sertifikat kalibrasi.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <CalendarDays size={18} className="text-slate-500" />
                                        Tanggal Surat Diterbitkan
                                    </label>
                                    <div>
                                        <input
                                            type="date"
                                            name="tanggal_surat_keluar"
                                            value={data.tanggal_surat_keluar}
                                            onChange={(e) => setData('tanggal_surat_keluar', e.target.value)}
                                            className={inputClass}
                                        />
                                        {errors.tanggal_surat_keluar && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.tanggal_surat_keluar}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[240px_1fr] md:gap-5">
                                    <label className="flex items-center gap-2 pt-3 text-sm font-semibold text-slate-700">
                                        <CalendarDays size={18} className="text-slate-500" />
                                        Tanggal Habis Berlaku
                                    </label>
                                    <div>
                                        <input
                                            type="date"
                                            name="tanggal_habis_berlaku"
                                            min={data.tanggal_surat_keluar || undefined}
                                            value={data.tanggal_habis_berlaku}
                                            onChange={(e) => setData('tanggal_habis_berlaku', e.target.value)}
                                            className={inputClass}
                                        />
                                        {errors.tanggal_habis_berlaku && (
                                            <p className="mt-1 text-xs text-rose-500">{errors.tanggal_habis_berlaku}</p>
                                        )}
                                        <p className="mt-1 text-xs text-slate-400">
                                            Tanggal akhir masa berlaku sertifikat kalibrasi.
                                        </p>
                                    </div>
                                </div>

                                {/* LIVE COUNTDOWN PREVIEW */}
                                <div className={`rounded-xl border p-4 ${countdownStyle.wrapper}`}>
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80">
                                                <CountdownIcon size={21} className={countdownStyle.icon} />
                                            </div>
                                            <div>
                                                <p className={`text-sm font-bold ${countdownStyle.title}`}>
                                                    Preview Masa Berlaku Kalibrasi
                                                </p>
                                                <p className="mt-0.5 text-xs text-slate-500">
                                                    Countdown dihitung otomatis dari tanggal habis berlaku.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="sm:text-right">
                                            <p className={`text-xl font-bold ${countdownStyle.value}`}>
                                                {countdown.label}
                                            </p>
                                            <p className={`mt-0.5 text-xs font-semibold ${countdownStyle.title}`}>
                                                {countdownStyle.status}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BUTTON FOOTER */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 px-6 py-5 sm:flex-row">
                            <Link
                                href={route('alatprimer.index')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                <ArrowLeft size={18} />
                                Kembali
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save size={18} />
                                {processing ? 'Menyimpan...' : 'Simpan Data'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AlatPrimerLayout>
    );
}
