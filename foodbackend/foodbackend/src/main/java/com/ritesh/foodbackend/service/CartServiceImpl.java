package com.ritesh.foodbackend.service;

import com.ritesh.foodbackend.entity.CartEntity;
import com.ritesh.foodbackend.repo.CartRepo;
import com.ritesh.foodbackend.repo.FoodRepo;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
@AllArgsConstructor
public class CartServiceImpl implements CartService{
    private final CartRepo cartRepo;
    private final FoodRepo foodRepo;

    private final UserService userService;
    @Override
    public void addToCart(Long foodId, Integer qty) {
        // ✅ Check if food exists
        if (!foodRepo.existsById(foodId)) {
            throw new IllegalArgumentException("Food item with id " + foodId + " does not exist");
        }

        Long loggedInUserId = userService.findByUserId();
        Optional<CartEntity> cartOptional = cartRepo.findByUserId(loggedInUserId);

        CartEntity cart = cartOptional.orElseGet(() -> new CartEntity(loggedInUserId, new HashMap<>()));
        Map<Long, Integer> cartItems = cart.getItems();

        // ✅ Use the requested qty instead of always +1
        cartItems.put(foodId, cartItems.getOrDefault(foodId, 0) + qty);

        cart.setItems(cartItems);
        cartRepo.save(cart);
    }

    @Override
    public void removeFromCart(Long foodId) {
        Long loggedInUserId = userService.findByUserId();

        // ✅ Validate food exists
        if (!foodRepo.existsById(foodId)) {
            throw new IllegalArgumentException("Food item with id " + foodId + " does not exist");
        }

        CartEntity cart = cartRepo.findByUserId(loggedInUserId)
                .orElseThrow(() -> new IllegalArgumentException("Cart not found for user " + loggedInUserId));

        Map<Long, Integer> cartItems = cart.getItems();

        if (!cartItems.containsKey(foodId)) {
            throw new IllegalArgumentException("Food item " + foodId + " is not in the cart");
        }

        cartItems.remove(foodId);   // ✅ remove the item
        cart.setItems(cartItems);
        cartRepo.save(cart);
    }

    @Override
    public void decrementItem(Long foodId) {
        Long loggedInUserId = userService.findByUserId();

        // ✅ Validate food exists
        if (!foodRepo.existsById(foodId)) {
            throw new IllegalArgumentException("Food item with id " + foodId + " does not exist");
        }

        CartEntity cart = cartRepo.findByUserId(loggedInUserId)
                .orElseThrow(() -> new IllegalArgumentException("Cart not found for user " + loggedInUserId));

        Map<Long, Integer> cartItems = cart.getItems();

        if (!cartItems.containsKey(foodId)) {
            throw new IllegalArgumentException("Food item " + foodId + " is not in the cart");
        }

        int currentQty = cartItems.get(foodId);

        if (currentQty > 1) {
            cartItems.put(foodId, currentQty - 1);   // ✅ decrement by 1
        } else {
            cartItems.remove(foodId);                // ✅ remove if qty goes to 0
        }

        cart.setItems(cartItems);
        cartRepo.save(cart);
    }

    @Override
    public void incrementItem(Long foodId) {
        Long loggedInUserId = userService.findByUserId();

        // ✅ Validate food exists
        if (!foodRepo.existsById(foodId)) {
            throw new IllegalArgumentException("Food item with id " + foodId + " does not exist");
        }

        CartEntity cart = cartRepo.findByUserId(loggedInUserId)
                .orElseGet(() -> new CartEntity(loggedInUserId, new HashMap<>()));

        Map<Long, Integer> cartItems = cart.getItems();

        // ✅ If item exists, increment; otherwise add with qty = 1
        cartItems.put(foodId, cartItems.getOrDefault(foodId, 0) + 1);

        cart.setItems(cartItems);
        cartRepo.save(cart);
    }

    @Override
    public CartEntity getCart() {
        Long loggedInUserId = userService.findByUserId();

        return cartRepo.findByUserId(loggedInUserId)
                .orElseGet(() -> {
                    CartEntity emptyCart = new CartEntity();
                    emptyCart.setUserId(loggedInUserId);
                    emptyCart.setItems(new HashMap<>());// or new ArrayList<>()
                    return emptyCart;
                });
    }


    @Override
    public void clearCart() {
        Long loggedInUserId = userService.findByUserId();

        CartEntity cart = cartRepo.findByUserId(loggedInUserId)
                .orElseGet(() -> {
                    CartEntity emptyCart = new CartEntity();
                    emptyCart.setUserId(loggedInUserId);
                    emptyCart.setItems(new HashMap<>());// or new ArrayList<>()
                    return emptyCart;
                });

        cart.getItems().clear();   // ✅ remove all items
        cartRepo.save(cart);
    }

}
