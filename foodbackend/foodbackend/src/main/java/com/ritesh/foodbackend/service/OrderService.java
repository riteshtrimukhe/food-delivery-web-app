package com.ritesh.foodbackend.service;

import com.razorpay.RazorpayException;
import com.ritesh.foodbackend.io.OrderRequest;
import com.ritesh.foodbackend.io.OrderResponse;

import java.util.List;
import java.util.Map;

public interface OrderService {
    OrderResponse createOrderWithPayment(OrderRequest request) throws RazorpayException;

    void verifyPayment(Map<String,String> paymentData, String status);

    List<OrderResponse> getUserOrders();

    void removeOrder(Long orderId);

    List<OrderResponse> getOrdersOfAllUsers();

    void updateOrderStatus(Long orderId, String status);
}
