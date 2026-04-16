<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $cart = Cart::query()
            ->with(['items.product'])
            ->firstOrCreate(['user_id' => $request->user()->id]);

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $payload = app(CartController::class)->summary($request)->getData(true);

        return Inertia::render('Store/Checkout/Index', [
            ...$payload,
            'customer' => [
                'name' => $request->user()->name,
                'phone' => $request->user()->phone,
                'email' => $request->user()->email,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'shipping_name' => ['required', 'string', 'max:255'],
            'shipping_phone' => ['required', 'string', 'max:30'],
            'shipping_address' => ['required', 'string', 'max:255'],
            'shipping_city' => ['required', 'string', 'max:120'],
            'notes' => ['nullable', 'string', 'max:500'],
            'payment_method' => ['required', 'in:cod,bank_transfer'],
        ]);

        $cart = Cart::query()
            ->with(['items.product'])
            ->firstOrCreate(['user_id' => $request->user()->id]);

        abort_if($cart->items->isEmpty(), 422, 'Your cart is empty.');

        $subtotal = $cart->items->sum(fn ($item) => $item->quantity * $item->product->price);
        $shippingFee = 120;
        $discount = $subtotal >= 5000 ? 200 : 0;
        $total = $subtotal + $shippingFee - $discount;

        $order = DB::transaction(function () use ($cart, $request, $validated, $subtotal, $shippingFee, $discount, $total) {
            $order = Order::create([
                'user_id' => $request->user()->id,
                'order_number' => 'CC-'.str_pad((string) random_int(1, 99999), 5, '0', STR_PAD_LEFT),
                'status' => 'pending',
                'payment_method' => $validated['payment_method'],
                'shipping_name' => $validated['shipping_name'],
                'shipping_phone' => $validated['shipping_phone'],
                'shipping_address' => $validated['shipping_address'],
                'shipping_city' => $validated['shipping_city'],
                'notes' => $validated['notes'] ?? null,
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'discount' => $discount,
                'total' => $total,
            ]);

            foreach ($cart->items as $item) {
                abort_if($item->product->stock < $item->quantity, 422, "{$item->product->name} is out of stock.");

                $order->items()->create([
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'unit_price' => $item->product->price,
                    'quantity' => $item->quantity,
                    'total_price' => $item->product->price * $item->quantity,
                ]);

                $item->product->decrement('stock', $item->quantity);
            }

            $cart->items()->delete();

            return $order;
        });

        return redirect()->route('orders.show', $order)->with('success', 'Order placed successfully.');
    }
}
