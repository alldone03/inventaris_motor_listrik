<?php

namespace App\Http\Controllers;

use App\Models\Valve;
use Inertia\Inertia;

class ValveDashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Instrument/Valve/ValveDashboard', [
            'valves' => Valve::select('id', 'area')->get(),
        ]);
    }
}