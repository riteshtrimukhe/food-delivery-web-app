package com.ritesh.foodbackend.io;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@Embeddable
@AllArgsConstructor
@NoArgsConstructor
public class OrderItem {
    private Long foodId;
    private int quantity;
    private double price;
    private String category;
    private String imgUrl;
    private String description;
    private String name;
}
