# Gemini AI Replier — Chrome Extension ✉️🤖

A private Chrome Extension that adds an **AI Replier button** inside Gmail.  
It uses a **Java backend** to process requests and Google’s **Gemini AI** to generate smart, context-aware email replies instantly.

This extension is **proprietary** and not open-source.

## Overview

The Gemini AI Replier integrates seamlessly with Gmail by adding the **AI Replier** button inside the email compose/reply window.  

When clicked, it captures the email content, sends it to a **Java backend**, which communicates with **Gemini** to generate a professional email reply.  
The reply is returned and automatically inserted into Gmail.

## Key Features

- **AI Replier button** inside Gmail  
- Smart, context-aware replies using Gemini AI  
- Supports multiple tones (formal, friendly, casual, professional)  
- Optionally customize replies with a prompt  
- Java backend handles API requests and business logic  
- Lightweight, secure, and fast  
- Automatic insertion of generated reply into Gmail

## How It Works

1. Open Gmail and click on any email.  
2. The **AI Replier** button appears in the reply area.  
3. Click **AI Replier** → the extension captures the email content.  
4. The content is sent to the **Java backend**, which calls **Gemini AI** to generate a reply.  
5. The reply is returned and inserted into Gmail automatically.

## Technology Stack

**Frontend:**
- Chrome Extension (Manifest V3)  
- JavaScript, HTML, CSS  
- Gmail content scripts for button injection  

**Backend:**
- Java (Spring Boot / Servlet or your chosen framework)  
- Handles API requests from the Chrome Extension  
- Communicates with Gemini AI API  

**AI Model:**
- Google Gemini (Generative Language API)
