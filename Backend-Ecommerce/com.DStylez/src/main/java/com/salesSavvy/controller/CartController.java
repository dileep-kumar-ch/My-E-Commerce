package com.salesSavvy.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.salesSavvy.Dto.CartDto;
import com.salesSavvy.entity.Cart;
import com.salesSavvy.service.CartService;

@CrossOrigin("*")
@RestController
public class CartController {
	@Autowired
	CartService CServ;
	
	
	@GetMapping("/getCart/{email}")
	public CartDto getCart(@PathVariable String email) {
	    Cart cart = CServ.getCartByUserEmail(email);
	    
	    CartDto cartDto = new CartDto(cart);
	    return cartDto;
	}
//	
//	@PostMapping("/removefromCart")
//	public String removeProduct(@RequestBody String ) {
//		//TODO: process POST request
//		
//		return entity;
//	}
//	


}
