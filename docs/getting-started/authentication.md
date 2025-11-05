# احراز هویت

API هوش مصنوعی ایران از کلیدهای API برای احراز هویت درخواست‌ها استفاده می‌کند.

## دریافت کلید API

1. به [پنل کاربری](https://ham-iran.ir/panel/) بروید
2. به بخش "API Keys" مراجعه کنید
3. روی "Create new secret key" کلیک کنید
4. نامی برای کلید انتخاب کنید
5. کلید را کپی کنید و در جای امن نگه دارید

:::warning هشدار امنیتی
کلید API شما را به هیچ کس نشان ندهید. هرگز کلید API را در کدهای عمومی یا repository های GitHub قرار ندهید.
:::

## استفاده از کلید API

### در Header های HTTP

رایج‌ترین روش ارسال کلید API در هدر `Authorization` است:

```bash
curl https://ham-iran.ir/api/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### در Python SDK

```python
from hamiran import HamIran

client = HamIran(api_key="YOUR_API_KEY")
```

یا می‌توانید از متغیر محیطی استفاده کنید:

```bash
export HAMIRAN_API_KEY='YOUR_API_KEY'
```

```python
from hamiran import HamIran

client = HamIran()  # به صورت خودکار از متغیر محیطی استفاده می‌کند
```

### در JavaScript SDK

```javascript
const { HamIran } = require('hamiran');

const client = new HamIran({
  apiKey: process.env.HAMIRAN_API_KEY
});
```

### در متغیرهای محیطی

برای امنیت بیشتر، کلید API را در متغیرهای محیطی قرار دهید:

**Linux/macOS:**
```bash
export HAMIRAN_API_KEY='YOUR_API_KEY'
```

**Windows (PowerShell):**
```powershell
$env:HAMIRAN_API_KEY="YOUR_API_KEY"
```

**Windows (CMD):**
```cmd
set HAMIRAN_API_KEY=YOUR_API_KEY
```

## سازمان‌ها (Organizations)

اگر عضو یک سازمان هستید، می‌توانید از کلید سازمان استفاده کنید:

```python
from hamiran import HamIran

client = HamIran(
    api_key="YOUR_API_KEY",
    organization="org-XXXXXXXXXXXX"
)
```

## محدودیت‌های نرخ (Rate Limits)

کلیدهای API مختلف ممکن است محدودیت‌های نرخی متفاوتی داشته باشند. برای جزئیات بیشتر به [محدودیت‌های نرخ](/guides/rate-limits) مراجعه کنید.

## امنیت

- هرگز کلید API را در کدهای عمومی قرار ندهید
- از متغیرهای محیطی برای ذخیره کلیدها استفاده کنید
- کلیدهای API را به صورت منظم چرخش دهید
- در صورت افشای کلید، فوراً آن را غیرفعال کنید

