# محدودیت‌های نرخ

API هوش مصنوعی ایران محدودیت‌های نرخی دارد تا استفاده منصفانه از منابع را تضمین کند.

## محدودیت‌های پیش‌فرض

### Tier رایگان

- **RPM** (Requests Per Minute): 60
- **TPM** (Tokens Per Minute): 40,000
- **RPD** (Requests Per Day): 200

### Tier پرداخت

- **RPM**: 3,500
- **TPM**: 90,000
- **RPD**: نامحدود

## مدیریت محدودیت‌های نرخ

### بررسی Headers پاسخ

API محدودیت‌های نرخ را در headers پاسخ برمی‌گرداند:

```
x-ratelimit-limit-requests: 60
x-ratelimit-remaining-requests: 59
x-ratelimit-reset-requests: 1677652288
```

### Python

```python
import time
from hamiran import HamIran, RateLimitError

client = HamIran(api_key="YOUR_API_KEY")

def make_request_with_rate_limit():
    max_retries = 5
    
    for attempt in range(max_retries):
        try:
            response = client.chat.completions.create(...)
            
            # بررسی headers
            remaining = response.headers.get('x-ratelimit-remaining-requests')
            reset_time = response.headers.get('x-ratelimit-reset-requests')
            
            print(f"درخواست‌های باقی‌مانده: {remaining}")
            
            return response
            
        except RateLimitError as e:
            # بررسی زمان reset
            reset_time = e.response.headers.get('x-ratelimit-reset-requests')
            if reset_time:
                wait_time = int(reset_time) - int(time.time())
                if wait_time > 0:
                    print(f"صبر {wait_time} ثانیه تا reset...")
                    time.sleep(wait_time + 1)
            else:
                time.sleep(60)  # صبر پیش‌فرض
```

### JavaScript

```javascript
const { HamIran, RateLimitError } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

async function makeRequestWithRateLimit() {
  const maxRetries = 5;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await client.chat.completions.create(...);
      
      // بررسی headers
      const remaining = response.headers['x-ratelimit-remaining-requests'];
      const resetTime = response.headers['x-ratelimit-reset-requests'];
      
      console.log(`درخواست‌های باقی‌مانده: ${remaining}`);
      
      return response;
      
    } catch (error) {
      if (error instanceof RateLimitError) {
        const resetTime = error.response?.headers['x-ratelimit-reset-requests'];
        if (resetTime) {
          const waitTime = parseInt(resetTime) - Math.floor(Date.now() / 1000);
          if (waitTime > 0) {
            console.log(`صبر ${waitTime} ثانیه...`);
            await new Promise(resolve => setTimeout(resolve, (waitTime + 1) * 1000));
          }
        } else {
          await new Promise(resolve => setTimeout(resolve, 60000));
        }
      } else {
        throw error;
      }
    }
  }
}
```

## استراتژی‌های کاهش محدودیت

### 1. Exponential Backoff

```python
import time
import random

def exponential_backoff(attempt):
    base_delay = 1
    max_delay = 60
    delay = min(base_delay * (2 ** attempt) + random.uniform(0, 1), max_delay)
    return delay

for attempt in range(max_retries):
    try:
        response = client.chat.completions.create(...)
        break
    except RateLimitError:
        wait = exponential_backoff(attempt)
        time.sleep(wait)
```

### 2. Batch Processing

به جای ارسال درخواست‌های متعدد، درخواست‌ها را دسته‌ای کنید:

```python
def batch_requests(texts, batch_size=10):
    results = []
    
    for i in range(0, len(texts), batch_size):
        batch = texts[i:i+batch_size]
        
        # پردازش batch
        for text in batch:
            try:
                response = client.chat.completions.create(...)
                results.append(response)
                time.sleep(1)  # تاخیر بین درخواست‌ها
            except RateLimitError:
                time.sleep(60)
                # retry
                
    return results
```

### 3. Caching

برای کاهش درخواست‌های تکراری از cache استفاده کنید:

```python
from functools import lru_cache
import hashlib

cache = {}

def get_cached_response(prompt):
    # ایجاد hash از prompt
    prompt_hash = hashlib.md5(prompt.encode()).hexdigest()
    
    if prompt_hash in cache:
        return cache[prompt_hash]
    
    # درخواست به API
    response = client.chat.completions.create(...)
    cache[prompt_hash] = response
    
    return response
```

## مانیتورینگ استفاده

### Python

```python
class RateLimitMonitor:
    def __init__(self):
        self.requests_count = 0
        self.tokens_count = 0
        self.window_start = time.time()
        
    def check_rate_limit(self, response):
        self.requests_count += 1
        
        if response.usage:
            self.tokens_count += response.usage.total_tokens
        
        # بررسی محدودیت
        elapsed = time.time() - self.window_start
        
        if elapsed >= 60:  # reset window
            self.requests_count = 0
            self.tokens_count = 0
            self.window_start = time.time()
        
        # هشدار
        if self.requests_count >= 50:  # نزدیک به محدودیت
            print("⚠️ نزدیک به محدودیت نرخ!")
```

## افزایش محدودیت‌ها

برای افزایش محدودیت‌های نرخ:

1. به [پنل کاربری](https://ham-iran.ir/panel/) بروید
2. به بخش "Settings" > "API Limits" مراجعه کنید
3. tier مناسب را انتخاب کنید
4. یا با پشتیبانی تماس بگیرید

## نکات مهم

1. **همیشه RateLimitError را مدیریت کنید**
2. **از exponential backoff استفاده کنید**
3. **درخواست‌ها را بهینه کنید (کمتر = بهتر)**
4. **از cache استفاده کنید برای درخواست‌های تکراری**
5. **محدودیت‌ها را مانیتور کنید**

## مثال کامل

```python
import time
from hamiran import HamIran, RateLimitError

client = HamIran(api_key="YOUR_API_KEY")

def safe_api_call(func, *args, **kwargs):
    max_retries = 5
    base_delay = 1
    
    for attempt in range(max_retries):
        try:
            return func(*args, **kwargs)
        except RateLimitError as e:
            if attempt < max_retries - 1:
                # Exponential backoff
                delay = base_delay * (2 ** attempt)
                print(f"⏳ محدودیت نرخ - صبر {delay} ثانیه...")
                time.sleep(delay)
            else:
                raise
        except Exception as e:
            raise
    
    return None

# استفاده
response = safe_api_call(
    client.chat.completions.create,
    model="hamiran-chat",
    messages=[{"role": "user", "content": "سلام"}]
)
```

