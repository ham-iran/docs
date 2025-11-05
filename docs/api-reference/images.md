# Images API

API Images برای تولید و ویرایش تصاویر استفاده می‌شود.

## Endpoint

### تولید تصویر
```
POST https://ham-iran.ir/api/v1/images/generations
```

### ویرایش تصویر
```
POST https://ham-iran.ir/api/v1/images/edits
```

## تولید تصویر

تبدیل متن به تصویر (text-to-image).

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

response = client.images.generate(
    model="hamiran-image",
    prompt="یک گربه نارنجی در حال بازی با یک توپ",
    n=1,
    size="1024x1024"
)

image_url = response.data[0].url
print(f"تصویر تولید شده: {image_url}")
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

const response = await client.images.generate({
  model: 'hamiran-image',
  prompt: 'یک گربه نارنجی در حال بازی با یک توپ',
  n: 1,
  size: '1024x1024'
});

console.log('تصویر تولید شده:', response.data[0].url);
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-image",
    "prompt": "یک گربه نارنجی در حال بازی با یک توپ",
    "n": 1,
    "size": "1024x1024"
  }'
```

## پارامترهای تولید تصویر

| پارامتر | نوع | پیش‌فرض | توضیحات |
|---------|-----|---------|---------|
| `model` | string | مورد نیاز | نام مدل (`hamiran-image`) |
| `prompt` | string | مورد نیاز | توضیحات تصویر مورد نظر |
| `n` | integer | 1 | تعداد تصاویر تولید شده |
| `size` | string | "1024x1024" | اندازه تصویر |
| `response_format` | string | "url" | فرمت پاسخ (`url` یا `b64_json`) |
| `user` | string | null | شناسه کاربر |

### اندازه‌های پشتیبانی شده

- `256x256`
- `512x512`
- `1024x1024`

## پاسخ

```json
{
  "created": 1677652288,
  "data": [
    {
      "url": "https://ham-iran.ir/api/v1/files/img-123",
      "b64_json": null
    }
  ]
}
```

## مثال‌ها

### تولید یک تصویر

```python
response = client.images.generate(
    model="hamiran-image",
    prompt="یک منظره کوهستانی در طلوع خورشید با رنگ‌های طلایی و نارنجی",
    size="1024x1024"
)

print(response.data[0].url)
```

### تولید چند تصویر

```python
response = client.images.generate(
    model="hamiran-image",
    prompt="یک گربه بامزه",
    n=3,  # 3 تصویر مختلف
    size="512x512"
)

for i, image in enumerate(response.data):
    print(f"تصویر {i+1}: {image.url}")
```

### دریافت تصویر به صورت Base64

```python
response = client.images.generate(
    model="hamiran-image",
    prompt="یک نقاشی انتزاعی",
    response_format="b64_json"
)

import base64
from PIL import Image
import io

# تبدیل base64 به تصویر
image_data = base64.b64decode(response.data[0].b64_json)
image = Image.open(io.BytesIO(image_data))
image.save("generated_image.png")
```

## ویرایش تصویر

ویرایش یک تصویر موجود با استفاده از ماسک.

### Python

```python
import os

# ارسال تصویر و ماسک
with open("image.png", "rb") as image_file, \
     open("mask.png", "rb") as mask_file:
    
    response = client.images.edit(
        model="hamiran-image",
        image=image_file,
        mask=mask_file,
        prompt="اضافه کردن یک گل در گوشه",
        n=1,
        size="1024x1024"
    )

print(response.data[0].url)
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/images/edits \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "image=@image.png" \
  -F "mask=@mask.png" \
  -F "prompt=اضافه کردن یک گل در گوشه" \
  -F "n=1" \
  -F "size=1024x1024"
```

## نکات مهم

- **Prompt بهتر = تصویر بهتر**: توضیحات دقیق و واضح برای نتایج بهتر
- **اندازه تصویر**: تصاویر بزرگتر زمان بیشتری نیاز دارند
- **محدودیت نرخ**: API محدودیت نرخ دارد
- **فرمت‌های پشتیبانی شده**: PNG, JPEG برای تصاویر ورودی

## بهترین روش‌ها

1. از prompt های دقیق و واضح استفاده کنید
2. برای تصاویر با کیفیت بالا از اندازه 1024x1024 استفاده کنید
3. برای تولید سریع‌تر از اندازه 512x512 استفاده کنید
4. prompt های فارسی به خوبی پشتیبانی می‌شوند

