package com.salesSavvy.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.salesSavvy.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

	Product findByName(String name);
	List<Product> findByCategory(String category); //when after searching by using the category we have to show alll products in that category 


}
