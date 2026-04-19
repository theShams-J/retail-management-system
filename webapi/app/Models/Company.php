<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    protected $table = 'companies';

    protected $fillable = [
        'name',
        'mobile',
        'bin',
        'email',
        'website',
        'city',
        'area',
        'street_address',
        'post_code',
        'inactive',
        'logo',
    ];

    protected $casts = [
        'inactive' => 'boolean',
    ];
}
