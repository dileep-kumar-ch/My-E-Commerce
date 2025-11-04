package com.salesSavvy.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.Order;
import com.razorpay.RazorpayException;
import com.salesSavvy.Dto.CartDto;
import com.salesSavvy.Dto.PaymentRequest;
import com.salesSavvy.Dto.PaymentVerifyRequest;
import com.salesSavvy.entity.OrderItem;
import com.salesSavvy.entity.Orders;
import com.salesSavvy.entity.Users;
import com.salesSavvy.repository.OrderRepository;
import com.salesSavvy.service.CartService;
import com.salesSavvy.service.PaymentService;
import com.salesSavvy.service.UsersService;

@RestController
@CrossOrigin("*")
public class PaymentController {
	
    @Autowired PaymentService  payService;
    @Autowired UsersService    usersService;
    @Autowired CartService     cartService;
    @Autowired OrderRepository orderRepo;

    /* ---------- 1. create Razorpay order ---------- */
    @PostMapping("/payment/create")
    public ResponseEntity<?> create(@RequestBody PaymentRequest req) throws RazorpayException {

        // 1️⃣ Fetch user
        Users user = usersService.getUserByEmail(req.getUserEmail());
        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        // 2️⃣ Create Razorpay order
        Order rzpOrder = payService.createRzpOrder(req.getAmount());

        // 3️⃣ Clone the user's cart into a CartDto
        CartDto cartDto = cartService.cloneCart(req.getUserEmail());

        // 4️⃣ Create new Orders entity
        Orders order = new Orders();
        order.setId(rzpOrder.get("id"));              // Razorpay order ID
        order.setAmount(req.getAmount());
        order.setCurrency("INR");
        order.setStatus("CREATED");
        order.setUser(user);

        // Convert ProductDTO to OrderItem
        List<OrderItem> orderItems = cartDto.getProducts().stream()
                .map(p -> new OrderItem(
                        p.getId(),
                        p.getName(),
                        p.getPrice(),
                        p.getImageUrl(),
                        p.getDescrip()
                ))
                .collect(Collectors.toList());

        order.setItems(orderItems);                   // now correct
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());

        // 5️⃣ Save the order
        orderRepo.save(order);

        // 6️⃣ Optional: clear cart after creating order
        cartService.clearCart(req.getUserEmail());

        // 7️⃣ Return response to frontend
        return ResponseEntity.ok(Map.of(
            "key", payService.getKeyId(),
            "orderId", rzpOrder.get("id"),
            "amount", req.getAmount()
        ));
    }


    /* ---------- 2. verify after payment ---------- */
    @PostMapping("/payment/verify")
    public ResponseEntity<?> verify(@RequestBody PaymentVerifyRequest req) throws RazorpayException {

        // 1️⃣ Verify Razorpay signature
        boolean validSignature = payService.verifySignature(req.getOrderId(), req.getPaymentId(), req.getSignature());
        if (!validSignature) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Signature mismatch");
        }

        // 2️⃣ Fetch order
        Orders order = orderRepo.findById(req.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + req.getOrderId()));

        // 3️⃣ Update order status and payment info
        order.setStatus("PAID");
        order.setPaymentId(req.getPaymentId());
        order.setUpdatedAt(LocalDateTime.now());
        orderRepo.save(order);

        // 4️⃣ Clear the user's cart after successful payment
        cartService.clearCart(req.getUserEmail());

        // 5️⃣ Return order ID for frontend (React) redirect
        return ResponseEntity.ok(Map.of("orderId", order.getId()));
    }


    /* ---------- 3a. raw entity (optional) ---------- */
    @GetMapping("/order/{orderId}")
    public Orders getOrder(@PathVariable String orderId) {
        return orderRepo.findById(orderId).orElse(null);
    }
//
//    /* ---------- 3b. lean summary for React ---------- */
//    @GetMapping("/order/summary/{orderId}")
//    public Map<String, Object> getOrderSummary(@PathVariable String orderId) {
//
//        Orders order = orderRepo.findById(orderId).orElse(null);
//        if (order == null) return Map.of("error", "not-found");
//
//        // convert paise to rupees
//        int totalRupees = order.getAmount() / 100;
//
//     // map items from ProductDTO
//        List<Map<String, Object>> items = order.getItems().stream()
//                .map(p -> {
//                    Map<String, Object> m = new HashMap<>();
//                    m.put("name", p.getName());
//                    m.put("price", p.getPrice());
//                    m.put("description", p.getDescrip());
//                    m.put("imageUrl", p.getImageUrl());
//                    m.put("qty", 1);  // default quantity
//                    return m;
//                })
//                .collect(Collectors.toList());
//
//        return Map.of(
//                "orderId", order.getId(),
//                "status", order.getStatus(),
//                "total", totalRupees,
//                "items", items
//        );
//    
//
//    }
    
    /* ---------- Get only PAID order summary for frontend ---------- */
    @GetMapping("/order/summary/{orderId}")
    public ResponseEntity<?> getOrderSummary(@PathVariable String orderId) {

        Orders order = orderRepo.findById(orderId).orElse(null);
        if (order == null || !"PAID".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Order not found or not paid"));
        }

        List<Map<String, Object>> items = order.getItems().stream()
        	    .map(item -> {
        	        Map<String, Object> m = new HashMap<>();
        	        m.put("id", item.getProductId());
        	        m.put("name", item.getName());
        	        m.put("price", item.getPrice());
        	        m.put("description", item.getDescrip());
        	        m.put("imageUrl", item.getImageUrl());
        	        m.put("quantity", 1);
        	        return m;
        	    })
        	    .collect(Collectors.toList());

        Map<String, Object> response = Map.of(
                "orderId", order.getId(),
                "status", order.getStatus(),
                "totalAmount", order.getAmount() / 100, // convert paise to rupees
                "currency", order.getCurrency(),
                "items", items,
                "createdAt", order.getCreatedAt()
        );

        return ResponseEntity.ok(response);
    }

    
    /* ---------- Get all orders (PAID + CREATED) with product details ---------- */
    @GetMapping("/order/summary/all")
    public ResponseEntity<?> getAllOrders() {

        List<Orders> allOrders = orderRepo.findAll();

        if (allOrders.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No orders found"));
        }

        List<Map<String, Object>> orderSummaries = allOrders.stream()
            .map(order -> {
                // Map product details for each order
                List<Map<String, Object>> items = order.getItems().stream()
                    .map(item -> {
                        Map<String, Object> m = new HashMap<>();
                        m.put("id", item.getProductId());
                        m.put("name", item.getName());
                        m.put("price", item.getPrice());
                        m.put("description", item.getDescrip());
                        m.put("imageUrl", item.getImageUrl());
                        m.put("quantity", 1);
                        return m;
                    })
                    .collect(Collectors.toList());

                // Build summary object
                Map<String, Object> summary = new HashMap<>();
                summary.put("orderId", order.getId());
                summary.put("status", order.getStatus());
                summary.put("totalAmount", order.getAmount() / 100); // convert paise → rupees
                summary.put("currency", order.getCurrency());
                summary.put("paymentId", order.getPaymentId());
                summary.put("userId", order.getUser() != null ? order.getUser().getId() : null);
                summary.put("items", items);
                summary.put("createdAt", order.getCreatedAt());
                summary.put("updatedAt", order.getUpdatedAt());

                return summary;
            })
            .collect(Collectors.toList());

        return ResponseEntity.ok(orderSummaries);
    }

	

}
