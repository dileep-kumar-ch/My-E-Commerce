package com.salesSavvy.Dto;

public class PaymentVerifyRequest {
	   public String userEmail;
	    public String orderId;
	    public String paymentId;
	    public String signature;
		public PaymentVerifyRequest() {
			super();
			// TODO Auto-generated constructor stub
		}
		public PaymentVerifyRequest(String userEmail, String orderId, String paymentId, String signature) {
			super();
			this.userEmail = userEmail;
			this.orderId = orderId;
			this.paymentId = paymentId;
			this.signature = signature;
		}
		public String getUserEmail() {
			return userEmail;
		}
		public void setUserEmail(String userEmail) {
			this.userEmail = userEmail;
		}
		public String getOrderId() {
			return orderId;
		}
		public void setOrderId(String orderId) {
			this.orderId = orderId;
		}
		public String getPaymentId() {
			return paymentId;
		}
		public void setPaymentId(String paymentId) {
			this.paymentId = paymentId;
		}
		public String getSignature() {
			return signature;
		}
		public void setSignature(String signature) {
			this.signature = signature;
		}
		
		
}
