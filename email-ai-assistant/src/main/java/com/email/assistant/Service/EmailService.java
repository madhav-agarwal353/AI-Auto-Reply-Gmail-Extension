package com.email.assistant.Service;

import com.email.assistant.Entity.EmailRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;

@Service
public class EmailService {

    @Value("${api.key}")
    private String api_Key;

    public String request(EmailRequest emailRequest) {
        Client client = Client.builder().apiKey(api_Key).build();
        String promt = buildPrompt(emailRequest);
        GenerateContentResponse response =
                client.models.generateContent(
                        "gemini-2.5-flash",
                        promt,
                        null);

        return response.text();
    }

    private static String buildPrompt(EmailRequest emailRequest) {
        StringBuilder sb = new StringBuilder();
        sb.append("Write a professional email reply to the following content: ");
        sb.append(emailRequest.getContent());
        if (emailRequest.getTone() == null || emailRequest.getTone().isEmpty()) {
            emailRequest.setTone("neutral");
        }
        sb.append(" in a ");
        sb.append(emailRequest.getTone());
        sb.append(" tone.");
        return sb.toString();
    }
}
