package com.shecare.controller;

import com.shecare.service.AzureOpenAIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/ai")
@CrossOrigin(origins = "*")
public class AIController {
    
    @Autowired
    private AzureOpenAIService azureOpenAIService;
    
    @PostMapping("/ask")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Map<String, String>> askAI(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String context = request.getOrDefault("context", "");
        
        String response = azureOpenAIService.getHealthAdvice(message, context);
        
        return ResponseEntity.ok(Map.of("response", response));
    }
    
    @PostMapping("/detect-risk")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Map<String, String>> detectRisk(@RequestBody Map<String, String> request) {
        String symptoms = request.get("symptoms");
        String healthData = request.get("healthData");
        String riskType = request.get("riskType");
        
        String response = azureOpenAIService.detectHealthRisk(symptoms, healthData, riskType);
        
        return ResponseEntity.ok(Map.of("assessment", response));
    }
    
    @PostMapping("/health-chat")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Map<String, String>> healthChat(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String healthHistory = request.getOrDefault("healthHistory", "");
        
        String response = azureOpenAIService.getHealthAdvice(message, healthHistory);
        
        return ResponseEntity.ok(Map.of("response", response));
    }
}