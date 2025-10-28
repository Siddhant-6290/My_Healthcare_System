package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.LoginResponse;
import java.util.List;

public interface UserService {
    User registerUser(User user);
    LoginResponse loginUser(LoginRequest request);
    User updateUser(User user);
    void deleteUser(int id);
    List<User> getAllUsers();
    User getUserById(int id);
}