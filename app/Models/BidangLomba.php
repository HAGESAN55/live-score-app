<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BidangLomba extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode',
        'nama',
        'status',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function pesertas()
    {
        return $this->hasMany(Peserta::class);
    }

    public function moduls()
    {
        return $this->hasMany(Modul::class);
    }
}