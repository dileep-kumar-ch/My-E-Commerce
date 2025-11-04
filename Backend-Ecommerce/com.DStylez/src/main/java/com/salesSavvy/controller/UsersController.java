package com.salesSavvy.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.salesSavvy.Dto.SignInDto;
import com.salesSavvy.entity.Users;
import com.salesSavvy.service.UsersService;

@CrossOrigin(origins = "*") // Allow requests from any origin
// we can give link of that port no or for anyone we can use "*"
// cross origin is ussed when we accept the request from different ports nums 
@RestController
public class UsersController {
	@Autowired
	UsersService serv;

	@PostMapping("/data")
	public String send(@RequestBody String username) {
		System.out.println("req reeived 1");
		System.out.println("received from frontend " + username);
		return "received from frontend " + username;

	}

	@PostMapping("/signUp")
	public String signUp(@RequestBody Users user) {
		String msg = "";
		String username = user.getUsername(); // username from object coming from react/ postman[frontend]
		Users u = serv.getUser(username); // username from repository(database)

		if (u == null) { // comparing the both usernames here if username from repo is null so we have to
							// create user
			serv.signUp(user); // by using the service we r creating the user
			msg = "User created Successfully "; // giving a msg

		} else {
			msg = "username already exists"; // if it is not null means already username exists in database so ....

		}
		return msg; // returning msg

	}

	@PostMapping("/signIn")
	public ResponseEntity<Map<String, String>> signIn(@RequestBody SignInDto user) {
		String clientEmail = user.getEmail();
		String clientPassword = user.getPassword();

		System.out.println("Sign-in request received for username: " + clientEmail );

		Users result = serv.signIn(clientEmail, clientPassword);

		Map<String, String> response = new HashMap<>();

		if (result != null) {
			response.put("message", "Login successful");
			response.put("role", result.getRole()); // "admin" or "customer"
			return ResponseEntity.ok(response);
		} else {
			response.put("message", "Login failed");
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
		}

	}
}
