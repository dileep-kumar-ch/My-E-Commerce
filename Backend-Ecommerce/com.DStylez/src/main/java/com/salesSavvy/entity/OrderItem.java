package com.salesSavvy.entity;


import jakarta.persistence.Embeddable;

@Embeddable
public class OrderItem {

    private Long productId;
    private String name;
    private int price;
    private String imageUrl;
    private String descrip;
    private int quantity = 1; // default quantity

    public OrderItem() {}

    public OrderItem(Long productId, String name, int price, String imageUrl, String descrip, int quantity) {
        this.productId = productId;
        this.name = name;
        this.price = price;
        this.imageUrl = imageUrl;
        this.descrip = descrip;
        this.quantity = quantity;
    }
    // ✅ Constructor for mapping from ProductDTO (without quantity)
    public OrderItem(Long productId, String name, int price, String imageUrl, String descrip) {
        this.productId = productId;
        this.name = name;
        this.price = price;
        this.imageUrl = imageUrl;
        this.descrip = descrip;
        this.quantity = 1; // default
    }
    // Getters and Setters
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getDescrip() { return descrip; }
    public void setDescrip(String descrip) { this.descrip = descrip; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
}
