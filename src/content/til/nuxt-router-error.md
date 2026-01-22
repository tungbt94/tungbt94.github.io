---
title: "Cách xử lý lỗi khi chạy yarn dev bị lỗi nuxt.router"
---

## Bước 1: Đảm bảo dùng đúng node version
Tốt nhất nên dùng nvm để quản lý node version cho tiện. Đảm bảo dùng đúng node version cho project.

## Bước 2: Xoá hết đi cài lại
```bash
rm -rf .nuxt/
rm -rf node_modules/
rm yarn.lock
yarn
```

## Bước 3: Chạy lại
Chạy lại sẽ tốn thời gian build lại chút nhưng không sao.
