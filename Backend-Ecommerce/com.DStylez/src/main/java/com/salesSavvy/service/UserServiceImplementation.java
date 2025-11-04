package com.salesSavvy.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.salesSavvy.entity.Users;
import com.salesSavvy.repository.UserRepository;

@Service
public class UserServiceImplementation implements UsersService {
	@Autowired
	UserRepository repo;

	public void signUp(Users user) {
		repo.save(user);
	}

	
	public Users getUser(String username) {
		return repo.findByUsername(username);
	}

	public Users signIn(String email, String password) {

		Users dbUser = repo.findByEmail(email);
		if (dbUser != null && email.equals(dbUser.getEmail()) && password.equals(dbUser.getPassword())) {
			return dbUser;
		} else {
			System.out.println("invalid username or password");
			return null;
		}

	}

	@Override
	public Users getUserByEmail(String email) {
		return repo.findByEmail(email);
	}


	@Override
	public Users saveUser(Users user) {
		return repo.save(user);
	}


	

}
