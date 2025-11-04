package com.salesSavvy.Dto;

import java.util.List;

public class createCartDto {
	
	 private String userEmail;
	 private Long productId;
	public createCartDto() {
		super();
		// TODO Auto-generated constructor stub
	}
	public createCartDto(String userEmail, Long productId) {
		super();
		this.userEmail = userEmail;
		this.productId = productId;
	}
	public String getUserEmail() {
		return userEmail;
	}
	public void setUserEmail(String userEmail) {
		this.userEmail = userEmail;
	}
	public Long getProductId() {
		return productId;
	}
	public void setProductId(Long productId) {
		this.productId = productId;
	}
	@Override
	public String toString() {
		return "createCartDto [userEmail=" + userEmail + ", productId=" + productId + "]";
	}
	 
	 

}
