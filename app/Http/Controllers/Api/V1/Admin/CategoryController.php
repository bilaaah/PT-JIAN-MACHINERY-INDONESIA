<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Category\CategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Gate;

class CategoryController extends Controller
{
    public function index(): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $categories = Category::query()
            ->withCount('products')
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => CategoryResource::collection($categories),
        ]);
    }

    public function store(CategoryRequest $request): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $validated = $request->validated();
        $category = Category::query()->create([
            'name' => $validated['name'],
            'slug' => $validated['slug'],
            'code' => $validated['code'] ?? null,
            'description' => $validated['description'] ?? null,
            'sort_order' => (int) ($validated['sort_order'] ?? ((Category::query()->max('sort_order') ?? 0) + 1)),
            'is_active' => array_key_exists('is_active', $validated) ? (bool) $validated['is_active'] : true,
        ]);

        return response()->json([
            'success' => true,
            'message' => "Kategori {$category->name} berhasil ditambahkan.",
            'data' => new CategoryResource($category),
        ], 201);
    }

    public function update(CategoryRequest $request, string $category): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $model = Category::query()->where('slug', $category)->first();
        if (! $model) {
            return response()->json([
                'success' => false,
                'message' => 'Kategori tidak ditemukan.',
            ], 404);
        }

        $model->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => "Kategori {$model->name} berhasil diperbarui.",
            'data' => new CategoryResource($model->fresh()),
        ]);
    }

    public function destroy(string $category): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $model = Category::query()->where('slug', $category)->withCount('products')->first();
        if (! $model) {
            return response()->json([
                'success' => false,
                'message' => 'Kategori tidak ditemukan.',
            ], 404);
        }

        if ($model->products_count > 0) {
            return response()->json([
                'success' => false,
                'message' => 'Kategori tidak dapat dihapus karena masih digunakan oleh produk.',
            ], 409);
        }

        $name = $model->name;
        $model->delete();

        return response()->json([
            'success' => true,
            'message' => "Kategori {$name} berhasil dihapus.",
        ]);
    }
}
