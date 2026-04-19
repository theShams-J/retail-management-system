<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $table = 'products';

    protected $fillable = [
        'name', 'offer_price', 'manufacturer_id', 'regular_price', 'description', 
        'photo', 'product_category_id', 'product_section_id', 'is_featured', 
        'star', 'is_brand', 'offer_discount', 'uom_id', 'weight', 'barcode', 
        'product_type_id', 'product_unit_id'
    ];

    // Matches 'category' in ->with()
    public function category(): BelongsTo
    {
        return $this->belongsTo(ProductCategory::class, 'product_category_id');
    }

    // Matches 'type' in ->with()
    public function type(): BelongsTo
    {
        return $this->belongsTo(ProductType::class, 'product_type_id');
    }

    // Matches 'uom' in ->with()
    public function uom(): BelongsTo
    {
        return $this->belongsTo(Uom::class, 'uom_id');
    }

    // Matches 'manufacturer' in ->with()
    public function manufacturer(): BelongsTo
    {
        return $this->belongsTo(Manufacturer::class, 'manufacturer_id');
    }
}