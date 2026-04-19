<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CompanyController extends Controller
{
    /**
     * GET /api/companies
     * List all companies.
     */
    public function index(): JsonResponse
    {
        $companies = Company::all();
        return response()->json(['companies' => $companies]);
    }

    /**
     * GET /api/companies?page=1&perpage=10
     * Paginated list of companies.
     */
    public function paginate(Request $request): JsonResponse
    {
        $perPage = $request->integer('perpage', 10);
        $result  = Company::paginate($perPage);

        return response()->json([
            'companies'     => $result->items(),
            'total_records' => $result->total(),
        ]);
    }

    /**
     * GET /api/companies/search?q=term
     */
    public function search(Request $request): JsonResponse
    {
        $term      = $request->string('q');
        $companies = Company::where('name', 'like', "%{$term}%")
            ->orWhere('mobile', 'like', "%{$term}%")
            ->orWhere('email', 'like', "%{$term}%")
            ->get();

        return response()->json(['companies' => $companies]);
    }

    /**
     * GET /api/companies/{id}
     */
    public function show(int $id): JsonResponse
    {
        $company = Company::findOrFail($id);
        return response()->json(['company' => $company]);
    }

    /**
     * POST /api/companies
     * Create a new company. Logo uploaded as multipart/form-data.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'mobile'         => 'nullable|string|max:50',
            'bin'            => 'nullable|string|max:50',
            'email'          => 'nullable|email|max:255',
            'website'        => 'nullable|string|max:255',
            'city'           => 'nullable|string|max:100',
            'area'           => 'nullable|string|max:100',
            'street_address' => 'nullable|string|max:255',
            'post_code'      => 'nullable|string|max:20',
            'inactive'       => 'nullable|boolean',
            'logo'           => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        $logoPath = null;
        if ($request->hasFile('logo')) {
            // Stores in storage/app/public/logos — run `php artisan storage:link` once
            $logoPath = $request->file('logo')->store('logos', 'public');
        }

        $company = Company::create([
            'name'           => $validated['name'],
            'mobile'         => $validated['mobile'] ?? null,
            'bin'            => $validated['bin'] ?? null,
            'email'          => $validated['email'] ?? null,
            'website'        => $validated['website'] ?? null,
            'city'           => $validated['city'] ?? null,
            'area'           => $validated['area'] ?? null,
            'street_address' => $validated['street_address'] ?? null,
            'post_code'      => $validated['post_code'] ?? null,
            'inactive'       => $validated['inactive'] ?? 0,
            'logo'           => $logoPath,
        ]);

        return response()->json(['success' => "saved at {$company->id}"], 201);
    }

    /**
     * PUT /api/companies/{id}
     * Update an existing company. Logo upload is optional.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $company = Company::findOrFail($id);

        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'mobile'         => 'nullable|string|max:50',
            'bin'            => 'nullable|string|max:50',
            'email'          => 'nullable|email|max:255',
            'website'        => 'nullable|string|max:255',
            'city'           => 'nullable|string|max:100',
            'area'           => 'nullable|string|max:100',
            'street_address' => 'nullable|string|max:255',
            'post_code'      => 'nullable|string|max:20',
            'inactive'       => 'nullable|boolean',
            'logo'           => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);

        // Only replace logo if a new file was uploaded
        if ($request->hasFile('logo')) {
            $validated['logo'] = $request->file('logo')->store('logos', 'public');
        } else {
            $validated['logo'] = $company->logo; // Keep existing logo
        }

        $company->update($validated);

        return response()->json(['success' => 'yes']);
    }

    /**
     * DELETE /api/companies/{id}
     */
    public function destroy(int $id): JsonResponse
    {
        Company::findOrFail($id)->delete();
        return response()->json(['success' => 'yes']);
    }
}
