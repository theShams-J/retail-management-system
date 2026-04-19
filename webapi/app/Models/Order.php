<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $table = 'orders';

    protected $fillable = [
        'customer_id',
        'order_date',
        'delivery_date',
        'shipping_address',
        'order_total',
        'discount',
        'vat',
        'remark',
        'status_id',
    ];

    protected $casts = [
        'order_date'    => 'date',
        'delivery_date' => 'date',
        'order_total'   => 'decimal:2',
        'discount'      => 'decimal:2',
        'vat'           => 'decimal:2',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function details(): HasMany
    {
        return $this->hasMany(OrderDetail::class);
    }
}
