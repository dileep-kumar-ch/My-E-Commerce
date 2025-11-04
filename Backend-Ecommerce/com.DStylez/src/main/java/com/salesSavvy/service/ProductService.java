package com.salesSavvy.service;

import java.util.List;
import java.util.Optional;

import com.salesSavvy.Dto.ProductDTO;
import com.salesSavvy.entity.Product;

public interface ProductService {

	void addProduct(Product product);

	Optional<Product> searchProduct(Long id);
	
	Product searchProduct(String name);  // method overloading concept same name with number of parameters
	
	List<Product> searchProductByCategory(String category);  // method overloading concept same name with number of parameters

	void updateProduct(Product product);

	void deleteProduct(Long id);
	
	List<Product> getAllProducts();

	List<ProductDTO> getProducts();

	List<Product> addProducts(List<Product> products);
	
	Product getProductById(Long id);

}
