package com.portfolio.controller;

import com.portfolio.model.ContactMessage;
import com.portfolio.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Handles the contact form: POST /api/contact saves a new message.
 * GET /api/contact lists all messages (handy for you to check submissions
 * while testing locally at http://localhost:8080/api/contact).
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactMessageRepository repository;

    public ContactController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<?> submitMessage(@Valid @RequestBody ContactMessage contactMessage) {
        ContactMessage saved = repository.save(contactMessage);

        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("message", "Thanks for reaching out! I'll get back to you soon.");
        response.put("id", saved.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public List<ContactMessage> getAllMessages() {
        return repository.findAll();
    }
}
