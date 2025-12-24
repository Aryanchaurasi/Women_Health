package com.shecare.controller;

import com.shecare.dto.AuthRequest;
import com.shecare.dto.AuthResponse;
import com.shecare.entity.Doctor;
import com.shecare.entity.User;
import com.shecare.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/user/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody AuthRequest authRequest) {
        try {
            AuthResponse response = authService.authenticateUser(authRequest);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/doctor/login")
    public ResponseEntity<?> loginDoctor(@Valid @RequestBody AuthRequest authRequest) {
        try {
            AuthResponse response = authService.authenticateDoctor(authRequest);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/user/register")
    public ResponseEntity<String> registerUser(@Valid @RequestBody User user) {
        try {
            authService.registerUser(user);
            return ResponseEntity.ok("User registered successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PostMapping("/doctor/register")
    public ResponseEntity<String> registerDoctor(@Valid @RequestBody Doctor doctor) {
        try {
            authService.registerDoctor(doctor);
            return ResponseEntity.ok("Doctor registered successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}