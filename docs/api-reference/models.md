# مدل‌ها

API هوش مصنوعی ایران از مدل‌های مختلفی پشتیبانی می‌کند. هر مدل برای کاربرد خاصی بهینه شده است.

## لیست مدل‌ها

### Chat Models

#### hamiran-chat
مدل چت عمومی که برای اکثر کاربردهای مکالمه مناسب است.

- **قدرت**: متوسط
- **سرعت**: سریع
- **قیمت**: پایین
- **استفاده**: مکالمات عمومی، پاسخ‌دهی به سوالات

#### hamiran-chat-pro
مدل چت پیشرفته با قابلیت‌های بیشتر.

- **قدرت**: بالا
- **سرعت**: متوسط
- **قیمت**: متوسط
- **استفاده**: کارهای پیچیده‌تر، تحلیل عمیق

### Embedding Models

#### hamiran-embedding
مدل embedding برای تبدیل متن به بردارهای عددی.

- **استفاده**: جستجوی معنایی، خوشه‌بندی، توصیه
- **ابعاد**: 1536

### Image Models

#### hamiran-image
مدل تولید تصویر از متن.

- **استفاده**: تولید تصویر از متن (text-to-image)
- **فرمت**: PNG, JPEG

## دریافت لیست مدل‌ها

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

models = client.models.list()
for model in models.data:
    print(model.id)
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

async function main() {
  const models = await client.models.list();
  models.data.forEach(model => {
    console.log(model.id);
  });
}

main();
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## دریافت اطلاعات یک مدل

### Python

```python
model = client.models.retrieve("hamiran-chat")
print(model)
```

### JavaScript

```javascript
const model = await client.models.retrieve('hamiran-chat');
console.log(model);
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/models/hamiran-chat \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## پاسخ API

```json
{
  "object": "list",
  "data": [
    {
      "id": "hamiran-chat",
      "object": "model",
      "created": 1677610602,
      "owned_by": "hamiran",
      "permission": [...],
      "root": "hamiran-chat",
      "parent": null
    },
    ...
  ]
}
```

## انتخاب مدل مناسب

| کاربرد | مدل پیشنهادی |
|--------|--------------|
| چت عمومی | `hamiran-chat` |
| کارهای پیچیده | `hamiran-chat-pro` |
| Embedding | `hamiran-embedding` |
| تولید تصویر | `hamiran-image` |

## محدودیت‌ها

- هر مدل ممکن است محدودیت‌های خاص خود را داشته باشد
- برای اطلاع از محدودیت‌های هر مدل به مستندات آن مدل مراجعه کنید
- محدودیت‌های نرخ ممکن است برای مدل‌های مختلف متفاوت باشد

