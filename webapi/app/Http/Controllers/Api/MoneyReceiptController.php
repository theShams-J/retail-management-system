<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MoneyReceipt;
use App\Models\MoneyReceiptDetail;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class MoneyReceiptController extends Controller
{
    /**
     * GET /api/money-receipts
     */
    public function index(): JsonResponse
    {
        $receipts = MoneyReceipt::orderBy('id', 'desc')->get();
        return response()->json(['money_receipts' => $receipts]);
    }

    /**
     * GET /api/money-receipts/paginate?page=1&perpage=10
     */
    public function paginate(Request $request): JsonResponse
    {
        $perPage = $request->integer('perpage', 10);
        $result  = MoneyReceipt::orderBy('id', 'desc')->paginate($perPage);

        return response()->json([
            'money_receipts' => $result->items(),
            'total_records'  => $result->total(),
        ]);
    }

    /**
     * GET /api/money-receipts/{id}
     */
    public function show(int $id): JsonResponse
    {
        $receipt = MoneyReceipt::with('details.product')->findOrFail($id);
        return response()->json(['moneyreceipt' => $receipt]);
    }

    /**
     * POST /api/money-receipts
     */
    public function store(Request $request): JsonResponse
{
    $validated = $request->validate([
        'customer_id'           => 'required|integer|exists:customers,id',
        'receipt_total'         => 'required|numeric|min:0',
        'remark'                => 'nullable|string',
        'discount'              => 'nullable|numeric|min:0',
        'vat'                   => 'nullable|numeric|min:0',
        'products'              => 'required|array|min:1',
        'products.*.product_id' => 'required|integer|exists:products,id',
        'products.*.price'      => 'required|numeric|min:0',
        'products.*.qty'        => 'required|numeric|min:0.01',
        'products.*.vat'        => 'nullable|numeric|min:0',
        'products.*.discount'   => 'nullable|numeric|min:0',
    ]);

    $receipt = MoneyReceipt::create([
        'customer_id'   => $validated['customer_id'],
        'receipt_total' => $validated['receipt_total'],
        'discount'      => $validated['discount'] ?? 0,
        'vat'           => $validated['vat'] ?? 0,
        'remark'        => $validated['remark'] ?? 'NA',
    ]);

    foreach ($request->input('products') as $product) {
        MoneyReceiptDetail::create([
            'money_receipt_id' => $receipt->id,
            'product_id'       => $product['product_id'],
            'price'            => $product['price'],
            'qty'              => $product['qty'],
            'vat'              => $product['vat']      ?? 0,
            'discount'         => $product['discount'] ?? 0,
        ]);
    }

    return response()->json(['id' => $receipt->id, 'status' => 'success'], 201);
}

    /**
     * PUT /api/money-receipts/{id}
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $receipt = MoneyReceipt::findOrFail($id);

        $validated = $request->validate([
            'customer_id'   => 'required|integer|exists:customers,id',
            'receipt_total' => 'required|numeric|min:0',
            'remark'        => 'nullable|string',
        ]);

        $receipt->update([
            'customer_id'   => $validated['customer_id'],
            'receipt_total' => $validated['receipt_total'],
            'remark'        => $validated['remark'] ?? 'NA',
        ]);

        return response()->json(['success' => 'yes']);
    }

    /**
     * DELETE /api/money-receipts/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        $receipt = MoneyReceipt::findOrFail($id);
        $receipt->details()->delete(); // delete lines first
        $receipt->delete();
        return response()->json(['success' => 'yes']);
    }
}