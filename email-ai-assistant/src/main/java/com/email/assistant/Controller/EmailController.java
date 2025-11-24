package com.email.assistant.Controller;

import com.email.assistant.Entity.EmailRequest;
import com.email.assistant.Service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/emails")
public class EmailController {

    @Autowired
    EmailService emailService;

    @CrossOrigin(origins = "*")
    @PostMapping("/generate")
    public ResponseEntity<?> generate(@RequestBody EmailRequest emailRequest) {
        String generatedEmail = emailService.request(emailRequest);
        System.out.println(generatedEmail);

        Map<String, String> response = new HashMap<>();
        response.put("status", "success");
        response.put("generatedEmail", generatedEmail);

        return ResponseEntity.ok(response);
    }

}
