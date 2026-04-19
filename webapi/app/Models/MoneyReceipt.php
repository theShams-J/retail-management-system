<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MoneyReceipt extends Model
{
    protected $table = 'money_receipts';

    protected $fillable = [
        'customer_id',
        'receipt_total',
        'remark',
    ];

    protected $casts = [
        'receipt_total' => 'decimal:2',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function details(): HasMany
    {
        return $this->hasMany(MoneyReceiptDetail::class);
    }
}
