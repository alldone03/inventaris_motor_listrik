<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('alat_primers', function (Blueprint $table) {
            $table->date('tanggal_surat_keluar')->nullable();
            $table->date('tanggal_habis_berlaku')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('alat_primers', function (Blueprint $table) {
            $table->dropColumn([
                'tanggal_surat_keluar',
                'tanggal_habis_berlaku',
            ]);
        });
    }
};