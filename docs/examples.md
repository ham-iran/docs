# مثال‌ها

مجموعه‌ای از مثال‌های کاربردی استفاده از API هوش مصنوعی ایران.

## دستیار چت

### Python

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

messages = [
    {"role": "system", "content": "شما یک دستیار مفید و دوستانه هستید."}
]

while True:
    user_input = input("\nشما: ")
    if user_input.lower() in ['خروج', 'exit', 'quit']:
        break
    
    messages.append({"role": "user", "content": user_input})
    
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=messages,
        temperature=0.7
    )
    
    assistant_message = response.choices[0].message.content
    messages.append({"role": "assistant", "content": assistant_message})
    
    print(f"\nدستیار: {assistant_message}")
```

### JavaScript

```javascript
const readline = require('readline');
const { HamIran } = require('hamiran');

const client = new HamIran({ apiKey: 'YOUR_API_KEY' });
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const messages = [
  { role: 'system', content: 'شما یک دستیار مفید و دوستانه هستید.' }
];

async function chat() {
  rl.question('\nشما: ', async (userInput) => {
    if (userInput.toLowerCase() === 'خروج') {
      rl.close();
      return;
    }

    messages.push({ role: 'user', content: userInput });

    const response = await client.chat.completions.create({
      model: 'hamiran-chat',
      messages: messages,
      temperature: 0.7
    });

    const assistantMessage = response.choices[0].message.content;
    messages.push({ role: 'assistant', content: assistantMessage });

    console.log(`\nدستیار: ${assistantMessage}`);
    chat();
  });
}

chat();
```

## ترجمه

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

def translate(text, target_lang="انگلیسی"):
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": f"شما یک مترجم حرفه‌ای هستید. متن را به {target_lang} ترجمه کنید."
            },
            {
                "role": "user",
                "content": text
            }
        ],
        temperature=0.3
    )
    
    return response.choices[0].message.content

# استفاده
translated = translate("سلام، چطوری؟")
print(translated)
```

## خلاصه‌سازی

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

def summarize(text, max_sentences=3):
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": f"متن زیر را در {max_sentences} جمله خلاصه کن."
            },
            {
                "role": "user",
                "content": text
            }
        ],
        temperature=0.5,
        max_tokens=200
    )
    
    return response.choices[0].message.content

# استفاده
long_text = "..."  # متن طولانی
summary = summarize(long_text)
print(summary)
```

## تحلیل احساسات

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

def analyze_sentiment(text):
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": "شما یک تحلیل‌گر احساسات هستید. متن را تحلیل کن و یکی از این موارد را برگردان: مثبت، منفی، خنثی"
            },
            {
                "role": "user",
                "content": text
            }
        ],
        temperature=0.0
    )
    
    return response.choices[0].message.content

# استفاده
sentiment = analyze_sentiment("این محصول عالی است!")
print(sentiment)  # مثبت
```

## تولید کد

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

def generate_code(language, task):
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": f"شما یک برنامه‌نویس متخصص {language} هستید. کدهای تمیز و قابل نگهداری بنویسید."
            },
            {
                "role": "user",
                "content": task
            }
        ],
        temperature=0.3
    )
    
    return response.choices[0].message.content

# استفاده
code = generate_code("Python", "یک تابع برای محاسبه فاکتوریل بنویس")
print(code)
```

## جستجوی معنایی

```python
from hamiran import HamIran
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

client = HamIran(api_key="YOUR_API_KEY")

class SemanticSearch:
    def __init__(self):
        self.documents = []
        self.embeddings = []
    
    def add_document(self, text):
        self.documents.append(text)
        
        response = client.embeddings.create(
            model="hamiran-embedding",
            input=text
        )
        
        self.embeddings.append(response.data[0].embedding)
    
    def search(self, query, top_k=3):
        # ایجاد embedding برای query
        query_response = client.embeddings.create(
            model="hamiran-embedding",
            input=query
        )
        query_embedding = query_response.data[0].embedding
        
        # محاسبه شباهت
        similarities = [
            cosine_similarity([query_embedding], [emb])[0][0]
            for emb in self.embeddings
        ]
        
        # مرتب‌سازی
        top_indices = np.argsort(similarities)[-top_k:][::-1]
        
        return [
            {
                "document": self.documents[i],
                "similarity": float(similarities[i])
            }
            for i in top_indices
        ]

# استفاده
search = SemanticSearch()
search.add_document("پایتون یک زبان برنامه‌نویسی است")
search.add_document("جاوا یک زبان شی‌گرا است")
search.add_document("فوتبال یک ورزش محبوب است")

results = search.search("زبان برنامه‌نویسی")
for result in results:
    print(f"{result['similarity']:.4f}: {result['document']}")
```

## تولید محتوا

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

def generate_content(content_type, topic):
    prompts = {
        "مقاله": "مقاله‌ای درباره {topic} بنویس. مقاله باید شامل مقدمه، بدنه اصلی و نتیجه‌گیری باشد.",
        "بلاگ": "یک پست بلاگ جذاب درباره {topic} بنویس.",
        "داستان": "داستان کوتاهی درباره {topic} بنویس.",
        "شعر": "شعری درباره {topic} بنویس."
    }
    
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": "شما یک نویسنده خلاق و حرفه‌ای هستید."
            },
            {
                "role": "user",
                "content": prompts.get(content_type, prompts["مقاله"]).format(topic=topic)
            }
        ],
        temperature=0.8,
        max_tokens=1000
    )
    
    return response.choices[0].message.content

# استفاده
article = generate_content("مقاله", "هوش مصنوعی")
print(article)
```

## دستیار برنامه‌نویس

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")

class CodeAssistant:
    def __init__(self):
        self.messages = [
            {
                "role": "system",
                "content": """شما یک دستیار برنامه‌نویس هستید. شما:
- کدهای تمیز و قابل نگهداری می‌نویسید
- کامنت‌های مناسب اضافه می‌کنید
- بهترین روش‌ها را رعایت می‌کنید
- خطاها را مدیریت می‌کنید"""
            }
        ]
    
    def ask(self, question):
        self.messages.append({"role": "user", "content": question})
        
        response = client.chat.completions.create(
            model="hamiran-chat",
            messages=self.messages,
            temperature=0.3
        )
        
        answer = response.choices[0].message.content
        self.messages.append({"role": "assistant", "content": answer})
        
        return answer

# استفاده
assistant = CodeAssistant()
code = assistant.ask("یک کلاس Python برای مدیریت کاربران بنویس")
print(code)
```

## تبدیل گفتار به عمل

```python
from hamiran import HamIran
import json

client = HamIran(api_key="YOUR_API_KEY")

def parse_command(user_command):
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[
            {
                "role": "system",
                "content": """شما یک parser دستورات هستید. دستورات کاربر را به JSON تبدیل کن.
فرمت خروجی:
{
  "action": "نام عمل",
  "parameters": {...}
}"""
            },
            {
                "role": "user",
                "content": user_command
            }
        ],
        temperature=0.0,
        response_format={"type": "json_object"}
    )
    
    return json.loads(response.choices[0].message.content)

# استفاده
command = parse_command("ایمیل جدید برای علی بفرست با موضوع جلسه")
print(command)
# {"action": "send_email", "parameters": {"to": "علی", "subject": "جلسه"}}
```

## نکات

- همیشه کلید API را از متغیرهای محیطی بخوانید
- خطاها را مدیریت کنید
- از cache استفاده کنید برای درخواست‌های تکراری
- محدودیت‌های نرخ را در نظر بگیرید

