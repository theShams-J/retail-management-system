<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductCategory extends Model
{
    use HasFactory;

    
    protected $table = 'product_categories';

    protected $fillable = [
        'name',
        'section_id',
    ];

    // If you want to use Laravel's automatic timestamp handling:
    // Note: Your SQL shows created_at as a timestamp and updated_at as datetime.
    public $timestamps = true;
}