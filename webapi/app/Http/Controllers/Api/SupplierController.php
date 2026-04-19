<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class SupplierController extends Controller
{
    /**
     * GET /api/suppliers
     * List all suppliers ordered by newest first.
     */
    public function index(): JsonResponse
    {
        $suppliers = Supplier::orderBy('id', 'desc')->get();
        return response()->json(['suppliers' => $suppliers]);
    }

    /**
     * GET /api/suppliers/paginate?page=1&perpage=5
     */
    public function paginate(Request $request): JsonResponse
    {
        $perPage = $request->integer('perpage', 5);
        
        // Latest suppliers first
        $result = Supplier::orderBy('id', 'desc')->paginate($perPage);

        return response()->json([
            'suppliers'     => $result->items(),
            'total_records' => $result->total(),
        ]);
    }

    /**
     * GET /api/suppliers/search?q=term
     */
    public function search(Request $request): JsonResponse
    {
        $term = $request->string('q');

        $suppliers = Supplier::where('name', 'like', "%{$term}%")
            ->orWhere('mobile', 'like', "%{$term}%")
            ->orWhere('email',  'like', "%{$term}%")
            ->orderBy('id', 'desc')
            ->get();

        return response()->json(['suppliers' => $suppliers]);
    }

    /**
     * GET /api/suppliers/{id}
     */
    public function show(int $id): JsonResponse
    {
        $supplier = Supplier::findOrFail($id);
        return response()->json(['supplier' => $supplier]);
    }

    /**
     * POST /api/suppliers
     * Handles creation with custom image naming based on Supplier Name.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'mobile'  => 'nullable|string|max:50',
            'email'   => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'photo'   => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $photoName = null;
        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            
            // Generate name: "supplier-name-timestamp.jpg"
            // substr ensures we don't exceed the 45 character DB limit
            $slug = Str::slug($validated['name']);
            $photoName = substr($slug, 0, 25) . '-' . time() . '.' . $file->getClientOriginalExtension();
            
            // Move to public/img/suppliers/
            $file->move(public_path('img/suppliers'), $photoName);
        }

        $supplier = Supplier::create([
            'name'    => $validated['name'],
            'mobile'  => $validated['mobile']  ?? null,
            'email'   => $validated['email']   ?? null,
            'address' => $validated['address'] ?? null,
            'photo'   => $photoName,
        ]);

        return response()->json(['success' => 'yes', 'id' => $supplier->id], 201);
    }

    /**
     * PUT /api/suppliers/{id} (Triggered via POST + _method: PUT from React)
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $supplier = Supplier::findOrFail($id);

        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'mobile'  => 'nullable|string|max:50',
            'email'   => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'photo'   => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $photoName = $supplier->photo; 

        if ($request->hasFile('photo')) {
            // Remove old photo if it exists to save space
            if ($photoName && file_exists(public_path('img/suppliers/' . $photoName))) {
                @unlink(public_path('img/suppliers/' . $photoName));
            }

            $file = $request->file('photo');
            $slug = Str::slug($validated['name']);
            $photoName = substr($slug, 0, 25) . '-' . time() . '.' . $file->getClientOriginalExtension();
            
            $file->move(public_path('img/suppliers'), $photoName);
        }

        $supplier->update([
            'name'    => $validated['name'],
            'mobile'  => $validated['mobile']  ?? $supplier->mobile,
            'email'   => $validated['email']   ?? $supplier->email,
            'address' => $validated['address'] ?? $supplier->address,
            'photo'   => $photoName,
        ]);

        return response()->json(['success' => 'yes']);
    }

    /**
     * DELETE /api/suppliers/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        $supplier = Supplier::findOrFail($id);

        // Delete photo from folder
        if ($supplier->photo && file_exists(public_path('img/suppliers/' . $supplier->photo))) {
            @unlink(public_path('img/suppliers/' . $supplier->photo));
        }

        $supplier->delete();
        return response()->json(['success' => 'yes']);
    }
}