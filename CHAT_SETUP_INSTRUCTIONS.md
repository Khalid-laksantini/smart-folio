# 🤖 Khalid's Portfolio Chat Setup

## ✅ What Was Done

### 1. **Updated React App** (`src/App.tsx`)
- ✅ Connected chat to n8n webhook: `https://n8n-o3im.onrender.com/webhook-test/chat-khalid`
- ✅ Added session ID tracking (persistent across page reloads)
- ✅ Added user name detection and storage
- ✅ Implemented proper error handling
- ✅ Added dynamic welcome message on scroll
- ✅ Made async/await for real API calls

### 2. **Created Test Page** (`test-chat.html`)
- Simple HTML page to test the webhook independently
- Shows session ID and full error messages
- Perfect for debugging n8n workflow issues

---

## 🚀 How to Test

### **Option 1: Test Page (Recommended for debugging)**
1. Open `test-chat.html` in your browser
2. Type a message like: "What are your Python skills?"
3. Check the browser console (F12) for detailed logs

### **Option 2: Main Portfolio**
1. Make sure dev server is running: `yarn dev`
2. Open `http://localhost:5173/`
3. Scroll down to the "ASK ME ANYTHING" section
4. Try the chat!

---

## ⚠️ Important: n8n Workflow Checklist

Before the chat will work, make sure:

### ✅ **1. AI Agent (Validator) Configuration**
- Node: "AI Agent" connected to Groq
- **System Message:**
```
You are a friendly gatekeeper for Khalid Laksantini's portfolio chat. Your job is to evaluate if user questions are:
1. Friendly and respectful
2. Related to Khalid (his skills, experience, projects, background, or how he can help)
3. Professional in nature

Respond with ONLY a JSON object:
{"isValid": true, "reason": "brief explanation", "category": "valid"}
OR
{"isValid": false, "reason": "brief explanation", "category": "unfriendly|off-topic|spam"}

VALID: Questions about skills, experience, projects, data engineering, AI, cloud
INVALID: Offensive content, unrelated topics (weather, sports, etc.)
```
- **Input:** `{{ $json.body.message }}`

### ✅ **2. AI Agent1 (Answer Generator) Configuration**
- Node: "AI Agent1" connected to Groq
- **System Message:**
```
You are Khalid Laksantini's friendly AI assistant.

Khalid's Background:
- Data Engineer/Consultant at Octo Technology
- Based in Morocco
- Skills: Python, Spark, Airflow, Databricks, AWS/Azure/GCP, SQL, AI/ML
- Projects: Multi-agent AI, data observability, anomaly detection, cloud migrations

User's name: {{ $('Webhook').item.json.body.userName || 'not provided' }}

INSTRUCTIONS:
1. Answer based on Khalid's experience
2. Be conversational (2-4 sentences)
3. If user hasn't introduced themselves, ask their name
4. Use their name if known
5. End with a follow-up question
```
- **Input:** `User question: {{ $('Webhook').item.json.body.message }}`

### ✅ **3. Friendly Rejection Node**
- Type: Set node
- **Field:** `response` (String)
- **Value:** The ternary expression for rejection messages

### ✅ **4. Prepare Rejection Log Node**
- **session_id** (String): `{{ $('Webhook').item.json.body.sessionId || 'no-session' }}`
- **user_message** (String): `{{ $('Webhook').item.json.body.message }}`
- **bot_response** (String): `{{ $('Friendly Rejection').item.json.response }}`
- **timestamp** (String): `{{ $now.toISO() }}`
- **is_valid** (Boolean): `false`

### ✅ **5. Google Drive**
- Make sure the CV file is accessible
- File ID: `1mxGYt_djVHgzxKDF_G7NfHqdGVxkz009`

### ✅ **6. Google Sheets**
- Sheet ID: `1se3FPY1S-oHINqrNYzYRr6eLi7GvOzpn1qJLc8goK7A`
- Sheet name: "Chat Conversations"
- Columns: timestamp, session_id, user_message, bot_response, user_name, user_email, user_company, has_new_info, is_valid

### ✅ **7. Activate Workflow**
- **IMPORTANT:** Make sure the workflow is ACTIVE (toggle on)
- Test URL: `https://n8n-o3im.onrender.com/webhook-test/chat-khalid`

---

## 🧪 Test Commands

### Test from terminal:
```bash
curl -X POST https://n8n-o3im.onrender.com/webhook-test/chat-khalid \
  -H "Content-Type: application/json" \
  -d '{"message": "What are your Python skills?", "sessionId": "test-123"}'
```

### Expected Response:
```json
{
  "response": "Khalid has extensive Python experience including...",
  "userName": null,
  "timestamp": "2025-02-15T..."
}
```

---

## 📊 Check Results

### **Google Sheet:**
1. Open: https://docs.google.com/spreadsheets/d/1se3FPY1S-oHINqrNYzYRr6eLi7GvOzpn1qJLc8goK7A/edit
2. Check "Chat Conversations" tab
3. Each message should appear as a new row

### **Browser Console:**
1. Open DevTools (F12)
2. Go to Console tab
3. Try sending a message
4. Check for logs and errors

---

## 🐛 Troubleshooting

### **Issue: No response from webhook**
- ✅ Check if n8n workflow is ACTIVE
- ✅ Check n8n execution logs
- ✅ Verify Groq API credentials are valid
- ✅ Check Google Drive/Sheets permissions

### **Issue: "Invalid query" for everything**
- ✅ Check AI Agent validator prompt
- ✅ Make sure Groq model is responding
- ✅ Check Parse Validation node

### **Issue: Generic responses**
- ✅ Check AI Agent1 (Answer Generator) prompt
- ✅ Make sure CV is being downloaded from Drive
- ✅ Check if CV content is in the prompt context

### **Issue: Not logging to Google Sheets**
- ✅ Check Google Sheets permissions
- ✅ Verify sheet ID and column names match
- ✅ Check n8n execution logs for errors

---

## 📝 Example Conversations to Test

1. **Valid question:** "What are your data engineering skills?"
2. **With name:** "Hi, I'm Sarah. Tell me about your AI projects."
3. **Invalid:** "What's the weather today?"
4. **Email test:** "I'm interested! Contact me at john@example.com"

---

## 🎉 Next Steps

Once everything is working:
1. ✅ Test different types of questions
2. ✅ Check Google Sheet is logging properly
3. ✅ Verify user name detection works
4. ✅ Deploy your portfolio to production
5. ✅ Monitor conversations in the sheet

---

## 📞 Contact Info in Portfolio
- Email: khalid.laksantini@gmail.com
- Phone: +212 660-615-295
- LinkedIn: https://www.linkedin.com/in/khalid-laksantini-bb278a237/
- GitHub: https://github.com/Khalid-laksantini

Good luck! 🚀
