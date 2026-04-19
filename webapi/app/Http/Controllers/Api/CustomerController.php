<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class CustomerController extends Controller
{
    /**
     * GET /api/customers
     * List all customers.
     */
    public function index(): JsonResponse
    {
        $customers = Customer::all();
        return response()->json(['customers' => $customers]);
    }

    /**
     * GET /api/customers/paginate?page=1&perpage=10
     */
    /**
 * GET /api/customers/paginate?page=1&perpage=10
 */
public function paginate(Request $request): JsonResponse
{
    $perPage = $request->integer('perpage', 10);
    
    // Use latest() to sort by created_at DESC 
    // OR use orderBy('id', 'desc')
    $result = Customer::orderBy('id', 'desc')->paginate($perPage);

    return response()->json([
        'customers'     => $result->items(),
        'total_records' => $result->total(),
    ]);
}

    /**
     * GET /api/customers/search?q=term
     */
    public function search(Request $request): JsonResponse
    {
        $term = $request->string('q');

        $customers = Customer::where('name', 'like', "%{$term}%")
            ->orWhere('mobile', 'like', "%{$term}%")
            ->orWhere('email',  'like', "%{$term}%")
            ->get();

        return response()->json(['customers' => $customers]);
    }

    /**
     * GET /api/customers/{id}
     */
    public function show(int $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);
        return response()->json(['customer' => $customer]);
    }

    /**
     * POST /api/customers
     * Accepts multipart/form-data so a photo can be uploaded alongside JSON fields.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'mobile'  => 'nullable|string|max:50',
            'email'   => 'nullable|email|max:255',
            'address' => 'nullable|string|max:500',
            'photo'   => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $photoName = null;

        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            
            // 1. Create name from Customer Name (e.g., "John Doe" -> "john-doe")
            $slug = Str::slug($request->name);
            
            // 2. Build filename: "john-doe-1712852142.png" 
            // We limit the slug to 25 chars to stay safe under your 45-char DB limit
            $photoName = substr($slug, 0, 25) . '-' . time() . '.' . $file->getClientOriginalExtension();
            
            // 3. Move to public/img/customers/
            $file->move(public_path('img/customers'), $photoName);
        }

        $customer = Customer::create([
            'name'    => $validated['name'],
            'mobile'  => $validated['mobile']  ?? null,
            'email'   => $validated['email']   ?? null,
            'address' => $validated['address'] ?? null,
            'photo'   => $photoName, // Saves ONLY the filename to DB
        ]);

        return response()->json(['success' => "saved at {$customer->id}"], 201);
    }

    /**
     * PUT /api/customers/{id}
     * Photo upload is optional — keeps existing photo when not provided.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);

        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'mobile'  => 'nullable|string|max:50',
            'email'   => 'nullable|email|max:255',
            'address' => 'nullable|string|max:500',
            'photo'   => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $photoName = $customer->photo; // Default to old photo

        if ($request->hasFile('photo')) {
            // Delete old file if it exists (Optional)
            if ($photoName && file_exists(public_path('img/customers/' . $photoName))) {
                @unlink(public_path('img/customers/' . $photoName));
            }

            $file = $request->file('photo');
            $slug = Str::slug($request->name);
            $photoName = substr($slug, 0, 25) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('img/customers'), $photoName);
        }

        $customer->update([
            'name'       => $validated['name'],
            'mobile'     => $validated['mobile']  ?? $customer->mobile,
            'email'      => $validated['email']   ?? $customer->email,
            'address'    => $validated['address'] ?? $customer->address,
            'photo'      => $photoName,
            'updated_at' => now(),
        ]);

        return response()->json(['success' => 'yes']);
    }

    /**
     * DELETE /api/customers/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        Customer::findOrFail($id)->delete();
        return response()->json(['success' => 'yes']);
    }
}
