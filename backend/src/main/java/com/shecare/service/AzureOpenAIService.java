package com.shecare.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AzureOpenAIService {
    
    @Value("${azure.openai.endpoint}")
    private String endpoint;
    
    @Value("${azure.openai.api-key}")
    private String apiKey;
    
    @Value("${azure.openai.deployment-name}")
    private String deploymentName;
    
    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    
    public AzureOpenAIService() {
        this.webClient = WebClient.builder().build();
        this.objectMapper = new ObjectMapper();
    }
    
    public String getHealthAdvice(String userMessage, String healthContext) {
        try {
            String systemPrompt = "You are SheCare AI, a helpful assistant for women's health. " +
                    "Provide supportive, accurate health information while encouraging users to consult healthcare professionals for serious concerns. " +
                    "Be empathetic and culturally sensitive.";
            
            Map<String, Object> requestBody = createChatRequest(systemPrompt, userMessage, healthContext);
            
            String response = webClient.post()
                    .uri(endpoint + "/openai/deployments/" + deploymentName + "/chat/completions?api-version=2023-12-01-preview")
                    .header(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                    .header("api-key", apiKey)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
            
            return extractMessageFromResponse(response);
        } catch (Exception e) {
            return "I'm sorry, I'm having trouble processing your request right now. Please try again later or consult with a healthcare professional.";
        }
    }
    
    public String detectHealthRisk(String symptoms, String healthData, String riskType) {
        try {
            String systemPrompt = String.format(
                    "You are a health risk assessment AI for %s. Analyze the provided symptoms and health data. " +
                    "Provide a risk level (low/medium/high) and recommendations. Always advise consulting a healthcare professional.",
                    riskType
            );
            
            String userMessage = String.format("Symptoms: %s\nHealth Data: %s", symptoms, healthData);
            
            Map<String, Object> requestBody = createChatRequest(systemPrompt, userMessage, "");
            
            String response = webClient.post()
                    .uri(endpoint + "/openai/deployments/" + deploymentName + "/chat/completions?api-version=2023-12-01-preview")
                    .header(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                    .header("api-key", apiKey)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
            
            return extractMessageFromResponse(response);
        } catch (Exception e) {
            return "Unable to assess risk at this time. Please consult with a healthcare professional.";
        }
    }
    
    private Map<String, Object> createChatRequest(String systemPrompt, String userMessage, String context) {
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("max_tokens", 500);
        requestBody.put("temperature", 0.7);
        
        Map<String, Object> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", systemPrompt);
        
        Map<String, Object> userMsg = new HashMap<>();
        userMsg.put("role", "user");
        userMsg.put("content", context.isEmpty() ? userMessage : userMessage + "\nContext: " + context);
        
        requestBody.put("messages", List.of(systemMessage, userMsg));
        
        return requestBody;
    }
    
    private String extractMessageFromResponse(String response) {
        try {
            JsonNode jsonNode = objectMapper.readTree(response);
            return jsonNode.path("choices").get(0).path("message").path("content").asText();
        } catch (Exception e) {
            return "Error processing AI response.";
        }
    }
}