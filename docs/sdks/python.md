# Python SDK

راهنمای استفاده از Python SDK برای API هوش مصنوعی ایران.

## نصب

```bash
pip install hamiran
```

یا از source:

```bash
git clone https://github.com/hamiran/hamiran-python.git
cd hamiran-python
pip install -e .
```

## شروع سریع

```python
from hamiran import HamIran

# ایجاد کلاینت
client = HamIran(api_key="YOUR_API_KEY")

# ارسال درخواست
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[
        {"role": "user", "content": "سلام!"}
    ]
)

print(response.choices[0].message.content)
```

## پیکربندی

### استفاده از متغیر محیطی

```bash
export HAMIRAN_API_KEY='YOUR_API_KEY'
```

```python
from hamiran import HamIran

# به صورت خودکار از متغیر محیطی استفاده می‌کند
client = HamIran()
```

### تنظیمات پیشرفته

```python
from hamiran import HamIran

client = HamIran(
    api_key="YOUR_API_KEY",
    base_url="https://ham-iran.ir/api/v1",
    timeout=30.0,
    max_retries=3,
    organization="org-XXXXXXXXXXXX"
)
```

## Chat Completions

```python
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[
        {"role": "system", "content": "شما یک دستیار هوشمند هستید."},
        {"role": "user", "content": "سلام!"}
    ],
    temperature=0.7,
    max_tokens=500
)

# دسترسی به پاسخ
content = response.choices[0].message.content
print(content)
```

### Stream

```python
stream = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "داستان بنویس"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

## Completions

```python
response = client.completions.create(
    model="hamiran-chat",
    prompt="پایتون یک زبان",
    max_tokens=100
)

print(response.choices[0].text)
```

## Embeddings

```python
response = client.embeddings.create(
    model="hamiran-embedding",
    input="متن نمونه"
)

embedding = response.data[0].embedding
print(f"ابعاد: {len(embedding)}")
```

### چندین متن

```python
response = client.embeddings.create(
    model="hamiran-embedding",
    input=["متن 1", "متن 2", "متن 3"]
)

for item in response.data:
    print(f"Embedding: {len(item.embedding)} بعد")
```

## Images

### تولید تصویر

```python
response = client.images.generate(
    model="hamiran-image",
    prompt="یک گربه نارنجی",
    n=1,
    size="1024x1024"
)

image_url = response.data[0].url
print(f"تصویر: {image_url}")
```

### ویرایش تصویر

```python
with open("image.png", "rb") as image_file, \
     open("mask.png", "rb") as mask_file:
    
    response = client.images.edit(
        model="hamiran-image",
        image=image_file,
        mask=mask_file,
        prompt="اضافه کردن گل",
        n=1
    )
    
    print(response.data[0].url)
```

## Models

### لیست مدل‌ها

```python
models = client.models.list()
for model in models.data:
    print(model.id)
```

### دریافت اطلاعات یک مدل

```python
model = client.models.retrieve("hamiran-chat")
print(model)
```

## مدیریت خطا

```python
from hamiran import HamIran, APIError, RateLimitError

client = HamIran(api_key="YOUR_API_KEY")

try:
    response = client.chat.completions.create(...)
except RateLimitError as e:
    print("محدودیت نرخ")
except APIError as e:
    print(f"خطا: {e.message}")
```

## Async Support

```python
import asyncio
from hamiran import AsyncHamIran

async def main():
    client = AsyncHamIran(api_key="YOUR_API_KEY")
    
    response = await client.chat.completions.create(
        model="hamiran-chat",
        messages=[{"role": "user", "content": "سلام"}]
    )
    
    print(response.choices[0].message.content)

asyncio.run(main())
```

## Type Hints

SDK از type hints پشتیبانی می‌کند:

```python
from hamiran import HamIran
from hamiran.types import ChatCompletion

client = HamIran(api_key="YOUR_API_KEY")

def process_response(response: ChatCompletion) -> str:
    return response.choices[0].message.content
```

## مثال‌های کاربردی

### دستیار چت

```python
class ChatAssistant:
    def __init__(self, api_key):
        self.client = HamIran(api_key=api_key)
        self.messages = [
            {"role": "system", "content": "شما یک دستیار مفید هستید."}
        ]
    
    def chat(self, user_message):
        self.messages.append({"role": "user", "content": user_message})
        
        response = self.client.chat.completions.create(
            model="hamiran-chat",
            messages=self.messages
        )
        
        assistant_message = response.choices[0].message.content
        self.messages.append({"role": "assistant", "content": assistant_message})
        
        return assistant_message

# استفاده
assistant = ChatAssistant("YOUR_API_KEY")
response = assistant.chat("سلام!")
print(response)
```

### جستجوی معنایی

```python
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

def semantic_search(query, documents):
    client = HamIran(api_key="YOUR_API_KEY")
    
    # ایجاد embedding برای query
    query_emb = client.embeddings.create(
        model="hamiran-embedding",
        input=query
    ).data[0].embedding
    
    # ایجاد embedding برای documents
    doc_embs = []
    for doc in documents:
        emb = client.embeddings.create(
            model="hamiran-embedding",
            input=doc
        ).data[0].embedding
        doc_embs.append(emb)
    
    # محاسبه شباهت
    similarities = [
        cosine_similarity([query_emb], [doc_emb])[0][0]
        for doc_emb in doc_embs
    ]
    
    # مرتب‌سازی
    sorted_indices = np.argsort(similarities)[::-1]
    
    return [(documents[i], similarities[i]) for i in sorted_indices]
```

## منابع

- [مستندات کامل](https://github.com/ham-iran/hamiran-python)
- [مثال‌های بیشتر](https://github.com/ham-iran/hamiran-python/tree/main/examples)
- [گزارش مشکل](https://github.com/ham-iran/hamiran-python/issues)

