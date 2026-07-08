package com.task.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.task.entity.User;
import com.task.service.UserService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LoginController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public String login(@RequestBody User loginUser,
                        HttpSession session) {

        User user = userService.login(loginUser.getEmail(),
                                      loginUser.getPassword());

        if(user == null) {
            return "Invalid Email or Password";
        }

        session.setAttribute("user", user);

        if(user.getRole().equalsIgnoreCase("ADMIN")) {
            return "ADMIN";
        }

        return "USER";
    }

    @GetMapping("/logout")
    public String logout(HttpSession session) {

        session.invalidate();

        return "Logout Successfully";
    }
    
    @PostMapping("/register")
    public User register(@RequestBody User user){

        user.setRole("USER");

        return userService.saveUser(user);

    }

}
