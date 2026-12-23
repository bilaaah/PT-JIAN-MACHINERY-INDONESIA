<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(Request $request): Response
    {
        $categories = Category::query()
            ->active()
            ->ordered()
            ->withCount([
                'products' => fn ($query) => $query->where('status', Product::STATUS_PUBLISHED),
            ])
            ->get();

        $featuredProducts = Product::query()
            ->with(['category', 'images'])
            ->published()
            ->featured()
            ->orderByDesc('updated_at')
            ->limit(8)
            ->get();

        return Inertia::render('Home', [
            'backend' => true,
            'categories' => CategoryResource::collection($categories)->resolve($request),
            'featuredProducts' => ProductResource::collection($featuredProducts)->resolve($request),
        ]);
    }
}