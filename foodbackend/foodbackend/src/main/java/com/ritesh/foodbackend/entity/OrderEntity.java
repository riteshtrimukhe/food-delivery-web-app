```java
package com.ritesh.foodbackend.entity;

import com.ritesh.foodbackend.io.OrderItem;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CollectionId;
import org.hibernate.annotations.GenericGenerator;

import java.util.List;

@Entity
@Table(name = "orders")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;

    private Long userId;
    private String userAddress;
    private String phoneNumber;
    private String email;

    @ElementCollection
    @CollectionTable(
        name = "order_items",
        joinColumns = @JoinColumn(name = "order_id")
    )
    @CollectionId(
        column = @Column(name = "id"),
        type = @org.hibernate.type.LongType.class,
        generator = "increment"
    )
    @GenericGenerator(
        name = "increment",
        strategy = "increment"
    )
    private List<OrderItem> orderedItem;

    private double amount;
    private String paymentStatus;
    private String razorpayOrderId;
    private String razorpaySignature;
    private String razorpayPaymentId;
    private String orderStatus;
}
```
