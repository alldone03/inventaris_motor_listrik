import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Plus,
    Search,
    RotateCcw,
    Package,
    ChevronLeft,
    ChevronRight,
    Pencil,
    Trash2,
} from 'lucide-react';
import AlatPrimerLayout from './AlatPrimerLayout';

export default function Index({ alatPrimers, filters = {} }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();

        router.get(
            route('alatprimer.index'),
            { search },
            { preserveState: true, preserveScroll: true, replace: true }
        );
    };

    const handleReset = () => {
        setSearch('');
        router.get(route('alatprimer.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data alat primer ini?')) {
            router.delete(route('alatprimer.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const formatDate = (value) => {
        if (!value) return '—';

        // Parse YYYY-MM-DD as a local date to avoid timezone shifting.
        const parts = String(value).slice(0, 10).split('-');
        if (parts.length !== 3) return value;

        const [year, month, day] = parts;
        const date = new Date(Number(year), Number(month) - 1, Number(day));

        if (Number.isNaN(date.getTime())) return value;

        return new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        }).format(date);
    };

    // Hitung sisa masa berlaku dari tanggal habis berlaku.
    const getCountdown = (value) => {
        if (!value) {
            return {
                label: 'Belum diisi',
                className: 'bg-slate-100 text-slate-500',
            };
        }

        const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
        const expiryDate = new Date(year, month - 1, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        expiryDate.setHours(0, 0, 0, 0);

        const difference = Math.round(
            (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (Number.isNaN(difference)) {
            return {
                label: 'Tanggal tidak valid',
                className: 'bg-slate-100 text-slate-500',
            };
        }

        if (difference < 0) {
            return {
                label: `Lewat ${Math.abs(difference)} hari`,
                className: 'bg-rose-100 text-rose-700',
            };
        }

        if (difference === 0) {
            return {
                label: 'Habis hari ini',
                className: 'bg-rose-100 text-rose-700',
            };
        }

        if (difference <= 30) {
            return {
                label: `${difference} hari lagi`,
                className: 'bg-rose-100 text-rose-700',
            };
        }

        if (difference <= 75) {
            return {
                label: `${difference} hari lagi`,
                className: 'bg-amber-100 text-amber-800',
            };
        }

        return {
            label: `${difference} hari lagi`,
            className: 'bg-emerald-100 text-emerald-700',
        };
    };

    return (
        <AlatPrimerLayout>
            <Head title="Daftar Alat Primer" />

            <div className="space-y-6">
                {/* Judul halaman */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                            <span className="h-5 w-1 rounded-full bg-blue-600" />
                            Instrument Management System
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            Daftar Alat Primer
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Data inventaris dan identitas alat kalibrasi.
                        </p>
                    </div>

                    <Link
                        href={route('alatprimer.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                    >
                        <Plus size={18} />
                        Tambah Alat
                    </Link>
                </div>

                {/* Pencarian */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative flex-1">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                value={search}
                                name="search"
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama alat, merk, atau serial number..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                            />
                        </div>

                        <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                        >
                            <Search size={16} />
                            Cari
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                            <RotateCcw size={16} />
                            Reset
                        </button>
                    </form>
                </section>

                {/* Tabel inventaris - gaya tabel Alat Berat */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Package size={21} />
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-900">Data Alat Primer</h2>
                                <p className="text-xs text-slate-500">
                                    Total {alatPrimers.total} data terdaftar
                                </p>
                            </div>
                        </div>

                        <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            {alatPrimers.total} Unit
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1150px] table-fixed border-collapse text-left text-sm">
                            <colgroup>
                                <col style={{ width: '4%' }} />
                                <col style={{ width: '15%' }} />
                                <col style={{ width: '9%' }} />
                                <col style={{ width: '11%' }} />
                                <col style={{ width: '11%' }} />
                                <col style={{ width: '13%' }} />
                                <col style={{ width: '13%' }} />
                                <col style={{ width: '13%' }} />
                                <col style={{ width: '11%' }} />
                            </colgroup>
                            <thead>
                                <tr className="bg-emerald-50/80 text-slate-700">
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 text-center align-middle text-xs font-bold uppercase tracking-wide">
                                        No
                                    </th>
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 align-middle text-xs font-bold uppercase tracking-wide">
                                        Nama Alat
                                    </th>
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 align-middle text-xs font-bold uppercase tracking-wide">
                                        Merk
                                    </th>
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 align-middle text-xs font-bold uppercase tracking-wide">
                                        Serial Number
                                    </th>
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 align-middle text-xs font-bold uppercase tracking-wide">
                                        Range Pengukuran
                                    </th>
                                    <th colSpan="3" className="border-y border-emerald-100 px-4 py-3 text-center text-xs font-bold uppercase tracking-wide">
                                        Masa Berlaku Kalibrasi
                                    </th>
                                    <th rowSpan="2" className="border-y border-emerald-100 px-4 py-4 text-center align-middle text-xs font-bold uppercase tracking-wide">
                                        Aksi
                                    </th>
                                </tr>
                                <tr className="bg-emerald-50/50 text-slate-600">
                                    <th className="border-b border-emerald-100 px-4 py-3 text-center text-xs font-semibold">
                                        Tanggal Surat Diterbitkan
                                    </th>
                                    <th className="border-b border-emerald-100 px-4 py-3 text-center text-xs font-semibold">
                                        Tanggal Habis Berlaku
                                    </th>
                                    <th className="border-b border-emerald-100 px-4 py-3 text-center text-xs font-semibold">
                                        Countdown
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {alatPrimers.data.length > 0 ? (
                                    alatPrimers.data.map((alat, index) => (
                                        <tr
                                            key={alat.id}
                                            className="transition hover:bg-emerald-50/30"
                                        >
                                            <td className="px-4 py-4 text-center text-slate-500">
                                                {alatPrimers.from + index}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="font-semibold text-slate-800">
                                                    {alat.nama}
                                                </div>
                                                <div className="mt-0.5 text-xs text-slate-400">
                                                    Instrumen kalibrasi
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 text-slate-600">
                                                {alat.merk || '—'}
                                            </td>

                                            <td className="px-4 py-4 font-medium text-slate-600">
                                                {alat.serial_number || '—'}
                                            </td>

                                            <td className="px-4 py-4 text-slate-600">
                                                {alat.range || '—'}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-center text-slate-600">
                                                {formatDate(alat.tanggal_surat_keluar)}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-center">
                                                {alat.tanggal_habis_berlaku ? (
                                                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                                        {formatDate(alat.tanggal_habis_berlaku)}
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-400">—</span>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-4 text-center">
                                                {(() => {
                                                    const countdown = getCountdown(alat.tanggal_habis_berlaku);
                                                    return (
                                                        <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${countdown.className}`}>
                                                            {countdown.label}
                                                        </span>
                                                    );
                                                })()}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link
                                                        href={route('alatprimer.edit', alat.id)}
                                                        title="Edit alat"
                                                        aria-label={`Edit ${alat.nama}`}
                                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition hover:bg-blue-100"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(alat.id)}
                                                        title="Hapus alat"
                                                        aria-label={`Hapus ${alat.nama}`}
                                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="px-5 py-14 text-center">
                                            <Package size={32} className="mx-auto mb-3 text-slate-300" />
                                            <p className="font-semibold text-slate-600">
                                                Belum ada data alat primer
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                Silakan tambahkan data alat terlebih dahulu.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {alatPrimers.links && alatPrimers.links.length > 3 && (
                        <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-xs text-slate-500">
                                Menampilkan {alatPrimers.from || 0}–{alatPrimers.to || 0} dari {alatPrimers.total} data
                            </span>

                            <div className="flex flex-wrap gap-1">
                                {alatPrimers.links.map((link, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        disabled={!link.url}
                                        onClick={() => link.url && router.visit(link.url, { preserveScroll: true })}
                                        className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg px-3 py-2 text-xs font-medium transition ${
                                            link.active
                                                ? 'bg-blue-700 text-white'
                                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                        } disabled:cursor-not-allowed disabled:opacity-40`}
                                    >
                                        {index === 0 ? (
                                            <ChevronLeft size={15} />
                                        ) : index === alatPrimers.links.length - 1 ? (
                                            <ChevronRight size={15} />
                                        ) : (
                                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </AlatPrimerLayout>
    );
}
