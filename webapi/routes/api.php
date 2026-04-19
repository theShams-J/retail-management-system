<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;  // ← Add this line
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PurchaseController;
use App\Http\Controllers\Api\StockController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MoneyReceiptController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\SupplierController;
use App\Http\Controllers\Api\ProductController;
// Add this at the top of routes/api.php
use App\Http\Controllers\Api\ProductCategoryController;
use App\Http\Controllers\Api\ProductTypeController; // <--- Add this
use App\Http\Controllers\Api\UomController;         // <--- Add this
use App\Http\Controllers\Api\ManufacturerController;

// ─── Auth (Public) ───────────────────────────────────────────
Route::post('/auth/login', [AuthController::class, 'login']);
// Route::get('/stocks/products',     [StockController::class, 'getProducts']);
// ─── Protected Routes ────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // ─── Auth ────────────────────────────────────────────────
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/user',    [AuthController::class, 'user']);

    Route::get('users/roles',    [UserController::class, 'roles']);
    Route::get('users/paginate', [UserController::class, 'paginate']);
    Route::apiResource('users', UserController::class);
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // ─── Customers ───────────────────────────────────────────
    Route::get('/customers',           [CustomerController::class, 'index']);
    Route::get('/customers/paginate',  [CustomerController::class, 'paginate']);
    Route::get('/customers/search',    [CustomerController::class, 'search']);
    Route::get('/customers/{id}',      [CustomerController::class, 'show']);
    Route::post('/customers',          [CustomerController::class, 'store']);
    Route::put('/customers/{id}',      [CustomerController::class, 'update']);
    Route::post('/customers/{id}',     [CustomerController::class, 'update']); // multipart workaround
    Route::delete('/customers/{id}',   [CustomerController::class, 'destroy']);

    // ─── Suppliers ───────────────────────────────────────────
    Route::get('/suppliers',           [SupplierController::class, 'index']);
    Route::get('/suppliers/paginate',  [SupplierController::class, 'paginate']);
    Route::get('/suppliers/search',    [SupplierController::class, 'search']);
    Route::get('/suppliers/{id}',      [SupplierController::class, 'show']);
    Route::post('/suppliers',          [SupplierController::class, 'store']);
    Route::put('/suppliers/{id}',      [SupplierController::class, 'update']);
    Route::post('/suppliers/{id}',     [SupplierController::class, 'update']); // multipart workaround
    Route::delete('/suppliers/{id}',   [SupplierController::class, 'destroy']);

    // ─── Products ────────────────────────────────────────────
    Route::get('/products',            [ProductController::class, 'index']);
    Route::get('/products/search',     [ProductController::class, 'search']);
    Route::get('/products/{id}',       [ProductController::class, 'show']);
    Route::post('/products',           [ProductController::class, 'store']);
    Route::put('/products/{id}',       [ProductController::class, 'update']);
    Route::delete('/products/{id}',    [ProductController::class, 'destroy']);

    // ─── Orders ──────────────────────────────────────────────
    Route::get('/orders',              [OrderController::class, 'index']);
    Route::get('/orders/{id}/detail',  [OrderController::class, 'detail']);
    Route::get('/orders/{id}',         [OrderController::class, 'show']);
    Route::post('/orders',             [OrderController::class, 'store']);
    Route::delete('/orders/{id}',      [OrderController::class, 'destroy']);

    // ─── Purchases ───────────────────────────────────────────
    Route::get('/purchases',             [PurchaseController::class, 'index']);
    Route::get('/purchases/{id}/detail', [PurchaseController::class, 'detail']);
    Route::get('/purchases/{id}',        [PurchaseController::class, 'show']);
    Route::post('/purchases',            [PurchaseController::class, 'store']);
    Route::delete('/purchases/{id}',     [PurchaseController::class, 'destroy']);

    // ─── Stocks ──────────────────────────────────────────────
    Route::get('/stocks/balance',      [StockController::class, 'balance']);
    Route::get('/stocks/products',     [StockController::class, 'getProducts']);
    Route::get('/stocks/{id}/history', [StockController::class, 'history']);
    Route::get('/stocks',              [StockController::class, 'index']);
    Route::get('/stocks/{id}',         [StockController::class, 'show']);
    Route::post('/stocks',             [StockController::class, 'store']);
    Route::delete('/stocks/{id}',      [StockController::class, 'destroy']);

    // ─── Companies ───────────────────────────────────────────
    Route::get('/companies/paginate',  [CompanyController::class, 'paginate']);
    Route::get('/companies/search',    [CompanyController::class, 'search']);
    Route::get('/companies',           [CompanyController::class, 'index']);
    Route::get('/companies/{id}',      [CompanyController::class, 'show']);
    Route::post('/companies',          [CompanyController::class, 'store']);
    Route::put('/companies/{id}',      [CompanyController::class, 'update']);
    Route::post('/companies/{id}',     [CompanyController::class, 'update']); // multipart workaround
    Route::delete('/companies/{id}',   [CompanyController::class, 'destroy']);

    // ─── Money Receipts ──────────────────────────────────────
    Route::get('/money-receipts/paginate', [MoneyReceiptController::class, 'paginate']);
    Route::get('/money-receipts',          [MoneyReceiptController::class, 'index']);
    Route::get('/money-receipts/{id}',     [MoneyReceiptController::class, 'show']);
    Route::post('/money-receipts',         [MoneyReceiptController::class, 'store']);
    Route::put('/money-receipts/{id}',     [MoneyReceiptController::class, 'update']);
    Route::delete('/money-receipts/{id}',  [MoneyReceiptController::class, 'destroy']);

    // Resource route for Product Categories
    Route::apiResource('categories', ProductCategoryController::class);
    Route::apiResource('product-types', ProductTypeController::class);
    Route::apiResource('uoms', UomController::class);
    Route::apiResource('manufacturers', ManufacturerController::class);
    Route::post('/product/save', [ProductController::class, 'store']);


    Route::put('categories/{id}', [ProductCategoryController::class, 'update']); // To save edits
    Route::delete('categories/{id}', [ProductCategoryController::class, 'destroy']); // To delete
   
});