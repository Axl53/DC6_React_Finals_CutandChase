<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $recentOrders = Order::query()
            ->with(['user', 'items'])
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'sales' => (float) Order::sum('total'),
                'orders' => Order::count(),
                'customers' => User::query()->where('role', 'customer')->count(),
                'low_stock' => Product::query()->where('stock', '<=', 8)->count(),
            ],
            'topCategories' => Category::query()
                ->withCount('products')
                ->orderByDesc('products_count')
                ->take(4)
                ->get()
                ->map(fn (Category $category) => [
                    'name' => $category->name,
                    'count' => $category->products_count,
                ]),
            'lowStockProducts' => Product::query()
                ->where('stock', '<=', 8)
                ->orderBy('stock')
                ->get()
                ->map(fn (Product $product) => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'stock' => $product->stock,
                ]),
            'recentOrders' => $recentOrders->map(fn (Order $order) => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer' => $order->user?->name,
                'items_count' => $order->items->count(),
                'total' => (float) $order->total,
                'status' => $order->status,
            ]),
        ]);
    }
}
