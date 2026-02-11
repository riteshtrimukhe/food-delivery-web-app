package com.ritesh.foodbackend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "carts")
@Entity
public class CartEntity {
    @Id
    private Long userId;

    // Persist the map in a separate table
    @ElementCollection
    @CollectionTable(
            name = "cart_items",                // table name for items
            joinColumns = @JoinColumn(name = "user_id") // foreign key to CartEntity
    )
    @MapKeyColumn(name = "food_id")         // column for the map key
    @Column(name = "quantity")              // column for the map value
    private Map<Long, Integer> items = new HashMap<>();
}
