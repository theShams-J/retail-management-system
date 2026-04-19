<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Stock;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class StockController extends Controller
{
    /**
     * GET /api/stocks
     * List all products (acts as stock product list).
     */
    public function index(): JsonResponse
    {
        $products = Product::all();

        return response()->json([
            'benchmark' => ['time' => '0ms'],
            'products'  => $products,
        ]);
    }

    /**
     * GET /api/stocks/balance
     * Current stock balance grouped by product.
     */
   public function balance(Request $request): JsonResponse
{
    $stock = new Stock();
    $product = new Product();

    $stockTable = $stock->getTable();
    $productTable = $product->getTable();

    $query = $stock->newQuery()
        ->join($productTable, "{$productTable}.id", '=', "{$stockTable}.product_id")
        ->select([
            "{$productTable}.id",
            "{$productTable}.name",
        ])
        ->selectRaw("SUM(qty) as total")
        ->groupBy(
            "{$productTable}.id",
            "{$productTable}.name"
        )
        ->orderBy("{$productTable}.id", 'desc');

    if ($request->filled('q')) {
        $query->where("{$productTable}.name", 'like', '%' . $request->q . '%');
    }

    return response()->json([
        'balance' => $query->get(),
    ]);
}

    /**
     * GET /api/stocks/{id}
     * Find a single stock entry.
     */
    public function show(int $id): JsonResponse
    {
        $stock = Stock::findOrFail($id);
        return response()->json(['stock' => $stock]);
    }

    /**
     * POST /api/stocks
     * Save a manual stock adjustment.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id'          => 'required|integer|exists:products,id',
            'qty'                 => 'required|numeric',
            'transaction_type_id' => 'required|integer',
            'remark'              => 'nullable|string',
            'warehouse_id'        => 'nullable|integer',
            'uom_id'              => 'nullable|integer',
        ]);

        $stock = Stock::create([
            'product_id'          => $validated['product_id'],
            'qty'                 => $validated['qty'],
            'transaction_type_id' => $validated['transaction_type_id'],
            'remark'              => $validated['remark'] ?? '',
            'warehouse_id'        => $validated['warehouse_id'] ?? 1,
            'uom_id'              => $validated['uom_id'] ?? 1,
            'created_at'          => now(),
        ]);

        return response()->json([
            'status'  => 'success',
            'id'      => $stock->id,
            'message' => 'Stock Record Successfully Saved',
        ], 201);
    }

    /**
     * DELETE /api/stocks/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        Stock::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Record deleted']);
    }

    /**
     * GET /api/stocks/{id}/history
     * Transaction history for a specific product.
     */
    public function history(int $productId): JsonResponse
    {
        $history = Stock::select(
                'stocks.id',
                'stocks.qty',
                'transaction_types.name as type',
                'stocks.remark',
                'stocks.created_at'
            )
            ->join('transaction_types', 'transaction_types.id', '=', 'stocks.transaction_type_id')
            ->where('stocks.product_id', $productId)
            ->orderByDesc('stocks.id')
            ->get();

        return response()->json(['history' => $history]);
    }

    /**
     * GET /api/stocks/products
     * Get all products for dropdowns.
     */
    public function getProducts(): JsonResponse
    {
        $products = Product::select('id', 'name')
            ->orderBy('name')
            ->get();

        return response()->json(['products' => $products]);
    }
}