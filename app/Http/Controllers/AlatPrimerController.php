<?php

namespace App\Http\Controllers;

use App\Models\AlatPrimer;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Carbon\Carbon;

class AlatPrimerController extends Controller
{
    /**
     * DAFTAR ALAT PRIMER
     */
    public function index(Request $request)
    {
        $search = $request->input('search');

        $alatPrimers = AlatPrimer::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama', 'like', "%{$search}%")
                        ->orWhere('merk', 'like', "%{$search}%")
                        ->orWhere('serial_number', 'like', "%{$search}%")
                        ->orWhere('range', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Instrument/AlatPrimer/Index', [
            'alatPrimers' => $alatPrimers,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * FORM TAMBAH ALAT PRIMER
     */
    public function create()
    {
        return Inertia::render('Instrument/AlatPrimer/Create');
    }

    /**
     * SIMPAN ALAT PRIMER
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => ['nullable', 'string', 'max:255'],
            'merk' => ['nullable', 'string', 'max:255'],
            'serial_number' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('alat_primers', 'serial_number'),
            ],
            'range' => ['nullable', 'string', 'max:255'],
            'tanggal_surat_keluar' => ['nullable', 'date'],
            'tanggal_habis_berlaku' => [
                'nullable',
                'date',
                'after_or_equal:tanggal_surat_keluar',
            ],
        ]);

        AlatPrimer::create($validated);

        return redirect()
            ->route('alatprimer.index')
            ->with('success', 'Data alat primer berhasil disimpan.');
    }

    /**
     * FORM EDIT ALAT PRIMER
     */
    public function edit($id)
    {
        $alatPrimer = AlatPrimer::findOrFail($id);

        return Inertia::render('Instrument/AlatPrimer/Edit', [
            'alatPrimer' => $alatPrimer,
        ]);
    }

    /**
     * PERBARUI ALAT PRIMER
     */
    public function update(Request $request, $id)
    {
        $alatPrimer = AlatPrimer::findOrFail($id);

        $validated = $request->validate([
            'nama' => ['nullable', 'string', 'max:255'],
            'merk' => ['nullable', 'string', 'max:255'],
            'serial_number' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('alat_primers', 'serial_number')
                    ->ignore($alatPrimer->id),
            ],
            'range' => ['nullable', 'string', 'max:255'],
            'tanggal_surat_keluar' => ['nullable', 'date'],
            'tanggal_habis_berlaku' => [
                'nullable',
                'date',
                'after_or_equal:tanggal_surat_keluar',
            ],
        ]);

        $alatPrimer->update($validated);

        return redirect()
            ->route('alatprimer.index')
            ->with('success', 'Data alat primer berhasil diperbarui.');
    }

    /**
     * HAPUS ALAT PRIMER
     */
    public function destroy($id)
    {
        $alatPrimer = AlatPrimer::findOrFail($id);
        $alatPrimer->delete();

        return redirect()
            ->route('alatprimer.index')
            ->with('success', 'Data alat primer berhasil dihapus.');
    }

    /**
     * DASHBOARD ALAT PRIMER
     */
    public function dashboard()
    {
        $today = Carbon::today();

        $alatPrimers = AlatPrimer::query()
            ->latest()
            ->get();

        $totalAlat = $alatPrimers->count();

        $valid = $alatPrimers->filter(function ($alat) use ($today) {
            if (!$alat->tanggal_habis_berlaku) {
                return false;
            }

            $days = $today->diffInDays(
                Carbon::parse($alat->tanggal_habis_berlaku),
                false
            );

            return $days > 75;
        })->count();

        $expiring = $alatPrimers->filter(function ($alat) use ($today) {
            if (!$alat->tanggal_habis_berlaku) {
                return false;
            }

            $days = $today->diffInDays(
                Carbon::parse($alat->tanggal_habis_berlaku),
                false
            );

            return $days >= 0 && $days <= 75;
        })->count();

        $expired = $alatPrimers->filter(function ($alat) use ($today) {
            if (!$alat->tanggal_habis_berlaku) {
                return false;
            }

            return Carbon::parse($alat->tanggal_habis_berlaku)->lt($today);
        })->count();

        
        $recentTools = $alatPrimers
            ->take(5)
            ->map(function ($alat) use ($today) {
                $status = 'belum tersedia';

                if ($alat->tanggal_habis_berlaku) {
                    $expiryDate = Carbon::parse($alat->tanggal_habis_berlaku)->startOfDay();

                    $days = $today->copy()->startOfDay()->diffInDays(
                        $expiryDate,
                        false
                    );

                    if ($days < 0) {
                        $status = 'kedaluwarsa';
                    } elseif ($days <= 30) {
                        $status = 'akan habis';
                    } else {
                        $status = 'berlaku';
                    }
                }

                return [
                    'id' => $alat->id,
                    'nama' => $alat->nama,
                    'merk' => $alat->merk,
                    'serial_number' => $alat->serial_number,
                    'range' => $alat->range,

                    // Status kalibrasi
                    'calibration_status' => $status,

                    // Tanggal sertifikat
                    'tanggal_surat_keluar' => $alat->tanggal_surat_keluar
                        ? Carbon::parse($alat->tanggal_surat_keluar)->format('Y-m-d')
                        : null,

                    'tanggal_habis_berlaku' => $alat->tanggal_habis_berlaku
                        ? Carbon::parse($alat->tanggal_habis_berlaku)->format('Y-m-d')
                        : null,
                ];
            })
            ->values();

        return Inertia::render('Instrument/AlatPrimer/AlatPrimerDashboard', [
            'totalAlat' => $totalAlat,
            'calibrationStats' => [
                'valid' => $valid,
                'expiring' => $expiring,
                'expired' => $expired,
            ],
            'recentTools' => $recentTools,
        ]);

    }
}
