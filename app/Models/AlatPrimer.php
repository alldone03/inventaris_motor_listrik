<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AlatPrimer extends Model
{
    protected $fillable = [
        'nama',
        'merk',
        'serial_number',
        'range',
        'tanggal_surat_keluar',
        'tanggal_habis_berlaku',
    ];

    protected $casts = [
        'tanggal_surat_keluar' => 'date',
        'tanggal_habis_berlaku' => 'date',
    ];
}
