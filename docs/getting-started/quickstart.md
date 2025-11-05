# شروع سریع

این راهنما شما را در چند دقیقه با API هوش مصنوعی ایران آشنا می‌کند.

## پیش‌نیازها

- یک حساب کاربری در [ham-iran.ir](https://ham-iran.ir)
- یک کلید API
- دسترسی به اینترنت

## نصب

### Python

```bash
pip install hamiran
```

### JavaScript/Node.js

```bash
npm install hamiran
```

### cURL

cURL به صورت پیش‌فرض در اکثر سیستم‌عامل‌ها نصب است.

## اولین درخواست

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[
        {"role": "user", "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"}
    ]
)

print(response.choices[0].message.content)
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'hamiran-chat',
    messages: [
      { role: 'user', content: 'سلام! چطوری می‌توانم از API استفاده کنم؟' }
    ]
  });

  console.log(response.choices[0].message.content);
}

main();
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [
      {
        "role": "user",
        "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"
      }
    ]
  }'
```

## پاسخ

پاسخ API به صورت زیر خواهد بود:

```json
{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "hamiran-chat",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "سلام! برای استفاده از API..."
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}
```

## مراحل بعدی

- [احراز هویت](/getting-started/authentication) - یادگیری نحوه مدیریت کلیدهای API
- [اولین درخواست](/getting-started/your-first-request) - مثال‌های بیشتر

