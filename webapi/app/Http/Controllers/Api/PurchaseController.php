<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Purchase;
use App\Models\PurchaseDetail;
use App\Models\Stock;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PurchaseController extends Controller
{
    /**
     * GET /api/purchases
     * List all purchases with supplier name.
     */
    public function index(): JsonResponse
    {
        $purchases = Purchase::select(
                'purchases.id',
                'purchases.purchase_date as date',
                'suppliers.name',
                'purchases.purchase_total'
            )
            ->leftJoin('suppliers', 'suppliers.id', '=', 'purchases.supplier_id')
            ->orderByDesc('purchases.id')
            ->get();

        return response()->json(['purchases' => $purchases]);
    }

    /**
     * POST /api/purchases
     * Create a new purchase, its detail lines, and incoming stock entries.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'supplier_id'      => 'required|integer|exists:suppliers,id',
            'purchase_date'    => 'required|date',
            'delivery_date'    => 'nullable|date',
            'shipping_address' => 'nullable|string',
            'purchase_total'   => 'required|numeric|min:0',
            'discount'         => 'nullable|numeric|min:0',
            'vat'              => 'nullable|numeric|min:0',
            'remark'           => 'nullable|string',
            'products'         => 'required|array|min:1',
            'products.*.product_id'   => 'required|integer|exists:products,id',
            'products.*.qty'          => 'required|numeric|min:0.01',
            'products.*.price'        => 'required|numeric|min:0',
            'products.*.warehouse_id' => 'nullable|integer|exists:warehouses,id',
        ]);

        $purchase = Purchase::create([
            'supplier_id'      => $validated['supplier_id'],
            'purchase_date'    => $validated['purchase_date'],
            'delivery_date'    => $validated['delivery_date'] ?? $validated['purchase_date'],
            'shipping_address' => $validated['shipping_address'] ?? 'N/A',
            'purchase_total'   => $validated['purchase_total'],
            'discount'         => $validated['discount'] ?? 0,
            'vat'              => $validated['vat'] ?? 0,
            'remark'           => $validated['remark'] ?? '',
            'status_id'        => 1,
        ]);

        $now = now();

        foreach ($validated['products'] as $product) {
            // Save purchase detail line
            PurchaseDetail::create([
                'purchase_id' => $purchase->id,
                'product_id'  => $product['product_id'],
                'qty'         => $product['qty'],
                'price'       => $product['price'],
                'vat'         => 0,
                'discount'    => 0,
                'uom_id'     => 1,
            ]);

            // Add to stock (positive qty = incoming)
            Stock::create([
                'product_id'          => $product['product_id'],
                'qty'                 => $product['qty'],
                'transaction_type_id' => 4, // Purchase
                'remark'              => "Purchase ID: {$purchase->id}",
                'created_at'          => $now,
                'warehouse_id'        => $product['warehouse_id'] ?? 1,
                'uom_id'     => 1,
            ]);
        }

        return response()->json(['success' => 'yes', 'status' => 'success'], 201);
    }

    /**
     * GET /api/purchases/{id}
     * Find a single purchase with supplier and product details.
     */
    public function show(int $id): JsonResponse
    {
        $purchase = Purchase::findOrFail($id);
        $supplier = $purchase->supplier;
        $products = PurchaseDetail::with('product')->where('purchase_id', $id)->get();

        return response()->json([
            'purchase' => $purchase,
            'supplier' => $supplier,
            'products' => $products,
        ]);
    }

    /**
     * GET /api/purchases/{id}/detail
     * Detailed view with joined product names.
     */
    public function detail(int $id): JsonResponse
    {
        $purchase = Purchase::select(
                'purchases.id',
                'purchases.purchase_date as date',
                'suppliers.name',
                'purchases.purchase_total'
            )
            ->leftJoin('suppliers', 'suppliers.id', '=', 'purchases.supplier_id')
            ->where('purchases.id', $id)
            ->get();

        $details = PurchaseDetail::select(
                'purchase_details.id',
                'products.name',
                'purchase_details.qty',
                'purchase_details.price',
                'purchase_details.vat'
            )
            ->leftJoin('products', 'products.id', '=', 'purchase_details.product_id')
            ->where('purchase_details.purchase_id', $id)
            ->get();

        return response()->json([
            'purchase' => $purchase,
            'details'  => $details,
        ]);
    }

    /**
     * DELETE /api/purchases/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        Purchase::findOrFail($id)->delete();
        return response()->json(['success' => 'yes']);
    }
}
