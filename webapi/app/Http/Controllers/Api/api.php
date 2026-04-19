<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PurchaseController;
use App\Http\Controllers\Api\StockController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MoneyReceiptController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\SupplierController;

/*
|--------------------------------------------------------------------------
| API Routes  —  routes/api.php
|--------------------------------------------------------------------------
| All routes are automatically prefixed with /api by Laravel.
| Add auth middleware (e.g. auth:sanctum) as needed.
|--------------------------------------------------------------------------
*/

// Dashboard
Route::get('/dashboard', [DashboardController::class, 'index']);

// Orders
Route::get('/orders',                [OrderController::class, 'index']);
Route::post('/orders',               [OrderController::class, 'store']);
Route::get('/orders/{id}',           [OrderController::class, 'show']);
Route::get('/orders/{id}/detail',    [OrderController::class, 'detail']);
Route::delete('/orders/{id}',        [OrderController::class, 'destroy']);

// Purchases
Route::get('/purchases',             [PurchaseController::class, 'index']);
Route::post('/purchases',            [PurchaseController::class, 'store']);
Route::get('/purchases/{id}',        [PurchaseController::class, 'show']);
Route::get('/purchases/{id}/detail', [PurchaseController::class, 'detail']);
Route::delete('/purchases/{id}',     [PurchaseController::class, 'destroy']);

// Stocks
Route::get('/stocks',                [StockController::class, 'index']);
Route::post('/stocks',               [StockController::class, 'store']);
Route::get('/stocks/balance',        [StockController::class, 'balance']);
Route::get('/stocks/products',       [StockController::class, 'getProducts']);
Route::get('/stocks/{id}',           [StockController::class, 'show']);
Route::get('/stocks/{id}/history',   [StockController::class, 'history']);
Route::delete('/stocks/{id}',        [StockController::class, 'destroy']);

// Companies
Route::get('/companies',             [CompanyController::class, 'index']);
Route::get('/companies/paginate',    [CompanyController::class, 'paginate']);
Route::get('/companies/search',      [CompanyController::class, 'search']);
Route::post('/companies',            [CompanyController::class, 'store']);
Route::get('/companies/{id}',        [CompanyController::class, 'show']);
Route::put('/companies/{id}',        [CompanyController::class, 'update']);
Route::post('/companies/{id}',       [CompanyController::class, 'update']); // multipart workaround
Route::delete('/companies/{id}',     [CompanyController::class, 'destroy']);

// Money Receipts
Route::get('/money-receipts',           [MoneyReceiptController::class, 'index']);
Route::get('/money-receipts/paginate',  [MoneyReceiptController::class, 'paginate']);
Route::post('/money-receipts',          [MoneyReceiptController::class, 'store']);
Route::get('/money-receipts/{id}',      [MoneyReceiptController::class, 'show']);
Route::put('/money-receipts/{id}',      [MoneyReceiptController::class, 'update']);
Route::delete('/money-receipts/{id}',   [MoneyReceiptController::class, 'destroy']);

// Customers
Route::get('/customers',             [CustomerController::class, 'index']);
Route::get('/customers/paginate',    [CustomerController::class, 'paginate']);
Route::get('/customers/search',      [CustomerController::class, 'search']);
Route::post('/customers',            [CustomerController::class, 'store']);
Route::get('/customers/{id}',        [CustomerController::class, 'show']);
Route::put('/customers/{id}',        [CustomerController::class, 'update']);
Route::post('/customers/{id}',       [CustomerController::class, 'update']); // multipart workaround
Route::delete('/customers/{id}',     [CustomerController::class, 'destroy']);

// Suppliers
Route::get('/suppliers',             [SupplierController::class, 'index']);
Route::get('/suppliers/paginate',    [SupplierController::class, 'paginate']);
Route::get('/suppliers/search',      [SupplierController::class, 'search']);
Route::post('/suppliers',            [SupplierController::class, 'store']);
Route::get('/suppliers/{id}',        [SupplierController::class, 'show']);
Route::put('/suppliers/{id}',        [SupplierController::class, 'update']);
Route::post('/suppliers/{id}',       [SupplierController::class, 'update']); // multipart workaround
Route::delete('/suppliers/{id}',     [SupplierController::class, 'destroy']);
