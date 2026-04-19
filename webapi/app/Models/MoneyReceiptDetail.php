<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MoneyReceiptDetail extends Model
{
    protected $table = 'money_receipt_details';
    public $timestamps = false; 
    protected $fillable = [
        'money_receipt_id',
        'product_id',
        'price',
        'qty',
        'discount',
        'vat',   
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'qty'   => 'decimal:2',
    ];

    public function moneyReceipt(): BelongsTo
    {
        return $this->belongsTo(MoneyReceipt::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
