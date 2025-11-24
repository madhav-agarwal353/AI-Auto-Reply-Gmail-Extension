package com.email.assistant.Entity;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class EmailRequest {
    public String Content;
    public String Tone;

    public void setTone(String tone) {
        this.Tone = tone;
    }

    public void setContent(String content) {
        this.Content = content;
    }

    public String getTone() {
        return this.Tone;
    }

    public String getContent() {
        return this.Content;
    }
}
