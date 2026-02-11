package com.ritesh.foodbackend.service;

import com.ritesh.foodbackend.io.UserRequest;
import com.ritesh.foodbackend.io.UserResponse;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    UserResponse registerUser(UserRequest request);
    Long findByUserId();
}
