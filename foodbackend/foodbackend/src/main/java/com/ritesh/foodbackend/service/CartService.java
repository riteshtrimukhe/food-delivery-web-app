package com.ritesh.foodbackend.service;

import com.ritesh.foodbackend.entity.CartEntity;

public interface CartService {
    void addToCart(Long foodId, Integer qty);

    void removeFromCart(Long foodId);

    void decrementItem(Long foodId);

    void incrementItem(Long foodId);

    CartEntity getCart();

    void clearCart();
}
