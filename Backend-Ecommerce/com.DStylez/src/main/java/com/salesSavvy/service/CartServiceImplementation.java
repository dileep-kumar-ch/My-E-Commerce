package com.salesSavvy.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.salesSavvy.Dto.CartDto;
import com.salesSavvy.Dto.ProductDTO;
import com.salesSavvy.entity.Cart;
import com.salesSavvy.entity.OrderItem;
import com.salesSavvy.entity.Orders;
import com.salesSavvy.entity.Users;
import com.salesSavvy.repository.CartRepo;
import com.salesSavvy.repository.UserRepository;

@Service
public class CartServiceImplementation implements CartService {
	@Autowired
	CartRepo CartRepo;
	@Autowired
	private  UserRepository userRepo;

 

	@Override
	public void addToCart(Cart cart) {
		CartRepo.save(cart);
	}

	@Override
	public Cart getCartByUserEmail(String email) {
		
		return CartRepo.findByUserEmail(email);
	}
	
	 @Override
	    public void clearCart(String userEmail) {
		    Users user = userRepo.findByEmail(userEmail);

		  
		    if (user == null) {
		        throw new RuntimeException("User not found with email: " + userEmail);
		    }

		    //  Get the user's cart
		    Cart cart = user.getCart();
		    if (cart == null || cart.getProducts() == null || cart.getProducts().isEmpty()) {
		        // Cart is empty or doesn't exist — nothing to clear
		        return;
		    }

		    //  Clear all products from the cart
		    cart.getProducts().clear();

		    // Save the cart to persist changes
		    CartRepo.save(cart);
	    }
//
//	    @Override
//	    public List<CartItem> getItems(String username) {
//	        Users u = userRepo.findByUsername(username);
//	        if (u == null || u.getCart() == null) {
//	            return Collections.emptyList();
//	        }
//	        return u.getCart().getCartItems();
//	    }

	@Override
	public CartDto cloneCart(String userEmail) {
		
		  // 1️⃣ Fetch the user's existing cart entity
	    Cart originalCart = getCartByUserEmail(userEmail);
	    if (originalCart == null) {
	        throw new RuntimeException("No cart found for user: " + userEmail);
	    }

	    // 2️⃣ Convert the original entity to a DTO
	    CartDto originalDto = new CartDto(originalCart);

	    // 3️⃣ Create a new DTO instance for the clone
	    CartDto clonedDto = new CartDto();
	    clonedDto.setUserEmail(originalDto.getUserEmail());

	    // 4️⃣ Deep-copy all products to ensure a clean clone
	    List<ProductDTO> clonedProducts = originalDto.getProducts().stream()
	            .map(p -> {
	                ProductDTO copy = new ProductDTO();
	                copy.setId(p.getId());
	                copy.setName(p.getName());
	                copy.setPrice(p.getPrice());
	                copy.setImageUrl(p.getImageUrl());
	                copy.setDescrip(p.getDescrip());
	                return copy;
	            })
	            .collect(Collectors.toList());

	    clonedDto.setProducts(clonedProducts);

	    // 5️⃣ Return the cloned DTO
	    return clonedDto;
	}
	    

}
