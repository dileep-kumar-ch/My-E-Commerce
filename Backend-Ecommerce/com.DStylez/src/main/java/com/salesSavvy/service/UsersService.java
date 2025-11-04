package com.salesSavvy.service;

import com.salesSavvy.entity.Product;
import com.salesSavvy.entity.Users;

public interface UsersService {
	
	void signUp(Users user);
	Users signIn(String email ,String password);
	Users getUser(String username);
	Users getUserByEmail(String email);
	
	Users saveUser(Users user);

}
