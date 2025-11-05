# JavaScript/Node.js SDK

راهنمای استفاده از JavaScript SDK برای API هوش مصنوعی ایران.

## نصب

```bash
npm install hamiran
```

یا با yarn:

```bash
yarn add hamiran
```

## شروع سریع

```javascript
const { HamIran } = require('hamiran');

// ایجاد کلاینت
const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

// ارسال درخواست
async function main() {
  const response = await client.chat.completions.create({
    model: 'hamiran-chat',
    messages: [
      { role: 'user', content: 'سلام!' }
    ]
  });

  console.log(response.choices[0].message.content);
}

main();
```

## ES Modules

```javascript
import { HamIran } from 'hamiran';

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});
```

## پیکربندی

### استفاده از متغیر محیطی

```bash
export HAMIRAN_API_KEY='YOUR_API_KEY'
```

```javascript
const client = new HamIran(); // به صورت خودکار از متغیر محیطی استفاده می‌کند
```

### تنظیمات پیشرفته

```javascript
const client = new HamIran({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ham-iran.ir/api/v1',
  timeout: 30000,
  maxRetries: 3,
  organization: 'org-XXXXXXXXXXXX'
});
```

## Chat Completions

```javascript
const response = await client.chat.completions.create({
  model: 'hamiran-chat',
  messages: [
    { role: 'system', content: 'شما یک دستیار هوشمند هستید.' },
    { role: 'user', content: 'سلام!' }
  ],
  temperature: 0.7,
  max_tokens: 500
});

console.log(response.choices[0].message.content);
```

### Stream

```javascript
const stream = await client.chat.completions.create({
  model: 'hamiran-chat',
  messages: [{ role: 'user', content: 'داستان بنویس' }],
  stream: true
});

for await (const chunk of stream) {
  if (chunk.choices[0]?.delta?.content) {
    process.stdout.write(chunk.choices[0].delta.content);
  }
}
```

## Completions

```javascript
const response = await client.completions.create({
  model: 'hamiran-chat',
  prompt: 'پایتون یک زبان',
  max_tokens: 100
});

console.log(response.choices[0].text);
```

## Embeddings

```javascript
const response = await client.embeddings.create({
  model: 'hamiran-embedding',
  input: 'متن نمونه'
});

const embedding = response.data[0].embedding;
console.log(`ابعاد: ${embedding.length}`);
```

### چندین متن

```javascript
const response = await client.embeddings.create({
  model: 'hamiran-embedding',
  input: ['متن 1', 'متن 2', 'متن 3']
});

response.data.forEach((item, index) => {
  console.log(`متن ${index + 1}: ${item.embedding.length} بعد`);
});
```

## Images

### تولید تصویر

```javascript
const response = await client.images.generate({
  model: 'hamiran-image',
  prompt: 'یک گربه نارنجی',
  n: 1,
  size: '1024x1024'
});

console.log(response.data[0].url);
```

### ویرایش تصویر

```javascript
const fs = require('fs');

const image = fs.createReadStream('image.png');
const mask = fs.createReadStream('mask.png');

const response = await client.images.edit({
  model: 'hamiran-image',
  image: image,
  mask: mask,
  prompt: 'اضافه کردن گل',
  n: 1
});

console.log(response.data[0].url);
```

## Models

### لیست مدل‌ها

```javascript
const models = await client.models.list();
models.data.forEach(model => {
  console.log(model.id);
});
```

### دریافت اطلاعات یک مدل

```javascript
const model = await client.models.retrieve('hamiran-chat');
console.log(model);
```

## مدیریت خطا

```javascript
const { HamIran, APIError, RateLimitError } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

try {
  const response = await client.chat.completions.create(...);
} catch (error) {
  if (error instanceof RateLimitError) {
    console.error('محدودیت نرخ');
  } else if (error instanceof APIError) {
    console.error(`خطا: ${error.message}`);
  } else {
    console.error('خطای ناشناخته:', error);
  }
}
```

## مثال‌های کاربردی

### دستیار چت

```javascript
class ChatAssistant {
  constructor(apiKey) {
    this.client = new HamIran({ apiKey });
    this.messages = [
      { role: 'system', content: 'شما یک دستیار مفید هستید.' }
    ];
  }

  async chat(userMessage) {
    this.messages.push({ role: 'user', content: userMessage });

    const response = await this.client.chat.completions.create({
      model: 'hamiran-chat',
      messages: this.messages
    });

    const assistantMessage = response.choices[0].message.content;
    this.messages.push({ role: 'assistant', content: assistantMessage });

    return assistantMessage;
  }
}

// استفاده
const assistant = new ChatAssistant('YOUR_API_KEY');
const response = await assistant.chat('سلام!');
console.log(response);
```

### جستجوی معنایی

```javascript
function cosineSimilarity(vecA, vecB) {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

async function semanticSearch(query, documents) {
  const client = new HamIran({ apiKey: 'YOUR_API_KEY' });

  // ایجاد embedding برای query
  const queryEmb = await client.embeddings.create({
    model: 'hamiran-embedding',
    input: query
  });
  const queryVector = queryEmb.data[0].embedding;

  // ایجاد embedding برای documents
  const docEmbs = await Promise.all(
    documents.map(doc =>
      client.embeddings.create({
        model: 'hamiran-embedding',
        input: doc
      })
    )
  );

  // محاسبه شباهت
  const similarities = docEmbs.map((emb, index) => ({
    document: documents[index],
    similarity: cosineSimilarity(queryVector, emb.data[0].embedding)
  }));

  // مرتب‌سازی
  return similarities.sort((a, b) => b.similarity - a.similarity);
}
```

### Express.js Middleware

```javascript
const express = require('express');
const { HamIran } = require('hamiran');

const app = express();
const client = new HamIran({ apiKey: process.env.HAMIRAN_API_KEY });

app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const response = await client.chat.completions.create({
      model: 'hamiran-chat',
      messages: [
        { role: 'system', content: 'شما یک دستیار هستید.' },
        { role: 'user', content: message }
      ]
    });

    res.json({
      response: response.choices[0].message.content
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('سرور در حال اجرا است...');
});
```

## TypeScript

SDK از TypeScript پشتیبانی می‌کند:

```typescript
import { HamIran, ChatCompletion } from 'hamiran';

const client = new HamIran({
  apiKey: process.env.HAMIRAN_API_KEY!
});

async function getChatCompletion(
  messages: Array<{ role: string; content: string }>
): Promise<ChatCompletion> {
  return await client.chat.completions.create({
    model: 'hamiran-chat',
    messages
  });
}
```

## منابع

- [مستندات کامل](https://github.com/ham-iran/hamiran-js)
- [مثال‌های بیشتر](https://github.com/ham-iran/hamiran-js/tree/main/examples)
- [گزارش مشکل](https://github.com/ham-iran/hamiran-js/issues)

