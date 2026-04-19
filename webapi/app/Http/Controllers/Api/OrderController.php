<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderDetail;
use App\Models\Stock;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OrderController extends Controller
{
    /**
     * GET /api/orders
     * GET /api/orders?page=1&perpage=10
     * GET /api/orders?q=searchterm
     */
    public function index(Request $request): JsonResponse
    {
        $query = Order::select(
                'orders.id',
                'orders.order_date as date',
                'customers.name',
                'orders.order_total'
            )
            ->leftJoin('customers', 'customers.id', '=', 'orders.customer_id')
            ->orderByDesc('orders.id');

        // Search by customer name
        if ($request->filled('q')) {
            $query->where('customers.name', 'like', "%{$request->q}%");
        }

        // If page param exists, paginate — otherwise return all
        if ($request->filled('page')) {
            $perPage = $request->integer('perpage', 10);
            $result  = $query->paginate($perPage);
            return response()->json([
                'orders'        => $result->items(),
                'total_records' => $result->total(),
            ]);
        }

        return response()->json(['orders' => $query->get()]);
    }

    /**
     * POST /api/orders
     * Create a new order along with order details and stock deductions.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id'      => 'required|integer|exists:customers,id',
            'order_date'       => 'required|date',
            'delivery_date'    => 'required|date',
            'shipping_address' => 'required|string',
            'order_total'      => 'required|numeric|min:0',
            'discount'         => 'nullable|numeric|min:0',
            'vat'              => 'nullable|numeric|min:0',
            'remark'           => 'nullable|string',
            'products'         => 'required|array|min:1',
            'products.*.product_id'   => 'required|integer',
            'products.*.qty'          => 'required|numeric|min:0.01',
            'products.*.price'        => 'required|numeric|min:0',
            'products.*.discount'     => 'nullable|numeric|min:0',
            'products.*.warehouse_id' => 'nullable|integer',
        ]);

        $order = Order::create([
            'customer_id'      => $validated['customer_id'],
            'order_date'       => $validated['order_date'],
            'delivery_date'    => $validated['delivery_date'],
            'shipping_address' => $validated['shipping_address'],
            'order_total'      => $validated['order_total'],
            'discount'         => $validated['discount'] ?? 0,
            'vat'              => $validated['vat'] ?? 0,
            'remark'           => $validated['remark'] ?? '',
            'status_id'        => 1,
        ]);

        $now = now();

        foreach ($validated['products'] as $product) {
            OrderDetail::create([
    'order_id'   => $order->id,
    'product_id' => $product['product_id'],
    'qty'        => $product['qty'],
    'price'      => $product['price'],
    'vat'        => 0,
    'discount'   => $product['discount'] ?? 0,
    'uom_id'     => 1, // ← add this
]);

            Stock::create([
                'product_id'          => $product['product_id'],
                'qty'                 => -$product['qty'],
                'transaction_type_id' => 1,
                'remark'              => 'Order and Delivery',
                'created_at'          => $now,
                'warehouse_id'        => $product['warehouse_id'] ?? 1,
                'uom_id'              => 1,
            ]);
        }

        return response()->json(['status' => 'success'], 201);
    }

    /**
     * GET /api/orders/{id}
     * Find a single order with customer and products.
     */
    public function show(int $id): JsonResponse
    {
        $order    = Order::findOrFail($id);
        $customer = $order->customer;
        $products = OrderDetail::with('product')->where('order_id', $id)->get();

        return response()->json([
            'order'    => $order,
            'customer' => $customer,
            'products' => $products,
        ]);
    }

    /**
     * GET /api/orders/{id}/detail
     * Detailed view with joined product names.
     */
    public function detail(int $id): JsonResponse
    {
        $order = Order::select(
                'orders.id',
                'orders.order_date as date',
                'customers.name',
                'orders.order_total'
            )
            ->leftJoin('customers', 'customers.id', '=', 'orders.customer_id')
            ->where('orders.id', $id)
            ->get();

        $details = OrderDetail::select(
                'order_details.id',
                'products.name',
                'order_details.qty',
                'order_details.price',
                'order_details.vat'
            )
            ->leftJoin('products', 'products.id', '=', 'order_details.product_id')
            ->where('order_details.order_id', $id)
            ->get();

        return response()->json([
            'order'   => $order,
            'details' => $details,
        ]);
    }

    /**
     * DELETE /api/orders/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        Order::findOrFail($id)->delete();
        return response()->json(['success' => 'yes']);
    }
}