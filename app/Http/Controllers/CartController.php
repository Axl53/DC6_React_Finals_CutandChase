<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Store/Cart/Index', $this->cartPayload($request->user()->id));
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $product = Product::query()->where('status', 'active')->findOrFail($validated['product_id']);
        abort_if($product->stock < $validated['quantity'], 422, 'Requested quantity is not available.');

        $cart = Cart::firstOrCreate(['user_id' => $request->user()->id]);
        $item = $cart->items()->firstOrNew(['product_id' => $product->id]);
        $item->quantity = min($product->stock, ($item->quantity ?? 0) + $validated['quantity']);
        $item->unit_price = $product->price;
        $item->save();

        return back()->with('success', "{$product->name} added to cart.");
    }

    public function summary(Request $request): JsonResponse
    {
        return response()->json($this->cartPayload($request->user()->id));
    }

    public function updateItem(Request $request, CartItem $cartItem): JsonResponse
    {
        $this->authorizeCartItem($request->user()->id, $cartItem);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        abort_if($cartItem->product->stock < $validated['quantity'], 422, 'Requested quantity is not available.');

        $cartItem->update([
            'quantity' => $validated['quantity'],
            'unit_price' => $cartItem->product->price,
        ]);

        return response()->json($this->cartPayload($request->user()->id));
    }

    public function destroyItem(Request $request, CartItem $cartItem): JsonResponse
    {
        $this->authorizeCartItem($request->user()->id, $cartItem);
        $cartItem->delete();

        return response()->json($this->cartPayload($request->user()->id));
    }

    protected function authorizeCartItem(int $userId, CartItem $cartItem): void
    {
        abort_unless($cartItem->cart->user_id === $userId, 403);
    }

    protected function cartPayload(int $userId): array
    {
        $cart = Cart::query()
            ->with(['items.product.category'])
            ->firstOrCreate(['user_id' => $userId]);

        $items = $cart->items->map(function (CartItem $item) {
            $lineTotal = (float) $item->unit_price * $item->quantity;

            return [
                'id' => $item->id,
                'quantity' => $item->quantity,
                'unit_price' => (float) $item->unit_price,
                'line_total' => $lineTotal,
                'product' => [
                    'id' => $item->product->id,
                    'name' => $item->product->name,
                    'slug' => $item->product->slug,
                    'stock' => $item->product->stock,
                    'category' => $item->product->category?->name,
                    'image_url' => $item->product->image ? Storage::url($item->product->image) : null,
                ],
            ];
        })->values();

        $subtotal = $items->sum('line_total');
        $shippingFee = $subtotal > 0 ? 120 : 0;
        $discount = $subtotal >= 5000 ? 200 : 0;

        return [
            'cart' => [
                'items' => $items,
                'summary' => [
                    'subtotal' => $subtotal,
                    'shipping_fee' => $shippingFee,
                    'discount' => $discount,
                    'total' => max(0, $subtotal + $shippingFee - $discount),
                ],
            ],
        ];
    }
}
