<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $perPage = min(max((int) $request->integer('per_page', 12), 1), 100);

        $filters = $request->all();
        $filters['status'] = Product::STATUS_PUBLISHED;

        $products = Product::query()
            ->with(['category', 'images'])
            ->published()
            ->filter($filters)
            ->paginate($perPage)
            ->appends($request->query());

        $categories = Category::query()
            ->active()
            ->ordered()
            ->withCount([
                'products' => fn ($query) => $query->where('status', Product::STATUS_PUBLISHED),
            ])
            ->get();

        return Inertia::render('Products/Index', [
            'backend' => true,
            'products' => ProductResource::collection($products)->resolve($request),
            'categories' => CategoryResource::collection($categories)->resolve($request),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
            'filters' => $request->only(['category', 'q', 'sort']),
        ]);
    }

    public function show(Request $request, string $slug): Response
    {
        $product = Product::resolveBySlugOrAlias($slug, onlyPublished: true);

        abort_if(! $product, 404);

        return Inertia::render('Products/Show', [
            'backend' => true,
            'product' => (new ProductResource($product))->resolve($request),
        ]);
    }
}`