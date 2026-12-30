<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('valves', function (Blueprint $table) {
        $table->id();
        $table->string('item')->nullable();
        $table->string('model')->nullable();
        $table->string('nama_brand')->nullable();
        $table->string('serial_number')->nullable();
        $table->string('area')->nullable();
        $table->string('valve_size')->nullable();
        $table->string('body_rating')->nullable();
        $table->string('status')->nullable();
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('valves');
    }
    
};
