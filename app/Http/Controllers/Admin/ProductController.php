<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Product\StoreProductRequest;
use App\Http\Requests\Product\UpdateProductRequest;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(private readonly ProductService $productService)
    {
    }

    public function index(): Response
    {
        Gate::authorize('create', Product::class);

        $products = Product::query()
            ->with(['category', 'images'])
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Product $p) => $p->toFrontendArray())
            ->values()
            ->all();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Product::class);

        $products = Product::query()
            ->with(['category'])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Product $p) => [
                'slug' => $p->slug,
                'category' => $p->category?->name ?? '',
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/Products/Form', [
            'products' => $products,
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        Gate::authorize('create', Product::class);

        $product = $this->productService->create(
            $request->validated(),
            $request->file('image') ?? $request->input('image'),
            $request->parsedSpecs(),
            $request->parsedI18n(),
            $request->file('images', []) ?? [],
        );

        return redirect()
            ->route('admin.products.index')
            ->with('success', "Produk {$product->model_code} berhasil ditambahkan.");
    }

    public function edit(string $slug): Response
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            abort(404);
        }

        Gate::authorize('update', $product);

        $all = Product::query()
            ->with(['category'])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Product $p) => [
                'slug' => $p->slug,
                'category' => $p->category?->name ?? '',
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/Products/Form', [
            'product' => $product->toFrontendArray(),
            'products' => $all,
        ]);
    }

    public function update(UpdateProductRequest $request, string $slug): RedirectResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            abort(404);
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

        return redirect()
            ->route('admin.products.index')
            ->with('success', "Produk {$updated->model_code} berhasil diperbarui.");
    }

    public function destroy(string $slug): RedirectResponse
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: false);

        if (! $product) {
            abort(404);
        }

        Gate::authorize('delete', $product);

        $modelCode = $product->model_code;
        $this->productService->delete($product);

        return redirect()
            ->route('admin.products.index')
            ->with('success', "Produk {$modelCode} berhasil dihapus.");
    }
}
