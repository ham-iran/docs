# Embeddings API

API Embeddings متن را به بردارهای عددی تبدیل می‌کند که می‌توانند برای جستجو، خوشه‌بندی و توصیه استفاده شوند.

## Endpoint

```
POST https://ham-iran.ir/api/v1/embeddings
```

## درخواست

### Python

```python
from hamiran import HamIran
import numpy as np

client = HamIran(api_key="YOUR_API_KEY")

response = client.embeddings.create(
    model="hamiran-embedding",
    input="متن نمونه برای تبدیل به embedding"
)

# دسترسی به embedding
embedding = response.data[0].embedding
print(f"ابعاد: {len(embedding)}")
```

### JavaScript

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

const response = await client.embeddings.create({
  model: 'hamiran-embedding',
  input: 'متن نمونه برای تبدیل به embedding'
});

const embedding = response.data[0].embedding;
console.log(`ابعاد: ${embedding.length}`);
```

### cURL

```bash
curl https://ham-iran.ir/api/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "hamiran-embedding",
    "input": "متن نمونه برای تبدیل به embedding"
  }'
```

## پارامترها

### مورد نیاز

| پارامتر | نوع | توضیحات |
|---------|-----|---------|
| `model` | string | نام مدل (مثلاً `hamiran-embedding`) |
| `input` | string/array | متن یا آرایه متون برای تبدیل |

### اختیاری

| پارامتر | نوع | پیش‌فرض | توضیحات |
|---------|-----|---------|---------|
| `user` | string | null | شناسه کاربر |

## پاسخ

```json
{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "embedding": [
        0.018990106880664825,
        -0.0073809814639389515,
        ...
      ],
      "index": 0
    }
  ],
  "model": "hamiran-embedding",
  "usage": {
    "prompt_tokens": 8,
    "total_tokens": 8
  }
}
```

## مثال‌ها

### Embedding یک متن

```python
response = client.embeddings.create(
    model="hamiran-embedding",
    input="هوش مصنوعی ایران"
)

embedding = response.data[0].embedding
print(f"ابعاد embedding: {len(embedding)}")
```

### Embedding چندین متن

```python
texts = [
    "هوش مصنوعی",
    "یادگیری ماشین",
    "پردازش زبان طبیعی"
]

response = client.embeddings.create(
    model="hamiran-embedding",
    input=texts
)

for i, item in enumerate(response.data):
    print(f"متن {i+1}: {len(item.embedding)} بعد")
```

### محاسبه شباهت

```python
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# Embedding دو متن
text1 = "هوش مصنوعی"
text2 = "یادگیری ماشین"

emb1 = client.embeddings.create(
    model="hamiran-embedding",
    input=text1
).data[0].embedding

emb2 = client.embeddings.create(
    model="hamiran-embedding",
    input=text2
).data[0].embedding

# محاسبه شباهت cosine
similarity = cosine_similarity([emb1], [emb2])[0][0]
print(f"شباهت: {similarity:.4f}")
```

### جستجوی معنایی

```python
# پایگاه داده متن‌ها
documents = [
    "پایتون یک زبان برنامه‌نویسی است",
    "جاوا یک زبان برنامه‌نویسی شی‌گرا است",
    "فوتبال یک ورزش محبوب است"
]

# ایجاد embedding برای همه متن‌ها
doc_embeddings = []
for doc in documents:
    emb = client.embeddings.create(
        model="hamiran-embedding",
        input=doc
    ).data[0].embedding
    doc_embeddings.append(emb)

# جستجو
query = "زبان برنامه‌نویسی"
query_emb = client.embeddings.create(
    model="hamiran-embedding",
    input=query
).data[0].embedding

# پیدا کردن بیشترین شباهت
similarities = [
    cosine_similarity([query_emb], [doc_emb])[0][0]
    for doc_emb in doc_embeddings
]

best_match_idx = np.argmax(similarities)
print(f"بهترین تطابق: {documents[best_match_idx]}")
```

## کاربردها

- **جستجوی معنایی**: پیدا کردن متن‌های مشابه
- **خوشه‌بندی**: گروه‌بندی متن‌های مشابه
- **توصیه**: پیشنهاد محتوای مشابه
- **طبقه‌بندی**: استفاده در مدل‌های طبقه‌بندی
- **تحلیل احساسات**: تحلیل متن با استفاده از embedding

## ابعاد

مدل `hamiran-embedding` embedding های 1536 بعدی تولید می‌کند.

