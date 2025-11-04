package com.salesSavvy.Dto;



import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.salesSavvy.entity.Cart;
import com.salesSavvy.entity.Product;
import com.salesSavvy.Dto.ProductDTO;



public class CartDto {
	 private String userEmail;
	 private List<ProductDTO> products;
	 
	 
	public CartDto() {
		super();
		// TODO Auto-generated constructor stub
	}


	public CartDto(String userEmail, List<ProductDTO> products) {
		super();
		this.userEmail = userEmail;
		this.products = products;
	}


  

	public CartDto(Cart cart) {
		// TODO Auto-generated constructor stub
		 this.userEmail = cart.getUser().getEmail();
		    this.products = new ArrayList<>();

		    for (Product product : cart.getProducts()) {
		        this.products.add(new ProductDTO(product));
		    }
	}


	public String getUserEmail() {
		return userEmail;
	}


	public void setUserEmail(String userEmail) {
		this.userEmail = userEmail;
	}


	public List<ProductDTO> getProducts() {
		return products;
	}


	public void setProducts(List<ProductDTO> products) {
		this.products = products;
	}


	@Override
	public String toString() {
		return "CartDto [userEmail=" + userEmail + ", products=" + products + "]";
	}
	 


}
