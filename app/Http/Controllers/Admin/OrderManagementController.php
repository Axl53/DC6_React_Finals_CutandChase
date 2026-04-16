<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderManagementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Orders/Index', [
            'orders' => Order::query()
                ->with(['user', 'items'])
                ->latest()
                ->paginate(10)
                ->through(fn (Order $order) => [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'customer' => $order->user?->name,
                    'total' => (float) $order->total,
                    'status' => $order->status,
                    'payment_method' => $order->payment_method,
                    'items_count' => $order->items->count(),
                    'created_at' => $order->created_at->format('M d, Y'),
                ]),
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['user', 'items']);

        return Inertia::render('Admin/Orders/Show', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'payment_method' => $order->payment_method,
                'customer' => [
                    'name' => $order->user?->name,
                    'email' => $order->user?->email,
                    'phone' => $order->shipping_phone,
                ],
                'shipping' => [
                    'name' => $order->shipping_name,
                    'phone' => $order->shipping_phone,
                    'address' => $order->shipping_address,
                    'city' => $order->shipping_city,
                    'notes' => $order->notes,
                ],
                'summary' => [
                    'subtotal' => (float) $order->subtotal,
                    'shipping_fee' => (float) $order->shipping_fee,
                    'discount' => (float) $order->discount,
                    'total' => (float) $order->total,
                ],
                'items' => $order->items->map(fn ($item) => [
                    'id' => $item->id,
                    'product_name' => $item->product_name,
                    'quantity' => $item->quantity,
                    'unit_price' => (float) $item->unit_price,
                    'total_price' => (float) $item->total_price,
                ]),
            ],
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,paid,shipped,completed'],
        ]);

        $order->update($validated);

        return back()->with('success', 'Order status updated.');
    }
}
