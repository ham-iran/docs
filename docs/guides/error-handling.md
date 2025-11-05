# مدیریت خطا

راهنمای مدیریت خطا در API هوش مصنوعی ایران.

## انواع خطا

### APIError

خطای اصلی API که شامل تمام خطاهای مربوط به API است.

```python
from hamiran import HamIran, APIError

client = HamIran(api_key="YOUR_API_KEY")

try:
    response = client.chat.completions.create(...)
except APIError as e:
    print(f"خطای API: {e.status_code}")
    print(f"پیام: {e.message}")
    print(f"نوع: {e.type}")
```

### AuthenticationError

خطای احراز هویت (401)

```python
from hamiran import HamIran, AuthenticationError

try:
    response = client.chat.completions.create(...)
except AuthenticationError as e:
    print("کلید API نامعتبر است")
```

### RateLimitError

خطای محدودیت نرخ (429)

```python
from hamiran import HamIran, RateLimitError
import time

try:
    response = client.chat.completions.create(...)
except RateLimitError as e:
    print("محدودیت نرخ - صبر کنید...")
    time.sleep(60)  # 60 ثانیه صبر کنید
```

### InvalidRequestError

درخواست نامعتبر (400)

```python
from hamiran import HamIran, InvalidRequestError

try:
    response = client.chat.completions.create(...)
except InvalidRequestError as e:
    print(f"درخواست نامعتبر: {e.message}")
    if e.param:
        print(f"پارامتر مشکل‌دار: {e.param}")
```

## کدهای وضعیت HTTP

| کد | نام | توضیحات |
|----|-----|---------|
| 200 | OK | موفق |
| 400 | Bad Request | درخواست نامعتبر |
| 401 | Unauthorized | احراز هویت نامعتبر |
| 403 | Forbidden | دسترسی غیرمجاز |
| 404 | Not Found | پیدا نشد |
| 429 | Too Many Requests | محدودیت نرخ |
| 500 | Internal Server Error | خطای سرور |
| 503 | Service Unavailable | سرویس در دسترس نیست |

## مدیریت خطا در JavaScript

```javascript
const { HamIran, APIError } = require('hamiran');

const client = new HamIran({
  apiKey: 'YOUR_API_KEY'
});

async function makeRequest() {
  try {
    const response = await client.chat.completions.create(...);
    return response;
  } catch (error) {
    if (error instanceof APIError) {
      switch (error.status) {
        case 401:
          console.error('کلید API نامعتبر است');
          break;
        case 429:
          console.error('محدودیت نرخ - لطفاً صبر کنید');
          break;
        case 500:
          console.error('خطای سرور - لطفاً دوباره تلاش کنید');
          break;
        default:
          console.error(`خطا: ${error.message}`);
      }
    } else {
      console.error('خطای ناشناخته:', error);
    }
    throw error;
  }
}
```

## Retry Logic

برای خطاهای موقت، می‌توانید retry logic اضافه کنید:

### Python

```python
import time
from hamiran import HamIran, APIError, RateLimitError

def make_request_with_retry(client, max_retries=3):
    for attempt in range(max_retries):
        try:
            return client.chat.completions.create(...)
        except RateLimitError as e:
            if attempt < max_retries - 1:
                wait_time = 2 ** attempt  # exponential backoff
                print(f"صبر {wait_time} ثانیه...")
                time.sleep(wait_time)
            else:
                raise
        except APIError as e:
            if e.status_code >= 500 and attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise
    return None
```

### JavaScript

```javascript
async function makeRequestWithRetry(client, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await client.chat.completions.create(...);
    } catch (error) {
      if (error instanceof RateLimitError) {
        if (attempt < maxRetries - 1) {
          const waitTime = Math.pow(2, attempt) * 1000;
          console.log(`صبر ${waitTime}ms...`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
        } else {
          throw error;
        }
      } else if (error.status >= 500 && attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      } else {
        throw error;
      }
    }
  }
}
```

## بررسی پاسخ خطا

```python
try:
    response = client.chat.completions.create(...)
except APIError as e:
    error_data = e.response.json() if hasattr(e, 'response') else {}
    
    print(f"نوع خطا: {error_data.get('error', {}).get('type')}")
    print(f"پیام: {error_data.get('error', {}).get('message')}")
    print(f"کد: {error_data.get('error', {}).get('code')}")
    print(f"پارامتر: {error_data.get('error', {}).get('param')}")
```

## مثال کامل

```python
from hamiran import HamIran, APIError, RateLimitError, AuthenticationError
import time

client = HamIran(api_key="YOUR_API_KEY")

def safe_request():
    max_retries = 3
    
    for attempt in range(max_retries):
        try:
            response = client.chat.completions.create(
                model="hamiran-chat",
                messages=[
                    {"role": "user", "content": "سلام"}
                ]
            )
            return response
            
        except AuthenticationError:
            print("❌ کلید API نامعتبر است")
            return None
            
        except RateLimitError:
            if attempt < max_retries - 1:
                wait = (attempt + 1) * 2
                print(f"⏳ محدودیت نرخ - صبر {wait} ثانیه...")
                time.sleep(wait)
            else:
                print("❌ محدودیت نرخ - تلاش‌ها تمام شد")
                return None
                
        except APIError as e:
            if e.status_code >= 500 and attempt < max_retries - 1:
                wait = (attempt + 1) * 2
                print(f"⏳ خطای سرور - صبر {wait} ثانیه...")
                time.sleep(wait)
            else:
                print(f"❌ خطا: {e.message}")
                return None
                
        except Exception as e:
            print(f"❌ خطای ناشناخته: {e}")
            return None
    
    return None

# استفاده
response = safe_request()
if response:
    print(response.choices[0].message.content)
```

## نکات مهم

1. **همیشه خطاها را مدیریت کنید**
2. **برای خطاهای موقت از retry استفاده کنید**
3. **برای RateLimitError از exponential backoff استفاده کنید**
4. **خطاها را لاگ کنید برای دیباگ**
5. **پیام‌های خطای واضح به کاربر نشان دهید**

