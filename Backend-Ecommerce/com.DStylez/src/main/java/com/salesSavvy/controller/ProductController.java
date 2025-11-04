package com.salesSavvy.controller;

import java.util.*;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.salesSavvy.Dto.CartDto;
import com.salesSavvy.Dto.ProductDTO;
import com.salesSavvy.Dto.createCartDto;
import com.salesSavvy.entity.Cart;
import com.salesSavvy.entity.Product;
import com.salesSavvy.entity.Users;
import com.salesSavvy.service.*;

@CrossOrigin("*")

@RestController
public class ProductController /*~~(Could not parse as Java)~~>*//*~~(Could not parse as Java)~~>*/{

	@Autowired
	ProductService PServ;   // product service
	@Autowired
	UsersService UServ;    // user servce
	@Autowired
	CartService CartServ;  //cart service

	@PostMapping("/admin")
	public String postMethodName() {
		System.out.println("adminnnnnn");
		return "admin";
	}

	@PostMapping("/addProduct")
	public String addProduct(@RequestBody Product p) {
		PServ.addProduct(p);
		System.out.println("product added");
		return "product added";
	}
	@PostMapping("/addProducts")
	public List<Product> addProducts(@RequestBody List<Product> products) {
		return PServ.addProducts(products);
		
	}

	@GetMapping("/searchProduct")
	public Optional<Product> searchProduct(@RequestParam Long id) {
	 Optional<Product> product = PServ.searchProduct(id);
		System.out.println("search completed");

		return product;
	}

	@GetMapping("/searchByName")
	public String searchByName(@RequestParam String name) {
		PServ.searchProduct(name); // Call service layer
		System.out.println("search by name completed");
		return "search by name completed";
	}

	@GetMapping("/searchByCategory")
	public List<Product> searchByCategory(@RequestParam String category) {
	 List<Product> products = PServ.searchProductByCategory(category); // You need to implement this
		System.out.println("search by category completed");
		return products;
	}

	@PutMapping("/updateProduct")
	public String updateProduct(@RequestBody Product p) {
		System.out.println("update request from postman");
		PServ.updateProduct(p);
		System.out.println("updated sucessfully");
		return "product updated successfully";
	}

	@DeleteMapping("/deleteProduct")
	public String deleteProduct(@RequestParam Long id) {
		System.out.println("delete request from postman");
		PServ.deleteProduct(id);
		System.out.println("deleted sucessfully");
		return "product deleted successfully";
	}

	@GetMapping("/getAllProducts")
	public List<Product> getAllProducts () {
		System.out.println("request for all products ");
		return PServ.getAllProducts();

	}
	
	@GetMapping("/getProducts") // for customer
	public List<ProductDTO> getProducts() {
		System.out.println("request for all products ");
		return PServ.getProducts();

	}
	@PostMapping("/addToCart")
	public String addToCart(@RequestBody createCartDto cart) {
//		System.out.println(cart); // chek the cart details that backend reciving
		
		Users user = UServ.getUserByEmail(cart.getUserEmail());	
		// taking product id from cart to getting product by passing product id
		
	    if (user == null) {
	        return ("User not found");
	    }
		Product prod = PServ.getProductById(cart.getProductId());
//		System.out.println(user.getCart());  // cheking the is there any cart for the user or not?
		
		 if (prod == null) {
		        return ("Product not found");
		    }

	    Cart c = user.getCart();
	    if (c == null) {
	        c = new Cart();
	        c.setUser(user);
	        List<Product> prodList = new ArrayList<>();
	        prodList.add(prod);
	        c.setProducts(prodList); // list to cart
	        user.setCart(c); // cart to user
	    } else {
	        if (c.getProducts() == null) {
	            c.setProducts(new ArrayList<>());
	        }
	        c.getProducts().add(prod);
	    }

	    CartServ.addToCart(c);
	    UServ.saveUser(user);
	    
	    return "Added to cart";

	}
	@PostMapping("/removeFromCart")
	public String removeFromCart(@RequestBody createCartDto cart) {

	    // 1. Get the user by email
	    Users user = UServ.getUserByEmail(cart.getUserEmail());
	    if (user == null) {
	        return "User not found";
	    }

	    // 2. Get the product by id
	    Product prod = PServ.getProductById(cart.getProductId());
	    if (prod == null) {
	        return "Product not found";
	    }

	    // 3. Get the user's cart
	    Cart c = user.getCart();
	    if (c == null || c.getProducts() == null || c.getProducts().isEmpty()) {
	        return "Cart is empty";
	    }

	    // 4. Remove the product from the cart
	    boolean removed = c.getProducts().removeIf(p -> p.getId()==(prod.getId()));

	    if (!removed) {
	        return "Product not in cart";
	    }

	    // 5. Save the updated cart and user
	    CartServ.addToCart(c);  // assuming this saves/updates the cart
	    UServ.saveUser(user);

	    return "Removed from cart";
	}

}
