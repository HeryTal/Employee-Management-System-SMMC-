<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasFactory;

    protected $fillable = [
        'ID',
        'Name',
        'Department',
    ];

    protected $primaryKey = 'Person ID'; // Définition de la clé primaire

    public $incrementing = false; // Indique que la clé primaire n'est pas auto-incrémentée

    protected $keyType = 'string'; //// Indique le type de données de la clé primaire
    // Définir les relations, les accesseurs et les mutateurs si nécessaire
}

