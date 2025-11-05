# cURL

راهنمای استفاده از cURL برای ارسال درخواست‌های مستقیم به API هوش مصنوعی ایران.

## پیش‌نیازها

cURL به صورت پیش‌فرض در اکثر سیستم‌عامل‌ها نصب است. برای بررسی:

```bash
curl --version
```

## احراز هویت

کلید API را در هدر `Authorization` ارسال کنید:

```bash
curl https://ham-iran.ir/api/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## Chat Completions

### درخواست پایه

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [
      {
        "role": "user",
        "content": "سلام!"
      }
    ]
  }'
```

### با پارامترهای بیشتر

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
        "content": "داستان کوتاهی بنویس"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }'
```

### با Stream

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [
      {
        "role": "user",
        "content": "داستان بنویس"
      }
    ],
    "stream": true
  }'
```

## Completions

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

## Embeddings

### یک متن

```bash
curl https://ham-iran.ir/api/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-embedding",
    "input": "متن نمونه"
  }'
```

### چندین متن

```bash
curl https://ham-iran.ir/api/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-embedding",
    "input": ["متن 1", "متن 2", "متن 3"]
  }'
```

## Images

### تولید تصویر

```bash
curl https://ham-iran.ir/api/v1/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-image",
    "prompt": "یک گربه نارنجی",
    "n": 1,
    "size": "1024x1024"
  }'
```

### ویرایش تصویر

```bash
curl https://ham-iran.ir/api/v1/images/edits \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "image=@image.png" \
  -F "mask=@mask.png" \
  -F "prompt=اضافه کردن گل" \
  -F "n=1" \
  -F "size=1024x1024"
```

## Models

### لیست مدل‌ها

```bash
curl https://ham-iran.ir/api/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### دریافت اطلاعات یک مدل

```bash
curl https://ham-iran.ir/api/v1/models/hamiran-chat \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## استفاده از فایل JSON

برای درخواست‌های پیچیده، می‌توانید از فایل JSON استفاده کنید:

**request.json:**
```json
{
  "model": "hamiran-chat",
  "messages": [
    {
      "role": "user",
      "content": "سلام!"
    }
  ]
}
```

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d @request.json
```

## فرمت‌بندی پاسخ

برای پاسخ‌های خواناتر:

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [{"role": "user", "content": "سلام"}]
  }' | python -m json.tool
```

یا با jq:

```bash
curl ... | jq .
```

## ذخیره پاسخ

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [{"role": "user", "content": "سلام"}]
  }' > response.json
```

## مدیریت خطا

cURL کدهای وضعیت HTTP را برمی‌گرداند:

```bash
curl -w "\nHTTP Status: %{http_code}\n" \
  https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [{"role": "user", "content": "سلام"}]
  }'
```

## مثال‌های پیشرفته

### استفاده از متغیر

```bash
API_KEY="YOUR_API_KEY"
MODEL="hamiran-chat"

curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d "{
    \"model\": \"$MODEL\",
    \"messages\": [
      {
        \"role\": \"user\",
        \"content\": \"سلام!\"
      }
    ]
  }"
```

### Script Bash

```bash
#!/bin/bash

API_KEY="YOUR_API_KEY"
PROMPT="$1"

if [ -z "$PROMPT" ]; then
  echo "لطفاً یک prompt وارد کنید"
  exit 1
fi

curl -s https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d "{
    \"model\": \"hamiran-chat\",
    \"messages\": [
      {
        \"role\": \"user\",
        \"content\": \"$PROMPT\"
      }
    ]
  }" | python -m json.tool | grep -A 1 '"content"' | tail -1
```

استفاده:
```bash
chmod +x chat.sh
./chat.sh "سلام!"
```

## نکات مهم

1. **همیشه کلید API را امن نگه دارید**
2. **از فایل‌های JSON برای درخواست‌های پیچیده استفاده کنید**
3. **پاسخ‌ها را فرمت کنید برای خوانایی بهتر**
4. **کدهای وضعیت HTTP را بررسی کنید**

## مقایسه با SDK

در حالی که cURL برای تست سریع مفید است، برای استفاده در برنامه‌ها، SDK های Python یا JavaScript توصیه می‌شوند چرا که:
- مدیریت خطا راحت‌تر است
- Type safety دارند
- Retry logic دارند
- استفاده آسان‌تر است

