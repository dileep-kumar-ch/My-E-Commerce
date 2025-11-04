package com.salesSavvy.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.salesSavvy.Dto.ProductDTO;
import com.salesSavvy.entity.Product;
import com.salesSavvy.repository.ProductRepository;

import jakarta.persistence.criteria.From;

@Service
public class ProductServiceImplementation implements ProductService {

	@Autowired
	ProductRepository PRepo;

	@Override
	public void addProduct(Product product) {
		System.out.println("request in the service");
		PRepo.save(product);
	}

	public Optional<Product> searchProduct(Long id) {
		Optional<Product> p = PRepo.findById(id);

		if (p.isPresent()) {
			System.out.println("Product is present");

		} else {

			System.out.println("is not  present");

		}
		return p;

	}

	public void updateProduct(Product product) {

		System.out.println("updating the product");
		Optional<Product> p1 = PRepo.findById(product.getId());

		if (p1.isPresent()) {
			System.out.println("product is present and updating");
			PRepo.save(product);

		} else {
			System.out.println("product is not present");

		}

	}

	public void deleteProduct(Long id) {
		System.out.println("deleting the product");
		Optional<Product> p1 = PRepo.findById(id);

		if (p1 != null) {
			PRepo.deleteById(id);
			System.out.println("product is present and deleted");

		} else {
			System.out.println("product is not present");

		}

	}

	public Product searchProduct(String name) {
		Product p = PRepo.findByName(name); // this find by name gives the object ,not optional product

		if (p != null) {
			System.out.println("Product is present");
			return p;
		} else {
			System.out.println("is not  present");
		}
		return p;

	}

	public List<Product> searchProductByCategory(String category) {
		List<Product> products = PRepo.findByCategory(category);

		if (products != null) {
			System.out.println("products present in this category" + category);
			for (Product p : products) {
				System.out.println(p);

			}

		} else {

			System.out.println(" no products found in this " + category);

		}
		return products ;

	}

	public	List<Product> getAllProducts() {
		System.out.println("request for all products");
		return PRepo.findAll();
	}

	@Override
	public List<ProductDTO> getProducts() {
		// TODO Auto-generated method stub
		   List<Product> products = PRepo.findAll();
	        return products.stream()
	                       .map(this::convertToDTO)
	                       .collect(Collectors.toList());
	    }

	    private ProductDTO convertToDTO(Product product) {
	        ProductDTO dto = new ProductDTO();
	        dto.setId(product.getId());
	        dto.setName(product.getName());
	        dto.setPrice(product.getPrice());
	        dto.setDescrip(product.getDescription());
	        dto.setImageUrl(product.getPhoto());
	        return dto;
	    }

		@Override
		public List<Product> addProducts(List<Product> products) {
			return PRepo.saveAll(products);
			
		}

		@Override
		public Product getProductById(Long id) {
			return PRepo.findById(id).orElse(null);
		}

}
