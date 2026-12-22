<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:100'],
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

        $categories = Category::query()
            ->active()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->pluck('name')
            ->values()
            ->all();

        return Inertia::render('Products/Index', [
            'products' => collect($paginator->items())->map(fn (Product $p) => $p->toFrontendArray())->values()->all(),
            'categories' => $categories,
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ],
            'filters' => [
                'q' => (string) ($validated['q'] ?? ''),
                'category' => (string) ($validated['category'] ?? 'Semua'),
            ],
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: true);

        if (! $product) {
            abort(404);
        }

        return Inertia::render('Products/Show', [
            'product' => $product->toFrontendArray(),
        ]);
    }
}
