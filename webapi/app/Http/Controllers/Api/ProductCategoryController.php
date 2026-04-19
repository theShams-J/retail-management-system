<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProductCategory;
use Illuminate\Http\Request;

class ProductCategoryController extends Controller
{
    // GET /api/categories
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'categories' => ProductCategory::all()
        ]);
    }

    // POST /api/categories
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:45',
            'section_id' => 'required|integer',
        ]);

        $category = ProductCategory::create($validated);

        return response()->json([
            'status' => 'success',
            'category' => $category
        ], 201);
    }

    // GET /api/categories/{id}
    public function show($id)
    {
        $category = ProductCategory::find($id);
        return $category 
            ? response()->json(['status' => 'success', 'category' => $category])
            : response()->json(['message' => 'Not Found'], 404);
    }

    // PUT /api/categories/{id}
    public function update(Request $request, $id)
    {
        $category = ProductCategory::findOrFail($id);
        $category->update($request->all());

        return response()->json(['status' => 'success', 'category' => $category]);
    }

    // DELETE /api/categories/{id}
    public function destroy($id)
    {
        ProductCategory::destroy($id);
        return response()->json(['status' => 'success', 'message' => 'Deleted']);
    }
}