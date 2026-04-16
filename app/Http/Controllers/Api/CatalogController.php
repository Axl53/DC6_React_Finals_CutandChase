<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Controllers\StorefrontController;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function products(Request $request, StorefrontController $storefrontController): JsonResponse
    {
        return $storefrontController->productsApi($request);
    }

    public function categories(): JsonResponse
    {
        return response()->json([
            'data' => Category::query()
                ->withCount('products')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Category $category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'products_count' => $category->products_count,
                ]),
        ]);
    }
}
