package com.shecare.service;

import com.shecare.dto.AuthRequest;
import com.shecare.dto.AuthResponse;
import com.shecare.entity.Doctor;
import com.shecare.entity.User;
import com.shecare.repository.DoctorRepository;
import com.shecare.repository.UserRepository;
import com.shecare.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public AuthResponse authenticateUser(AuthRequest authRequest) {
        User user = userRepository.findByUsername(authRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String password=user.getPasswordHash();
        String request= passwordEncoder.encode(authRequest.getPassword());
        System.out.println(password);
        System.out.println(request);

        System.out.println(password.equals(request));

        
        if (!passwordEncoder.matches(password,request)){
            throw new RuntimeException("Invalid credentials");
        }
        
        String token = jwtUtil.generateToken(user.getUsername(), "USER", user.getId());
        
        return new AuthResponse(token, user.getId(), user.getUsername(), 
                user.getEmail(), "USER", user.getFullName());
    }
    
    public AuthResponse authenticateDoctor(AuthRequest authRequest) {
        Doctor doctor = doctorRepository.findByUsername(authRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        if (!passwordEncoder.matches(authRequest.getPassword(), doctor.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        String token = jwtUtil.generateToken(doctor.getUsername(), "DOCTOR", doctor.getId());
        
        return new AuthResponse(token, doctor.getId(), doctor.getUsername(), 
                doctor.getEmail(), "DOCTOR", doctor.getFullName());
    }
    
    public User


    registerUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        return userRepository.save(user);
    }
    
    public Doctor registerDoctor(Doctor doctor) {
        if (doctorRepository.existsByUsername(doctor.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        if (doctorRepository.existsByEmail(doctor.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        if (doctorRepository.existsByLicenseNumber(doctor.getLicenseNumber())) {
            throw new RuntimeException("License number already exists");
        }
        
        doctor.setPasswordHash(passwordEncoder.encode(doctor.getPasswordHash()));
        return doctorRepository.save(doctor);
    }
}