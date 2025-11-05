# Chat Completions API

API Chat Completions برای ایجاد پاسخ‌های مکالمه‌ای طراحی شده است.

## Endpoint

```
POST https://ham-iran.ir/api/v1/chat/completions
```

## درخواست

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[
        {"role": "system", "content": "شما یک دستیار هوشمند هستید."},
        {"role": "user", "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"}
    ]
)
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

const response = await client.chat.completions.create({
  model: 'hamiran-chat',
  messages: [
    { role: 'system', content: 'شما یک دستیار هوشمند هستید.' },
    { role: 'user', content: 'سلام! چطوری می‌توانم از API استفاده کنم؟' }
  ]
});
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
        "role": "system",
        "content": "شما یک دستیار هوشمند هستید."
      },
      {
        "role": "user",
        "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"
      }
    ]
  }'
```

## پارامترها

### مورد نیاز

| پارامتر | نوع | توضیحات |
|---------|-----|---------|
| `model` | string | نام مدل مورد استفاده (مثلاً `hamiran-chat`) |
| `messages` | array | آرایه پیام‌های مکالمه |

### اختیاری

| پارامتر | نوع | پیش‌فرض | توضیحات |
|---------|-----|---------|---------|
| `temperature` | number | 1.0 | خلاقیت پاسخ (0.0 تا 2.0) |
| `max_tokens` | integer | inf | حداکثر توکن‌های تولید شده |
| `top_p` | number | 1.0 | نمونه‌گیری nucleus |
| `frequency_penalty` | number | 0.0 | جریمه تکرار (-2.0 تا 2.0) |
| `presence_penalty` | number | 0.0 | جریمه حضور (-2.0 تا 2.0) |
| `stop` | array | null | دنباله‌های توقف |
| `stream` | boolean | false | پاسخ stream |

## ساختار Messages

هر پیام باید دارای فیلدهای زیر باشد:

- `role`: نقش پیام (`system`, `user`, `assistant`)
- `content`: محتوای پیام (string)

### نقش‌ها

- **system**: پیام‌های سیستم که رفتار مدل را تنظیم می‌کنند
- **user**: پیام‌های کاربر
- **assistant**: پاسخ‌های قبلی مدل

### مثال

```json
{
  "messages": [
    {
      "role": "system",
      "content": "شما یک دستیار برنامه‌نویس هستید که کدهای تمیز می‌نویسید."
    },
    {
      "role": "user",
      "content": "یک تابع Python برای محاسبه فاکتوریل بنویس."
    },
    {
      "role": "assistant",
      "content": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)"
    },
    {
      "role": "user",
      "content": "این تابع را برای اعداد منفی چطور می‌توان بهبود داد؟"
    }
  ]
}
```

## پاسخ

```json
{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "hamiran-chat",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "برای بهبود این تابع..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 56,
    "completion_tokens": 31,
    "total_tokens": 87
  }
}
```

### فیلدهای پاسخ

- `id`: شناسه یکتا درخواست
- `object`: نوع object (`chat.completion`)
- `created`: زمان ایجاد (Unix timestamp)
- `model`: نام مدل استفاده شده
- `choices`: آرایه پاسخ‌ها
  - `message`: پیام پاسخ
  - `finish_reason`: دلیل پایان (`stop`, `length`, `content_filter`)
- `usage`: اطلاعات استفاده از توکن

## مثال‌های پیشرفته

### استفاده از Stream

```python
stream = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "داستان کوتاهی بنویس"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

### تنظیم دما

```python
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "یک ایده خلاقانه بده"}],
    temperature=1.5  # خلاقانه‌تر
)
```

### محدود کردن طول پاسخ

```python
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "توضیح کوتاه"}],
    max_tokens=100
)
```

