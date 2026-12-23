<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Product\StoreProductRequest;
use App\Http\Requests\Product\UpdateProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ProductController extends Controller
{
    public function __construct(private readonly ProductService $productService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'in:published,draft,archived'],
            'sort' => ['nullable', 'string', 'in:sort_order,newest,oldest,model_asc,model_desc,name_asc,name_desc'],
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $perPage = (int) ($validated['per_page'] ?? 15);

        $paginator = Product::query()
            ->with(['category', 'images'])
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
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak ditemukan.',
            ], 404);
        }

        Gate::authorize('view', $product);

        return response()->json([
            'success' => true,
            'data' => new ProductResource($product),
        ]);
    }

    public function store(StoreProductRequest $request): JsonResponse
    {
        Gate::authorize('create', Product::class);

        $product = $this->productService->create(
            $request->validated(),
            $request->file('image') ?? $request->input('image'),
            $request->parsedSpecs(),
            $request->parsedI18n(),
            $request->file('images', []) ?? [],
        );

        return response()->json([
            'success' => true,
            'message' => "Produk {$product->model_code} berhasil ditambahkan.",
            'data' => new ProductResource($product),
        ], 201);
    }

    public function update(UpdateProductRequest $request, string $slug): JsonResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak ditemukan.',
            ], 404);
        }

        Gate::authorize('update', $product);

        $updated = $this->productService->update(
            $product,
            $request->validated(),
            $request->file('image') ?? $request->input('image'),
            $request->has('specs') ? $request->parsedSpecs() : null,
            $request->has('i18n') ? $request->parsedI18n() : null,
            $request->file('images', []) ?? [],
            array_map('intval', (array) $request->input('delete_image_ids', [])),
            $request->filled('primary_image_id') ? (int) $request->input('primary_image_id') : null,
        );

        return response()->json([
            'success' => true,
            'message' => "Produk {$updated->model_code} berhasil diperbarui.",
            'data' => new ProductResource($updated),
        ]);
    }

    public function destroy(string $slug): JsonResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak ditemukan.',
            ], 404);
        }

        Gate::authorize('delete', $product);

        $modelCode = $product->model_code;
        $this->productService->delete($product);

        return response()->json([
            'success' => true,
            'message' => "Produk {$modelCode} berhasil dihapus.",
        ]);
    }
}
