# Completions API

API Completions برای تکمیل متن استفاده می‌شود.

## Endpoint

```
POST https://ham-iran.ir/api/v1/completions
```

## درخواست

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

response = client.completions.create(
    model="hamiran-chat",
    prompt="پایتون یک زبان برنامه‌نویسی",
    max_tokens=100
)
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

const response = await client.completions.create({
  model: 'hamiran-chat',
  prompt: 'پایتون یک زبان برنامه‌نویسی',
  max_tokens: 100
});
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "prompt": "پایتون یک زبان برنامه‌نویسی",
    "max_tokens": 100
  }'
```

## پارامترها

### مورد نیاز

| پارامتر | نوع | توضیحات |
|---------|-----|---------|
| `model` | string | نام مدل |
| `prompt` | string/array | متن ورودی برای تکمیل |

### اختیاری

| پارامتر | نوع | پیش‌فرض | توضیحات |
|---------|-----|---------|---------|
| `suffix` | string | null | متن اضافه شده بعد از تکمیل |
| `max_tokens` | integer | 16 | حداکثر توکن‌های تولید شده |
| `temperature` | number | 1.0 | خلاقیت (0.0 تا 2.0) |
| `top_p` | number | 1.0 | نمونه‌گیری nucleus |
| `n` | integer | 1 | تعداد تکمیل‌های تولید شده |
| `stream` | boolean | false | پاسخ stream |
| `logprobs` | integer | null | تعداد logprobs برمی‌گرداند |
| `echo` | boolean | false | echo کردن prompt در پاسخ |
| `stop` | array | null | دنباله‌های توقف |
| `presence_penalty` | number | 0.0 | جریمه حضور |
| `frequency_penalty` | number | 0.0 | جریمه تکرار |
| `best_of` | integer | 1 | تعداد نمونه‌های تولید شده |
| `user` | string | null | شناسه کاربر |

## پاسخ

```json
{
  "id": "cmpl-123",
  "object": "text_completion",
  "created": 1677652288,
  "model": "hamiran-chat",
  "choices": [
    {
      "text": " که برای برنامه‌نویسی همه‌منظوره استفاده می‌شود.",
      "index": 0,
      "logprobs": null,
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 5,
    "completion_tokens": 12,
    "total_tokens": 17
  }
}
```

## مثال‌ها

### تکمیل متن ساده

```python
response = client.completions.create(
    model="hamiran-chat",
    prompt="هوش مصنوعی",
    max_tokens=50
)

print(response.choices[0].text)
```

### چندین تکمیل

```python
response = client.completions.create(
    model="hamiran-chat",
    prompt="یک عنوان برای مقاله",
    n=3,  # 3 تکمیل مختلف
    max_tokens=20
)

for choice in response.choices:
    print(choice.text)
```

### با Stop Sequence

```python
response = client.completions.create(
    model="hamiran-chat",
    prompt="لیست میوه‌ها:",
    stop=["\n\n", "###"],  # توقف در این دنباله‌ها
    max_tokens=100
)
```

## تفاوت با Chat Completions

- **Completions**: برای تکمیل متن ساده
- **Chat Completions**: برای مکالمه با نقش‌های مختلف (system, user, assistant)

برای اکثر کاربردها، **Chat Completions** توصیه می‌شود.

