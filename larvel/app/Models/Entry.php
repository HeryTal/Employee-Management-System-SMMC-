<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Entry extends Model
{
    use HasFactory;

    protected $table = 'entry'; // Nom de la table dans la base de données

    protected $fillable = [
        'ID',
        'Name',
        'Time',
        'exitTime'
    ];
    protected $primaryKey = 'ID'; // Clé primaire

    public $incrementing = false; // Indique que la clé primaire n'est pas auto-incrémentée

    protected $keyType = 'string'; // Type de données de la clé primaire

    // Autres relations, accesseurs et mutateurs s'ils sont nécessaires
}
