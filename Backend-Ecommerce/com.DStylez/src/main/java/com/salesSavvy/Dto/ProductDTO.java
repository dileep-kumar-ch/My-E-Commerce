package com.salesSavvy.Dto;

import com.salesSavvy.entity.Product;

public class ProductDTO {
	
	    private Long id;
	    private String name;
	    private int price;
	    private String imageUrl;
	    private String descrip;
		public ProductDTO() {
			super();
			// TODO Auto-generated constructor stub
		}
		public ProductDTO(Long id, String name, int price, String imageUrl, String descrip) {
			super();
			this.id = id;
			this.name = name;
			this.price = price;
			this.imageUrl = imageUrl;
			this.descrip = descrip;
		}
		
		public ProductDTO(Product prod) {
			super();
			this.id = prod.getId();
			this.name = prod.getName();
			this.price = prod.getPrice();
			this.imageUrl = prod.getPhoto();
			this.descrip = prod.getDescription();
		}
		public Long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id = id;
		}
		public String getName() {
			return name;
		}
		public void setName(String name) {
			this.name = name;
		}
		public int getPrice() {
			return price;
		}
		public void setPrice(int price) {
			this.price = price;
		}
		public String getImageUrl() {
			return imageUrl;
		}
		public void setImageUrl(String imageUrl) {
			this.imageUrl = imageUrl;
		}
		public String getDescrip() {
			return descrip;
		}
		public void setDescrip(String descrip) {
			this.descrip = descrip;
		}
		@Override
		public String toString() {
			return "ProductDTO [id=" + id + ", name=" + name + ", price=" + price + ", imageUrl=" + imageUrl
					+ ", descrip=" + descrip + "]";
		}
	
	    

}
