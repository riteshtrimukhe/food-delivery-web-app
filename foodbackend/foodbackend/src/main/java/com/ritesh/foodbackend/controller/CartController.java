package com.ritesh.foodbackend.controller;

import com.ritesh.foodbackend.entity.CartEntity;
import com.ritesh.foodbackend.io.CartRequest;
import com.ritesh.foodbackend.service.CartService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@AllArgsConstructor
public class CartController {
    private final CartService cartService;

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody CartRequest request) {
        try {
            cartService.addToCart(request.getFoodId(), request.getQuantity());
            return ResponseEntity.ok("Item added successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/remove/{foodId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long foodId) {
        try {
            cartService.removeFromCart(foodId);
            return ResponseEntity.ok("Item removed successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PatchMapping("/decrement/{foodId}")
    public ResponseEntity<?> decrementItem(@PathVariable Long foodId) {
        try {
            cartService.decrementItem(foodId);
            return ResponseEntity.ok("Item quantity decremented successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PatchMapping("/increment/{foodId}")
    public ResponseEntity<?> incrementItem(@PathVariable Long foodId) {
        try {
            cartService.incrementItem(foodId);
            return ResponseEntity.ok("Item quantity incremented successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getCart() {
        CartEntity cart = cartService.getCart();
        return ResponseEntity.ok(cart);
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart() {

            cartService.clearCart();
            return ResponseEntity.ok("Cart cleared successfully");

    }
}


