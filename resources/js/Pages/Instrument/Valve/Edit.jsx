
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Pencil,
    Save,
    X,
    ChevronRight,
    Home,
    Gauge,
    ClipboardList,
} from 'lucide-react';

import ValveLayout from './ValveLayout';

const inputClass = `
    w-full px-4 py-3 rounded-xl
    border border-slate-300 bg-white
    text-slate-800 text-sm
    placeholder:text-slate-400
    focus:outline-none focus:ring-2
    focus:ring-emerald-500/30
    focus:border-emerald-600
    transition-all
`;

const labelClass = 'block text-sm font-semibold text-slate-700 mb-2';

export default function Edit({ valve }) {

    const fields = [
        {
            name: 'item',
            label: 'Item',
            type: 'select',
            options: ['Control Valve', 'Ball Valve', 'Gate Valve', 'Globe Valve'],
            placeholder: 'Pilih jenis valve',
        },
        {
            name: 'model',
            label: 'Model',
            placeholder: 'Masukkan model valve',
        },
        {
            name: 'nama_brand',
            label: 'Nama Brand',
            placeholder: 'Masukkan nama brand',
        },
        {
            name: 'serial_number',
            label: 'Serial Number',
            placeholder: 'Masukkan serial number',
        },
        {
            name: 'area',
            label: 'Area',
            placeholder: 'Masukkan area operasional',
        },
        {
            name: 'valve_size',
            label: 'Valve Size',
            placeholder: 'Contoh: 2 inch',
        },
        {
            name: 'body_rating',
            label: 'Body Rating',
            placeholder: 'Contoh: Class 150',
        },
        {
            name: 'status',
            label: 'Status',
            type: 'select',
            options: ['Operasi', 'Maintenance', 'Rusak', 'Nonaktif'],
            placeholder: 'Pilih status',
        },
    ];

    return (
        <ValveLayout>
            <Head title="Edit Valve" />

            <div className="min-h-screen bg-[#F3F7F4] p-4 md:p-6">

                {/* BANNER */}
                <div className="relative overflow-hidden rounded-2xl
                    h-[190px] shadow-md">

                    <img
                        src="/Valve/IndexValve.png"
                        alt="Valve Management"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r
                        from-[#092F29]/95 via-[#104C40]/85 to-[#123F36]/30" />

                    <div className="relative z-10 h-full flex flex-col
                        justify-center px-7 md:px-10 text-white">

                        <p className="text-xs font-bold tracking-[0.18em]
                            text-emerald-200">
                            ● INSTRUMENT MANAGEMENT SYSTEM
                        </p>

                        <h1 className="text-3xl font-bold mt-3">
                            Valve Management
                        </h1>

                        <p className="text-sm text-white/80 mt-2">
                            Pengelolaan dan pemantauan data inventaris valve.
                        </p>
                    </div>
                </div>

                {/* BREADCRUMB */}
                <div className="flex items-center gap-2 mt-6 mb-5
                    text-sm text-slate-500 flex-wrap">

                    <Link href={route('dashboard')}
                        className="hover:text-emerald-700">
                        <Home size={16} />
                    </Link>

                    <ChevronRight size={15} />

                    <Link href={route('valve.dashboard')}
                        className="hover:text-emerald-700">
                        Valve
                    </Link>

                    <ChevronRight size={15} />

                    <span className="font-semibold text-emerald-700">
                        Edit Valve
                    </span>
                </div>

                {/* FORM CARD */}
                <section className="bg-white rounded-2xl
                    border border-slate-200 shadow-sm p-5 md:p-7">

                    <div className="flex items-center gap-4 mb-7">

                        <div className="w-14 h-14 rounded-xl
                            bg-[#E1F1E9] text-[#176B50]
                            flex items-center justify-center">
                            <Pencil size={25} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                                Edit Valve
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Ubah dan perbarui informasi data valve.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={(e) => e.preventDefault()}>

                        <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr]
                            gap-7">

                            {/* LEFT IMAGE */}
                            <div className="flex flex-col">

                                <div className="bg-[#EDF5F0] rounded-2xl
                                    h-[250px] flex items-center justify-center
                                    p-5 border border-[#D8E9DF]">

                                    <img
                                        src="/Valve/IndexValve.png"
                                        alt="Valve"
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                <div className="bg-[#145442] rounded-xl
                                    p-4 text-center text-white mt-3">

                                    <h3 className="font-bold text-lg">
                                        Valve
                                    </h3>

                                    <p className="text-xs text-white/80 mt-1">
                                        Control, Ball, Gate, Globe
                                    </p>
                                </div>

                                <div className="mt-4 p-4 rounded-xl
                                    bg-emerald-50 border border-emerald-100">

                                    <div className="flex items-center gap-2
                                        text-emerald-800 font-semibold text-sm">
                                        <ClipboardList size={17} />
                                        Informasi
                                    </div>

                                    <p className="text-xs text-emerald-700
                                        leading-relaxed mt-2">
                                        Periksa kembali perubahan data sebelum
                                        menyimpan pembaruan.
                                    </p>
                                </div>
                            </div>

                            {/* RIGHT FORM */}
                            <div>

                                <div className="flex items-center gap-2
                                    mb-5 pb-3 border-b border-slate-100">

                                    <Gauge size={19}
                                        className="text-emerald-700" />

                                    <h3 className="font-bold text-slate-800">
                                        Informasi dan Spesifikasi Valve
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2
                                    gap-x-5 gap-y-5">

                                    {fields.map((field) => (
                                        <div key={field.name}>

                                            <label className={labelClass}>
                                                {field.label}
                                                <span className="text-red-500 ml-1">
                                                    *
                                                </span>
                                            </label>

                                            {field.type === 'select' ? (
                                                <select
                                                    name={field.name}
                                                    required
                                                    defaultValue={valve?.[field.name] ?? ''}
                                                    className={inputClass}
                                                >
                                                    <option value="" disabled>
                                                        {field.placeholder}
                                                    </option>

                                                    {field.options.map(option => (
                                                        <option
                                                            key={option}
                                                            value={option}
                                                        >
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <input
                                                    type="text"
                                                    name={field.name}
                                                    required
                                                    defaultValue={valve?.[field.name] ?? ''}
                                                    placeholder={field.placeholder}
                                                    className={inputClass}
                                                />
                                            )}

                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex flex-col-reverse sm:flex-row
                            justify-end gap-3 mt-9 pt-6
                            border-t border-slate-200">

                            <Link
                                href={route('valve.index')}
                                className="inline-flex items-center
                                    justify-center gap-2 px-6 py-3
                                    rounded-xl border border-emerald-700
                                    text-emerald-800 font-semibold text-sm
                                    hover:bg-emerald-50 transition"
                            >
                                <X size={18} />
                                Batal
                            </Link>

                            <button
                                type="submit"
                                className="inline-flex items-center
                                    justify-center gap-2 px-6 py-3
                                    rounded-xl bg-[#147653]
                                    hover:bg-[#0E5D40] text-white
                                    font-semibold text-sm shadow-sm transition"
                            >
                                <Save size={18} />
                                Simpan Perubahan
                            </button>

                        </div>
                    </form>
                </section>
            </div>
        </ValveLayout>
    );
}
