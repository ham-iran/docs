# اولین درخواست شما

در این راهنما، نحوه ارسال اولین درخواست به API هوش مصنوعی ایران را یاد می‌گیرید.

## درخواست Chat Completions

رایج‌ترین استفاده از API، ارسال درخواست Chat Completions است:

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[
        {"role": "system", "content": "شما یک دستیار هوشمند فارسی هستید."},
        {"role": "user", "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"}
    ],
    temperature=0.7,
    max_tokens=500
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
  try {
    const response = await client.chat.completions.create({
      model: 'hamiran-chat',
      messages: [
        { role: 'system', content: 'شما یک دستیار هوشمند فارسی هستید.' },
        { role: 'user', content: 'سلام! چطوری می‌توانم از API استفاده کنم؟' }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error('Error:', error);
  }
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
        "role": "system",
        "content": "شما یک دستیار هوشمند فارسی هستید."
      },
      {
        "role": "user",
        "content": "سلام! چطوری می‌توانم از API استفاده کنم؟"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }'
```

## پارامترهای مهم

### model
نام مدل مورد استفاده. برای لیست مدل‌های موجود به [مدل‌ها](/api-reference/models) مراجعه کنید.

### messages
آرایه‌ای از پیام‌ها که شامل:
- `role`: نقش پیام (`system`, `user`, `assistant`)
- `content`: محتوای پیام

### temperature
کنترل خلاقیت پاسخ (0.0 تا 2.0). مقدار بالاتر = خلاقانه‌تر

### max_tokens
حداکثر تعداد توکن‌های تولید شده

## پردازش پاسخ

### Python

```python
response = client.chat.completions.create(...)

# محتوای پاسخ
content = response.choices[0].message.content

# اطلاعات استفاده
usage = response.usage
print(f"توکن‌های استفاده شده: {usage.total_tokens}")
```

### JavaScript

```javascript
const response = await client.chat.completions.create(...);

// محتوای پاسخ
const content = response.choices[0].message.content;

// اطلاعات استفاده
const usage = response.usage;
console.log(`توکن‌های استفاده شده: ${usage.total_tokens}`);
```

## مدیریت خطا

```python
from hamiran import HamIran, APIError

client = HamIran(api_key="YOUR_API_KEY")

try:
    response = client.chat.completions.create(...)
except APIError as e:
    print(f"خطای API: {e.status_code}: {e.message}")
except Exception as e:
    print(f"خطای دیگر: {e}")
```

## مثال‌های بیشتر

برای مثال‌های پیشرفته‌تر به بخش [مثال‌ها](/examples) مراجعه کنید.

