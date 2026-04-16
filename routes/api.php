<?php

use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\CartController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [CatalogController::class, 'products'])->name('api.products.index');
Route::get('/categories', [CatalogController::class, 'categories'])->name('api.categories.index');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/cart', [CartController::class, 'summary'])->name('api.cart.summary');
    Route::patch('/cart-items/{cartItem}', [CartController::class, 'updateItem'])->name('api.cart-items.update');
    Route::delete('/cart-items/{cartItem}', [CartController::class, 'destroyItem'])->name('api.cart-items.destroy');
});
