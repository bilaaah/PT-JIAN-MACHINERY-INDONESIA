<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:100'],
            'brand' => ['nullable', 'string', 'max:100'],
            'business_scale' => ['nullable', 'string', 'max:60'],
            'featured' => ['nullable', 'string', 'max:10'],
            'sort' => ['nullable', 'string', 'in:sort_order,newest,oldest,model_asc,model_desc,name_asc,name_desc'],
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:50'],
        ]);

        $perPage = (int) ($validated['per_page'] ?? 12);

        $paginator = Product::query()
            ->with(['category', 'images'])
            ->published()
            ->filter($validated)
            ->paginate($perPage)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => ProductResource::collection($paginator->items()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
                'from' => $paginator->firstItem(),
                'to' => $paginator->lastItem(),
            ],
            'links' => [
                'first' => $paginator->url(1),
                'last' => $paginator->url($paginator->lastPage()),
                'prev' => $paginator->previousPageUrl(),
                'next' => $paginator->nextPageUrl(),
            ],
            'filters' => [
                'q' => (string) ($validated['q'] ?? $validated['search'] ?? ''),
                'category' => (string) ($validated['category'] ?? ''),
                'brand' => (string) ($validated['brand'] ?? ''),
                'business_scale' => (string) ($validated['business_scale'] ?? ''),
                'featured' => $validated['featured'] ?? null,
                'sort' => (string) ($validated['sort'] ?? 'sort_order'),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: true);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => new ProductResource($product),
        ]);
    }
}
