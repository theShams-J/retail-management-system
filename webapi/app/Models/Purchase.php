<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Purchase extends Model
{
    protected $table = 'purchases';

    protected $fillable = [
        'supplier_id',
        'purchase_date',
        'delivery_date',
        'shipping_address',
        'purchase_total',
        'discount',
        'vat',
        'remark',
        'status_id',
    ];

    protected $casts = [
        'purchase_date'  => 'date',
        'delivery_date'  => 'date',
        'purchase_total' => 'decimal:2',
        'discount'       => 'decimal:2',
        'vat'            => 'decimal:2',
    ];

    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class);
    }

    public function details(): HasMany
    {
        return $this->hasMany(PurchaseDetail::class);
    }
}
