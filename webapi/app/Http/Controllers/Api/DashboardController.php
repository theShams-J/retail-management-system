<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Supplier;
use App\Models\Product;
use App\Models\Order;
use App\Models\Purchase;
use App\Models\Stock;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * GET /api/dashboard
     * Returns summary statistics and recent customer activity.
     */
    public function index(): JsonResponse
    {
        // Basic counts
        $customerCount = Customer::count();
        $supplierCount = Supplier::count();
        $productCount  = Product::count();
        $orderCount    = Order::count();
        $purchaseCount = Purchase::count();

        // Products whose total qty in stocks is below 10
        $lowStockCount = Stock::select('product_id')
            ->groupBy('product_id')
            ->havingRaw('SUM(qty) < 10')
            ->get()
            ->count();

        // Last 5 customers
        $recentCustomers = Customer::select('id', 'name', 'created_at')
            ->orderByDesc('id')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'stats'   => [
                'customers' => $customerCount,
                'suppliers' => $supplierCount,
                'products'  => $productCount,
                'orders'    => $orderCount,
                'purchases' => $purchaseCount,
                'lowStock'  => $lowStockCount,
            ],
            'recent' => $recentCustomers,
        ]);
    }
}
