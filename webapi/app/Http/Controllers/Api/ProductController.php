<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str; 

class ProductController extends Controller
{
    /**
     * GET /api/products (with pagination, search, and relationships)
     */
    public function index(Request $request): JsonResponse
    {
        // Eager load everything needed for the UI
        $query = Product::with(['category', 'type', 'uom', 'manufacturer'])->orderByDesc('id');

        if ($request->filled('q')) {
            $query->where('name', 'like', "%{$request->q}%");
        }

        if ($request->filled('page')) {
            $perPage = $request->integer('perpage', 10);
            $result  = $query->paginate($perPage);
            
            return response()->json([
                'status'        => 'success',
                'products'      => $result->items(),
                'total_records' => $result->total(),
            ]);
        }

        return response()->json([
            'status'   => 'success',
            'products' => $query->get()
        ]);
    }

    /**
     * POST /api/products
     * Matches the core_products table schema
     */


public function store(Request $request): JsonResponse
{
    $validated = $request->validate([
        'name'                => 'required|string|max:50',
        'offer_price'         => 'nullable|numeric',
        'regular_price'       => 'required|numeric',
        'manufacturer_id'     => 'required|integer',
        'product_category_id' => 'required|integer',
        'product_type_id'     => 'required|integer',
        'uom_id'              => 'required|integer',
        'barcode'             => 'required|string|max:45',
        'product_section_id'  => 'required|integer',
        'product_unit_id'     => 'required|integer',
        'description'         => 'nullable|string',
        'weight'              => 'nullable|numeric',
        'photo'               => 'nullable|image|max:2048',
        'is_featured'         => 'nullable|integer',
        'is_brand'            => 'nullable|integer',
    ]);

    $photoPath = null;
    if ($request->hasFile('photo')) {
        $file = $request->file('photo');
        $extension = $file->getClientOriginalExtension();
        
        // Create clean filename: e.g., orange-juice-1712800000.jpg
        $safeName = Str::slug($validated['name']) . '-' . time() . '.' . $extension;
        
        // 3. MOVE DIRECTLY TO PUBLIC FOLDER
        // This makes the file available at: http://localhost/.../public/img/products/filename.jpg
        $file->move(public_path('img/products'), $safeName);
        
        // Store the relative path in the database
        $photoPath = 'img/products/' . $safeName;
    }

    $product = Product::create([
        'name'                => $validated['name'],
        'offer_price'         => $validated['offer_price'] ?? $validated['regular_price'],
        'regular_price'       => $validated['regular_price'],
        'manufacturer_id'     => $validated['manufacturer_id'],
        'product_category_id' => $validated['product_category_id'],
        'product_type_id'     => $validated['product_type_id'],
        'uom_id'              => $validated['uom_id'],
        'barcode'             => $validated['barcode'],
        'product_section_id'  => $validated['product_section_id'],
        'product_unit_id'     => $validated['product_unit_id'],
        'description'         => $validated['description'] ?? null,
        'weight'              => $validated['weight'] ?? null,
        'photo'               => $photoPath, // Now stores "img/products/name.jpg"
        'is_featured'         => $validated['is_featured'] ?? 0,
        'is_brand'            => $validated['is_brand'] ?? 0,
        'offer_discount'      => $request->input('offer_discount', 0),
        'star'                => $request->input('star', 5),
    ]);

    return response()->json(['status' => 'success', 'id' => $product->id], 201);
}

    public function show(int $id): JsonResponse
    {
        $product = Product::with(['category', 'type', 'uom', 'manufacturer'])->findOrFail($id);
        return response()->json(['status' => 'success', 'product' => $product]);
    }

    public function destroy(int $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        
        // Delete photo from storage if it exists
        if ($product->photo) {
            Storage::disk('public')->delete($product->photo);
        }

        $product->delete();
        return response()->json(['status' => 'success', 'message' => 'Deleted']);
    }
}