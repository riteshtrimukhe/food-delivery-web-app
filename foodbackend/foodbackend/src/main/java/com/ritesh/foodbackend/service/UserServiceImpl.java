package com.ritesh.foodbackend.service;

import com.ritesh.foodbackend.entity.UserEntity;
import com.ritesh.foodbackend.io.UserRequest;
import com.ritesh.foodbackend.io.UserResponse;
import com.ritesh.foodbackend.repo.UserRepo;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserServiceImpl implements UserService{

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationFacade authenticationFacade;



    @Override
    public UserResponse registerUser(UserRequest request) {
        // ✅ Check if user already exists
        if (userRepo.existsByEmail(request.getEmail())) {
            // Return a response indicating already registered
            return new UserResponse(
                    null,
                    request.getName(),
                    request.getEmail(),
                    "User already registered"
            );
        }

        // ✅ Otherwise create new user
        UserEntity newUser = convertToEntity(request);
        newUser = userRepo.save(newUser);
        return convertToResponse(newUser);
    }

    @Override
    public Long findByUserId() {
        String loggedInUserEmail = authenticationFacade.getAuthentication().getName();
        UserEntity loggenInUser = userRepo.findByEmail(loggedInUserEmail).orElseThrow(()->new UsernameNotFoundException("USer Not Found"));
        return  loggenInUser.getId();
    }

    private UserEntity convertToEntity(UserRequest request){
        return UserEntity.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .build();
    }

    private UserResponse convertToResponse(UserEntity registerUser){
        return UserResponse.builder()
                .id(String.valueOf(registerUser.getId()))
                .name(registerUser.getName())
                .email(registerUser.getEmail())
                .build();
    }
}
