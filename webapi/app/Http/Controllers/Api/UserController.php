<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        $users = User::with('role')->orderBy('id', 'desc')->get();
        return response()->json(['users' => $users]);
    }

    public function paginate(Request $request): JsonResponse
    {
        $perPage = $request->integer('perpage', 10);
        $result  = User::with('role')->orderBy('id', 'desc')->paginate($perPage);

        return response()->json([
            'users'         => $result->items(),
            'total_records' => $result->total(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'      => 'required|string|unique:users,name|max:50',
            'email'     => 'required|email|unique:users,email|max:50',
            'password'  => 'required|min:6',
            'full_name' => 'nullable|string|max:50',
            'role_id'   => 'nullable|integer',
            'mobile'    => 'nullable|string|max:50',
            'photo'     => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $photoName = null;
        if ($request->hasFile('photo')) {
            $file      = $request->file('photo');
            $photoName = Str::slug($validated['name']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('img/users'), $photoName);
        }

        $user = User::create([
            'name'      => $validated['name'],
            'email'     => $validated['email'],
            'password'  => Hash::make($validated['password']),
            'full_name' => $validated['full_name'] ?? null,
            'role_id'   => $validated['role_id'] ?? 2,
            'mobile'    => $validated['mobile'] ?? null,
            'photo'     => $photoName,
            'ip'        => $request->ip(),
        ]);

        return response()->json(['success' => 'yes', 'user' => $user->load('role')], 201);
    }

    public function show($id): JsonResponse
    {
        $user = User::with('role')->findOrFail($id);
        return response()->json(['user' => $user]);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name'      => 'required|string|max:50|unique:users,name,' . $id,
            'email'     => 'required|email|max:50|unique:users,email,' . $id,
            'full_name' => 'nullable|string|max:50',
            'mobile'    => 'nullable|string|max:50',
            'role_id'   => 'nullable|integer',
            'photo'     => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $photoName = $user->photo;
        if ($request->hasFile('photo')) {
            if ($photoName && file_exists(public_path('img/users/' . $photoName))) {
                @unlink(public_path('img/users/' . $photoName));
            }
            $file      = $request->file('photo');
            $photoName = Str::slug($validated['name']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('img/users'), $photoName);
        }

        $user->update([
            'name'      => $validated['name'],
            'email'     => $validated['email'],
            'full_name' => $validated['full_name'],
            'mobile'    => $validated['mobile'],
            'role_id'   => $validated['role_id'] ?? $user->role_id,
            'photo'     => $photoName,
        ]);

        if ($request->filled('password')) {
            $user->update(['password' => Hash::make($request->password)]);
        }

        return response()->json(['success' => 'yes', 'user' => $user->load('role')]);
    }

    public function destroy($id): JsonResponse
    {
        $user = User::findOrFail($id);
        if ($user->photo && file_exists(public_path('img/users/' . $user->photo))) {
            @unlink(public_path('img/users/' . $user->photo));
        }
        $user->delete();
        return response()->json(['success' => 'yes']);
    }

    // Add this to UserController - a simple roles endpoint
public function roles(): JsonResponse
{
    return response()->json(['roles' => \App\Models\Role::orderBy('id')->get()]);
}
}