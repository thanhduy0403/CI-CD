[![Playwright Tests](https://github.com/thanhduy0403/CI-CD-/actions/workflows/playwright.yml/badge.svg)](https://github.com/thanhduy0403/CI-CD-/actions/workflows/playwright.yml)

# Playwright Terminal Commands – QA Automation Notes

## 1. Chạy một file test

```bash
npx playwright test ./tests/loginapplication.spec.ts
```

**Mục đích:** Chạy toàn bộ test case trong file `loginapplication.spec.ts`.

---

## 2. Chạy test với browser hiển thị (`--headed`)

```bash
npx playwright test ./tests/loginapplication.spec.ts --headed
```

**Mục đích:** Mở browser để quan sát Playwright thực hiện các thao tác.

Ví dụ:

```text
Mở browser
↓
Điền Email
↓
Điền Password
↓
Click Login
↓
Kiểm tra kết quả
```

---

## 3. Chạy một test case cụ thể bằng `-g`

```bash
npx playwright test -g "Login successfully"
```

**Mục đích:** Chỉ chạy test có tên phù hợp với chuỗi được truyền vào.

Ví dụ:

```ts
test("Login successfully", async ({ page }) => {
  // ...
});

test("Login with wrong password", async ({ page }) => {
  // ...
});
```

Chạy:

```bash
npx playwright test -g "Login successfully"
```

→ Chỉ chạy `Login successfully`.

---

## 4. Kết hợp `-g` và `--headed`

```bash
npx playwright test -g "Login successfully" --headed
```

**Mục đích:** Chạy một test cụ thể và hiển thị browser.

---

## 5. Debug từng bước với `--debug`

```bash
npx playwright test ./tests/loginapplication.spec.ts --debug
```

**Mục đích:** Mở Playwright Inspector để debug từng bước.

Có thể quan sát:

```text
page.goto()
↓
fill username
↓
fill password
↓
click Login
↓
expect(...)
```

`--headed`:

- Nhìn browser chạy.

`--debug`:

- Debug và chạy từng bước.

---

## 6. Chạy một browser cụ thể

### Chromium

```bash
npx playwright test --project=chromium
```

### Firefox

```bash
npx playwright test --project=firefox
```

### WebKit

```bash
npx playwright test --project=webkit
```

**Mục đích:** Chạy test trên browser cụ thể.

Ví dụ:

```bash
npx playwright test ./tests/loginapplication.spec.ts --project=chromium
```

---

## 7. Chạy tất cả test

```bash
npx playwright test
```

**Mục đích:** Chạy toàn bộ test trong thư mục/project Playwright.

Thường có thể dùng khi chạy regression test.

---

## 8. Chạy một folder

Ví dụ:

```text
tests/
├── login/
│   ├── login.spec.ts
│   └── logout.spec.ts
└── product/
    ├── product.spec.ts
    └── search.spec.ts
```

Chạy toàn bộ test trong `login`:

```bash
npx playwright test ./tests/login
```

---

## 9. Kiểm tra Playwright detect được những test nào

```bash
npx playwright test --list
```

**Mục đích:** Liệt kê test mà Playwright tìm thấy nhưng không thực sự chạy test.

Ví dụ:

```text
[chromium] › loginapplication.spec.ts:5:1 › Login successfully
[chromium] › loginapplication.spec.ts:15:1 › Login failed

Total: 2 tests
```

Rất hữu ích khi vừa tạo hoặc đổi tên file `.spec.ts`.

---

## 10. Mở HTML Report

Sau khi chạy test:

```bash
npx playwright show-report
```

**Mục đích:** Mở báo cáo HTML của Playwright.

Có thể xem:

- Passed
- Failed
- Duration
- Error
- Screenshot
- Trace (nếu đã bật)

---

## 11. Chạy test rồi mở report

```bash
npx playwright test && npx playwright show-report
```

**Mục đích:**

```text
Chạy test
↓
Test chạy xong
↓
Mở HTML Report
```

---

## 12. Chạy lại test bị fail

```bash
npx playwright test --last-failed
```

**Mục đích:** Chỉ chạy lại những test đã fail ở lần chạy trước.

Ví dụ:

```text
100 test
95 PASS
5 FAIL
```

Thì:

```bash
npx playwright test --last-failed
```

→ Chạy lại 5 test fail.

---

## 13. Chạy test với Trace

```bash
npx playwright test --trace on
```

**Mục đích:** Ghi lại trace để hỗ trợ debug.

Trace có thể giúp xem:

- Action
- Screenshot
- DOM
- Network
- Console
- Timing

Mở trace:

```bash
npx playwright show-trace trace.zip
```

---

## 14. Không retry khi test fail

```bash
npx playwright test --retries=0
```

**Mục đích:** Test fail thì không chạy lại.

Phù hợp khi muốn xác định test có thực sự fail hay không.

---

## 15. Cho phép retry test

```bash
npx playwright test --retries=2
```

**Mục đích:** Cho phép test được chạy lại tối đa 2 lần sau khi fail.

Ví dụ:

```text
Lần 1 → FAIL
↓
Retry 1 → FAIL
↓
Retry 2 → PASS
```

---

## 16. Chạy test song song với nhiều workers

```bash
npx playwright test --workers=4
```

**Mục đích:** Sử dụng 4 workers để chạy test song song.

Ví dụ:

```text
Worker 1 → Test 1
Worker 2 → Test 2
Worker 3 → Test 3
Worker 4 → Test 4
```

Có thể giúp giảm thời gian chạy nhiều test.

---

## 17. Chạy tuần tự với 1 worker

```bash
npx playwright test --workers=1
```

**Mục đích:** Chạy test tuần tự, từng worker một.

Hữu ích khi debug hoặc khi test có dữ liệu dùng chung.

---

## 18. Playwright UI Mode

```bash
npx playwright test --ui
```

**Mục đích:** Mở Playwright UI Mode.

Có thể:

- Chọn test
- Chạy test
- Xem từng step
- Debug
- Xem trace
- Theo dõi kết quả

Đây là mode rất hữu ích khi học Playwright.

---

## 19. Playwright Codegen

```bash
npx playwright codegen
```

**Mục đích:** Mở browser và hỗ trợ ghi lại thao tác để tạo code/locator.

Ví dụ thao tác:

```text
Open website

↓
Click Login
↓
Fill Email
↓
Fill Password
↓
Click Submit
```

Playwright có thể generate code tương ứng.

Ví dụ:

```ts
await page.getByRole("textbox", { name: "Email" }).fill("test@gmail.com");
await page.getByRole("textbox", { name: "Password" }).fill("123456");
await page.getByRole("button", { name: "Login" }).click();
```

**Lưu ý:** Codegen rất hữu ích để học locator, nhưng khi làm project thực tế không nên phụ thuộc hoàn toàn vào Codegen. QA nên hiểu và tự thiết kế locator/POM.

---

# Workflow nên nhớ khi học Playwright

## Bước 1 – Kiểm tra test

```bash
npx playwright test --list
```

## Bước 2 – Chạy test

```bash
npx playwright test ./tests/loginapplication.spec.ts
```

## Bước 3 – Muốn nhìn browser

```bash
npx playwright test ./tests/loginapplication.spec.ts --headed
```

## Bước 4 – Muốn debug từng bước

```bash
npx playwright test ./tests/loginapplication.spec.ts --debug
```

## Bước 5 – Xem report

```bash
npx playwright show-report
```

---

# Cheat Sheet

| Lệnh                                        | Mục đích                  |
| ------------------------------------------- | ------------------------- |
| `npx playwright test`                       | Chạy tất cả test          |
| `npx playwright test ./tests/login.spec.ts` | Chạy một file             |
| `npx playwright test --headed`              | Hiện browser              |
| `npx playwright test --debug`               | Debug từng bước           |
| `npx playwright test --ui`                  | Mở UI Mode                |
| `npx playwright test -g "Login"`            | Chạy test theo tên        |
| `npx playwright test --list`                | Kiểm tra test được detect |
| `npx playwright show-report`                | Mở HTML Report            |
| `npx playwright test --last-failed`         | Chạy lại test fail        |
| `npx playwright test --trace on`            | Bật Trace                 |
| `npx playwright test --workers=4`           | Chạy song song            |
| `npx playwright test --workers=1`           | Chạy tuần tự              |
| `npx playwright test --retries=2`           | Retry test fail           |
| `npx playwright codegen`                    | Hỗ trợ tạo locator/code   |

---

# Gợi ý cho Fresher QA

Nên nhớ trước các lệnh sau:

```bash
npx playwright test
npx playwright test ./tests/loginapplication.spec.ts
npx playwright test ./tests/loginapplication.spec.ts --headed
npx playwright test ./tests/loginapplication.spec.ts --debug
npx playwright test --list
npx playwright test -g "Login"
npx playwright test --ui
npx playwright test --last-failed
npx playwright show-report
npx playwright codegen
```

Đây là nhóm lệnh đủ dùng cho workflow cơ bản:

**Write → Run → Observe → Debug → Report**
