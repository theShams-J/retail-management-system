<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TransactionType extends Model
{
    protected $table = 'transaction_types';

    protected $fillable = ['name'];

    public function stocks(): HasMany
    {
        return $this->hasMany(Stock::class);
    }
}
