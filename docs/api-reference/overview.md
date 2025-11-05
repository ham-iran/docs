# مرور کلی API

API هوش مصنوعی ایران یک RESTful API است که از HTTP requests و JSON responses استفاده می‌کند.

## Base URL

```
https://ham-iran.ir/api/v1
```

## احراز هویت

تمام درخواست‌ها نیاز به احراز هویت دارند. کلید API خود را در هدر `Authorization` ارسال کنید:

```
Authorization: Bearer YOUR_API_KEY
```

## مدل‌ها

API از مدل‌های مختلفی پشتیبانی می‌کند:

- **hamiran-chat**: مدل چت عمومی (پیشنهادی)
- **hamiran-chat-pro**: مدل چت پیشرفته
- **hamiran-embedding**: مدل embedding
- **hamiran-image**: مدل تولید تصویر

برای جزئیات بیشتر به [مدل‌ها](/api-reference/models) مراجعه کنید.

## Endpoint های اصلی

### Chat Completions
ایجاد پاسخ‌های مکالمه‌ای

```
POST /chat/completions
```

### Completions
تکمیل متن

```
POST /completions
```

### Embeddings
ایجاد embedding برای متن

```
POST /embeddings
```

### Images
تولید یا ویرایش تصویر

```
POST /images/generations
POST /images/edits
```

## فرمت درخواست

تمام درخواست‌ها باید به صورت JSON و با هدر `Content-Type: application/json` ارسال شوند:

```bash
curl https://ham-iran.ir/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-chat",
    "messages": [...]
  }'
```

## فرمت پاسخ

پاسخ‌ها به صورت JSON برمی‌گردند:

```json
{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "hamiran-chat",
  "choices": [...],
  "usage": {...}
}
```

## کدهای وضعیت HTTP

- `200` - موفق
- `400` - درخواست نامعتبر
- `401` - احراز هویت نامعتبر
- `403` - دسترسی غیرمجاز
- `404` - پیدا نشد
- `429` - محدودیت نرخ
- `500` - خطای سرور

## محدودیت نرخ

API دارای محدودیت نرخ است. برای جزئیات بیشتر به [محدودیت‌های نرخ](/guides/rate-limits) مراجقه کنید.

## خطاها

در صورت بروز خطا، پاسخ به صورت زیر خواهد بود:

```json
{
  "error": {
    "message": "خطای توضیحی",
    "type": "invalid_request_error",
    "param": null,
    "code": null
  }
}
```

## پشتیبانی از زبان فارسی

API به طور کامل از زبان فارسی و کاراکترهای فارسی پشتیبانی می‌کند. تمام endpoint ها می‌توانند متن فارسی را دریافت و پردازش کنند.

