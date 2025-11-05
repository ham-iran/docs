# بهترین روش‌ها

راهنمای بهترین روش‌های استفاده از API هوش مصنوعی ایران.

## امنیت

### 1. محافظت از کلید API

❌ **هرگز این کار را نکنید:**
```python
# بد - کلید در کد
client = HamIran(api_key="sk-1234567890")
```

✅ **درست:**
```python
import os
from hamiran import HamIran

# استفاده از متغیر محیطی
client = HamIran(api_key=os.getenv("HAMIRAN_API_KEY"))
```

### 2. چرخش کلیدها

کلیدهای API را به صورت منظم چرخش دهید:

```python
# چک کردن تاریخ انقضا
import datetime

api_key_expiry = datetime.datetime(2024, 12, 31)
if datetime.datetime.now() > api_key_expiry:
    # تولید کلید جدید
    new_key = generate_new_api_key()
```

### 3. محدودیت دسترسی

در صورت امکان، از کلیدهای API با محدودیت دسترسی استفاده کنید.

## عملکرد

### 1. استفاده از Stream

برای پاسخ‌های طولانی، از stream استفاده کنید:

```python
stream = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "داستان بلندی بنویس"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

### 2. بهینه‌سازی توکن‌ها

```python
# استفاده از max_tokens برای محدود کردن طول
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "توضیح کوتاه"}],
    max_tokens=100  # فقط 100 توکن
)
```

### 3. Batch Processing

درخواست‌های مشابه را دسته‌ای کنید:

```python
def process_batch(texts):
    results = []
    for text in texts:
        response = client.chat.completions.create(
            model="hamiran-chat",
            messages=[{"role": "user", "content": text}],
            max_tokens=50
        )
        results.append(response.choices[0].message.content)
        time.sleep(0.5)  # تاخیر برای جلوگیری از rate limit
    return results
```

## کیفیت پاسخ

### 1. استفاده از System Messages

```python
messages = [
    {
        "role": "system",
        "content": "شما یک مترجم حرفه‌ای فارسی به انگلیسی هستید."
    },
    {
        "role": "user",
        "content": "متن زیر را ترجمه کن: ..."
    }
]
```

### 2. تنظیم Temperature مناسب

```python
# برای پاسخ دقیق
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[...],
    temperature=0.0  # دقیق
)

# برای پاسخ خلاقانه
response = client.chat.completions.create(
    model="hamiran-chat",
    messages=[...],
    temperature=1.5  # خلاقانه
)
```

### 3. استفاده از Few-shot Examples

```python
messages = [
    {"role": "user", "content": "متن: 'عالی'"},
    {"role": "assistant", "content": "احساس: مثبت"},
    {"role": "user", "content": "متن: 'بد'"},
    {"role": "assistant", "content": "احساس: منفی"},
    {"role": "user", "content": "متن: 'متوسط'"}
]
```

## مدیریت خطا

### 1. Retry Logic

```python
import time
from hamiran import HamIran, APIError, RateLimitError

def make_request_with_retry(client, max_retries=3):
    for attempt in range(max_retries):
        try:
            return client.chat.completions.create(...)
        except RateLimitError:
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise
        except APIError as e:
            if e.status_code >= 500 and attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise
```

### 2. Logging

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

try:
    response = client.chat.completions.create(...)
    logger.info(f"موفق: {response.id}")
except Exception as e:
    logger.error(f"خطا: {e}", exc_info=True)
```

## هزینه

### 1. مانیتورینگ استفاده

```python
def track_usage(response):
    usage = response.usage
    total_cost = calculate_cost(usage.total_tokens)
    
    print(f"توکن‌ها: {usage.total_tokens}")
    print(f"هزینه: {total_cost}")
    
    # ذخیره در دیتابیس
    save_usage_to_db(usage.total_tokens, total_cost)
```

### 2. بهینه‌سازی هزینه

- از مدل‌های مناسب استفاده کنید
- max_tokens را محدود کنید
- از cache استفاده کنید
- درخواست‌های تکراری را حذف کنید

## تست

### 1. تست واحد

```python
import unittest
from unittest.mock import Mock, patch

class TestAPI(unittest.TestCase):
    @patch('hamiran.HamIran')
    def test_chat_completion(self, mock_client):
        mock_response = Mock()
        mock_response.choices = [Mock()]
        mock_response.choices[0].message.content = "پاسخ تست"
        
        mock_client.chat.completions.create.return_value = mock_response
        
        # تست
        result = make_api_call(mock_client)
        self.assertEqual(result, "پاسخ تست")
```

### 2. تست یکپارچگی

```python
def test_real_api():
    client = HamIran(api_key=os.getenv("TEST_API_KEY"))
    
    response = client.chat.completions.create(
        model="hamiran-chat",
        messages=[{"role": "user", "content": "تست"}]
    )
    
    assert response.choices[0].message.content is not None
```

## مثال کامل

```python
import os
import time
import logging
from hamiran import HamIran, APIError, RateLimitError

# تنظیمات
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class APIClient:
    def __init__(self, api_key=None):
        self.client = HamIran(api_key=api_key or os.getenv("HAMIRAN_API_KEY"))
        self.retry_count = 3
        
    def safe_request(self, **kwargs):
        """ارسال درخواست با مدیریت خطا"""
        for attempt in range(self.retry_count):
            try:
                response = self.client.chat.completions.create(**kwargs)
                
                # مانیتورینگ
                logger.info(f"موفق - توکن‌ها: {response.usage.total_tokens}")
                
                return response
                
            except RateLimitError as e:
                if attempt < self.retry_count - 1:
                    wait = 2 ** attempt
                    logger.warning(f"محدودیت نرخ - صبر {wait} ثانیه...")
                    time.sleep(wait)
                else:
                    logger.error("محدودیت نرخ - تلاش‌ها تمام شد")
                    raise
                    
            except APIError as e:
                if e.status_code >= 500 and attempt < self.retry_count - 1:
                    wait = 2 ** attempt
                    logger.warning(f"خطای سرور - صبر {wait} ثانیه...")
                    time.sleep(wait)
                else:
                    logger.error(f"خطا: {e.message}")
                    raise
                    
            except Exception as e:
                logger.error(f"خطای ناشناخته: {e}", exc_info=True)
                raise
        
        return None

# استفاده
client = APIClient()
response = client.safe_request(
    model="hamiran-chat",
    messages=[{"role": "user", "content": "سلام"}],
    max_tokens=100,
    temperature=0.7
)
```

## چک‌لیست

- ✅ کلید API در متغیرهای محیطی است
- ✅ خطاها مدیریت می‌شوند
- ✅ Retry logic پیاده‌سازی شده
- ✅ محدودیت‌های نرخ در نظر گرفته شده
- ✅ Logging برای دیباگ
- ✅ تست‌ها نوشته شده
- ✅ استفاده مانیتور می‌شود
- ✅ هزینه‌ها بهینه شده

