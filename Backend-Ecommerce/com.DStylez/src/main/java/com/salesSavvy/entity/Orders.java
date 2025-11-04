package com.salesSavvy.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.salesSavvy.Dto.ProductDTO;

import jakarta.persistence.CascadeType;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class Orders {

    @Id
    private String id;  // e.g., Razorpay order ID or UUID

    private int amount;        // total amount in paise
    private String currency;   // "INR"
    private String status;     // CREATED, PAID, CANCELLED
    private String receipt;    // optional internal receipt number
    private String paymentId;  // payment gateway reference

    @ManyToOne
    private Users user;

    @ElementCollection
    private List<OrderItem> items;  // snapshot of cart at checkout

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructors
    public Orders() {}

	public Orders(String id, int amount, String currency, String status, String receipt, String paymentId, Users user,
			List<OrderItem> items, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.amount = amount;
		this.currency = currency;
		this.status = status;
		this.receipt = receipt;
		this.paymentId = paymentId;
		this.user = user;
		this.items = items;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public int getAmount() {
		return amount;
	}

	public void setAmount(int amount) {
		this.amount = amount;
	}

	public String getCurrency() {
		return currency;
	}

	public void setCurrency(String currency) {
		this.currency = currency;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getReceipt() {
		return receipt;
	}

	public void setReceipt(String receipt) {
		this.receipt = receipt;
	}

	public String getPaymentId() {
		return paymentId;
	}

	public void setPaymentId(String paymentId) {
		this.paymentId = paymentId;
	}

	public Users getUser() {
		return user;
	}

	public void setUser(Users user) {
		this.user = user;
	}

	public List<OrderItem> getItems() {
		return items;
	}

	public void setItems(List<OrderItem> items) {
		this.items = items;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}

	@Override
	public String toString() {
		return "Orders [id=" + id + ", amount=" + amount + ", currency=" + currency + ", status=" + status
				+ ", receipt=" + receipt + ", paymentId=" + paymentId + ", user=" + user + ", items=" + items
				+ ", createdAt=" + createdAt + ", updatedAt=" + updatedAt + "]";
	}


 
	
      
}
