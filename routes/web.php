<?php

use App\Http\Controllers\AlatBeratController;
use App\Http\Controllers\AlatBeratDashboardController;
use App\Http\Controllers\AlatPrimerController;
use App\Http\Controllers\ApproverController;
use App\Http\Controllers\DashboardMainController;
use App\Http\Controllers\GovernorController;
use App\Http\Controllers\GovernorDashboardController;
use App\Http\Controllers\InstrumentDashboardController;
use App\Http\Controllers\ListrikDashboardController;
use App\Http\Controllers\MotorChecklistController;
use App\Http\Controllers\MotorController;
use App\Http\Controllers\ProfileController;
use App\Models\AlatBerat;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use App\Http\Controllers\ValveDashboardController;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard
    Route::get('/dashboard', [DashboardMainController::class, 'index'])->name('dashboard');
    // route group /listrik
    Route::prefix('listrik')->middleware(['CheckAccess:VP|DeptHarListrikInstrumentAlatBerat,AVP|WLI,SPV|BengkelListrik,Staff|BengkelListrik,user|user'])->group(function () {
        Route::get('/dashboard', [ListrikDashboardController::class, 'index'])->name('listrik_dashboard');

        // Motor Nameplate Bulk Print
        Route::get('/motors/print-nameplates', [MotorController::class, 'printNameplates'])->name('motors.print-nameplates');

        // Motor CRUD
        Route::resource('motors', MotorController::class);

        // Motor Checklists
        Route::get('/motors/{motor}/checklists/create', [MotorChecklistController::class, 'create'])->name('motors.checklists.create');
        Route::post('/motors/{motor}/checklists', [MotorChecklistController::class, 'store'])->name('motors.checklists.store');
        Route::get('/checklists/{checklist}', [MotorChecklistController::class, 'show'])->name('checklists.show');
        Route::get('/checklists/{checklist}/edit', [MotorChecklistController::class, 'edit'])->name('checklists.edit');
        Route::put('/checklists/{checklist}', [MotorChecklistController::class, 'update'])->name('checklists.update');
        Route::delete('/checklists/{checklist}', [MotorChecklistController::class, 'destroy'])->name('checklists.destroy');
        // Approvers
        Route::resource('approvers', ApproverController::class)->except(['create', 'show', 'edit']);
    });
    // instrument

    // instrument
    Route::prefix('instrument')->middleware(['CheckAccess:VP|DeptHarListrikInstrumentAlatBerat,AVP|WLI,AVP|BengkelInstrumen,SPV|BengkelInstrumen,Staff|BengkelInstrumen,user|user'])->group(function () {
        Route::get('/dashboard', [InstrumentDashboardController::class, 'index'])
            ->name('instrument_dashboard');

        // Dashboard Governor
        Route::get('/governor', [GovernorDashboardController::class, 'index'])
            ->name('governor.dashboard');
        Route::get('governor/index', [GovernorController::class, 'index'])
            ->name('governor.index');

        Route::get('governor/create', [GovernorController::class, 'create'])
            ->name('governor.create');
        Route::post('governor/store', [GovernorController::class, 'store'])
            ->name('governor.store');
        Route::get('governor/{id}/edit', [GovernorController::class, 'edit'])
            ->name('governor.edit');
        Route::put('governor/{id}/update', [GovernorController::class, 'update'])
            ->name('governor.update');
        Route::delete('governor/{id}/delete', [GovernorController::class, 'delete'])
            ->name('governor.delete');
        Route::get('governor/{id}/uploadpdf', [GovernorController::class, 'uploadpdf'])
            ->name('governor.uploadpdf');
        Route::post('/governor/upload/{record}', [GovernorController::class, 'uploadedPdf'])
            ->name('governor.uploadedpdf');
        // Route::post('')
        // Dashboard Alat Primer
        
        // Dashboard Alat Primer
        Route::get('/alat-primer/dashboard', [AlatPrimerController::class, 'dashboard'])
            ->name('alatprimer_dashboard');

        // CRUD Alat Primer
        Route::get('/alat-primer/create', [AlatPrimerController::class, 'create'])
            ->name('alatprimer.create');

        Route::get('/alat-primer/daftar', [AlatPrimerController::class, 'index'])
            ->name('alatprimer.index');

        Route::post('/alat-primer/store', [AlatPrimerController::class, 'store'])
            ->name('alatprimer.store');

        Route::get('/alat-primer/{id}/edit', [AlatPrimerController::class, 'edit'])
            ->name('alatprimer.edit');

        Route::put('/alat-primer/{id}', [AlatPrimerController::class, 'update'])
            ->name('alatprimer.update');

        Route::delete('/alat-primer/{id}', [AlatPrimerController::class, 'destroy'])
            ->name('alatprimer.destroy');
    // Valve
        // Valve Dashboard
        Route::get('/valve/dashboard', [ValveDashboardController::class, 'index'])
            ->name('valve.dashboard');

        // Valve Create
        Route::get('/valve/create', function () {
            return Inertia::render('Instrument/Valve/Create');
        })->name('valve.create');

        // Valve Index
        Route::get('/valve', function () {
            return Inertia::render('Instrument/Valve/Index', [
                'valves' => \App\Models\Valve::orderBy('id', 'desc')->get(),
            ]);
        })->name('valve.index');

    });
    // Alat Berat
    Route::prefix('alat_berat')
        ->middleware([
            'CheckAccess:VP|DeptHarListrikInstrumentAlatBerat,AVP|BengkelListrik,AVP|WLI,user|user,AVP|AlatBerat,Admin|AlatBerat',
            'auth',
            'verified',
        ])
        ->group(function () {
            Route::get('/dashboard', [AlatBeratDashboardController::class, 'index'])
                ->name('alatberat_dashboard');
            Route::get('/daftar', [AlatBeratController::class, 'index'])
                ->name('alatberat.index');
            // Tambah Alat Berat
            Route::get('/create', [AlatBeratController::class, 'create'])
                ->name('alatberat.create');

            Route::post('/store', [AlatBeratController::class, 'store'])
                ->name('alatberat.store');

            // Edit Alat Berat
            Route::get('/{alatBerat}/edit', [AlatBeratController::class, 'edit'])
                ->name('alatberat.edit');

            Route::put('/{alatBerat}', [AlatBeratController::class, 'update'])
                ->name('alatberat.update');

            // Hapus Alat Berat
            Route::delete('/{id}', [AlatBeratController::class, 'destroy'])
                ->name('alatberat.delete');
            // Upload Dokumen PDF SILO
            Route::post('/{alatBerat}/upload-pdf', [AlatBeratController::class, 'uploadPdf'])
                ->name('alatberat.uploadPdf');
            // Lihat Dokumen PDF SILO
            Route::get('/{alatBerat}/view-pdf', function (AlatBerat $alatBerat) {
                if (! $alatBerat->pdf_path || ! Storage::disk('public')->exists($alatBerat->pdf_path)) {
                    abort(404);
                }

                return response()->file(
                    storage_path('app/public/'.$alatBerat->pdf_path)
                );
            })->name('alatberat.viewPdf');
        });

    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

});

require __DIR__.'/auth.php';
