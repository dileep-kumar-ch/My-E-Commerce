package com.salesSavvy.Dto;

public class PaymentRequest {
	 public String userEmail;
	    public int    amount;    // paise
		public PaymentRequest() {
			super();
			// TODO Auto-generated constructor stub
		}
		public PaymentRequest(String userEmail, int amount) {
			super();
			this.userEmail = userEmail;
			this.amount = amount;
		}
		public String getUserEmail() {
			return userEmail;
		}
		public void setUserEmail(String userEmail) {
			this.userEmail = userEmail;
		}
		public int getAmount() {
			return amount;
		}
		public void setAmount(int amount) {
			this.amount = amount;
		}
	

}
