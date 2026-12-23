<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featured = Product::query()
            ->with(['category', 'images'])
            ->published()
            ->featured()
            ->orderBy('sort_order')
            ->orderByDesc('updated_at')
            ->limit(4)
            ->get();

        $featuredProps = null;
        if ($featured->isNotEmpty()) {
            $featuredProps = [
                'title' => 'Produk Unggulan',
                'accent' => 'Kami',
                'items' => $featured->map(fn (Product $p) => [
                    'id' => $p->slug,
                    'name' => $p->model_code.' '.$p->name,
                    'description' => $p->short_description ?: ($p->description ?: "{$p->name} kategori {$p->category?->name}."),
                    'image' => $p->images->firstWhere('is_primary', true)?->url
                        ?: ($p->primary_image_path ?: '/images/produk/001.jpg'),
                    'ctaLabel' => 'Lihat Detail',
                ])->values()->all(),
            ];
        }

        // Halaman company profile lain tetap statis dari fallback mockPages.js.
        return Inertia::render('Home', array_filter([
            'featuredProducts' => $featuredProps,
        ], fn ($val) => $val !== null));
    }
}
