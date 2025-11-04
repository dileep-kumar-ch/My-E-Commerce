package com.salesSavvy.service;

import com.salesSavvy.Dto.CartDto;
import com.salesSavvy.entity.Cart;

public interface CartService {
	
	void addToCart(Cart cart);

	Cart getCartByUserEmail(String email);

	void clearCart(String username);
//	
//	List<CartItem> getItems(String username);
	
	CartDto cloneCart(String userEmail);
	
	

}
