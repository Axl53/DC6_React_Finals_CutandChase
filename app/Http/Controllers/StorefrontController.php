<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function home(): Response
    {
        $featuredProducts = Product::query()
            ->with('category')
            ->where('status', 'active')
            ->where('featured', true)
            ->latest()
            ->take(4)
            ->get()
            ->map(fn (Product $product) => $this->transformProduct($product));

        $categories = Category::query()
            ->withCount(['products' => fn ($query) => $query->where('status', 'active')])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Category $category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'description' => $category->description,
                'count' => $category->products_count,
            ]);

        return Inertia::render('Store/Home', [
            'featuredProducts' => $featuredProducts,
            'categories' => $categories,
        ]);
    }

    public function products(Request $request): Response
    {
        return Inertia::render('Store/Products/Index', [
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
                'sort' => $request->string('sort', 'popular')->toString(),
            ],
            'catalog' => $this->catalogResponse($request),
            'categories' => Category::query()
                ->orderBy('sort_order')
                ->get(['id', 'name', 'slug'])
                ->map(fn (Category $category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                ]),
        ]);
    }

    public function productsApi(Request $request): JsonResponse
    {
        return response()->json($this->catalogResponse($request));
    }

    public function show(Product $product): Response
    {
        abort_if($product->status !== 'active', 404);

        $product->load('category');

        $relatedProducts = Product::query()
            ->with('category')
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('status', 'active')
            ->take(3)
            ->get()
            ->map(fn (Product $related) => $this->transformProduct($related));

        return Inertia::render('Store/Products/Show', [
            'product' => $this->transformProduct($product, true),
            'relatedProducts' => $relatedProducts,
        ]);
    }

    protected function catalogResponse(Request $request): array
    {
        $query = Product::query()
            ->with('category')
            ->where('status', 'active');

        if ($request->filled('search')) {
            $search = $request->string('search')->toString();
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('short_description', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->whereHas('category', function ($builder) use ($request) {
                $builder->where('slug', $request->string('category')->toString());
            });
        }

        match ($request->string('sort', 'popular')->toString()) {
            'price_low' => $query->orderBy('price'),
            'price_high' => $query->orderByDesc('price'),
            default => $query->orderByDesc('featured')->latest(),
        };

        $products = $query->paginate(6)->withQueryString();

        return [
            'data' => $products->getCollection()->map(fn (Product $product) => $this->transformProduct($product)),
            'links' => $products->linkCollection(),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ];
    }

    protected function transformProduct(Product $product, bool $full = false): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'description' => $product->description,
            'short_description' => $product->short_description,
            'price' => (float) $product->price,
            'stock' => $product->stock,
            'status' => $product->status,
            'featured' => $product->featured,
            'image_url' => $product->image ? Storage::url($product->image) : null,
            'category' => [
                'id' => $product->category?->id,
                'name' => $product->category?->name,
                'slug' => $product->category?->slug,
            ],
            'specs' => $full ? [
                ['label' => 'Weight', 'value' => str_contains(strtolower($product->name), 'disc') ? '175g' : 'Game Ready'],
                ['label' => 'Level', 'value' => $product->category?->name === 'Cleats' ? 'Explosive Grip' : 'Club to Pro'],
                ['label' => 'Stock', 'value' => "{$product->stock} left"],
            ] : [],
        ];
    }
}
