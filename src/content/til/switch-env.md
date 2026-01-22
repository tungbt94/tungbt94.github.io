---
title: "Switch env"
---

Nếu bạn có 2 môi trường khác nhau với url path giống nhau bạn có thể làm cách này để dễ dàng chuyển đổi giữa các môi trường.

- Vào chrome://bookmarks/
- Ấn vào Add new bookmark

Name để gì cho bạn dễ nhớ cũng được, còn url thì copy đoạn code này:
```js
javascript: var url = document.URL; var devUrl = "YOUR_DEV_URL"; var stageUrl = "YOUR_STAGE_URL"; document.location = url.startsWith(devUrl) ? url.replace(devUrl, localUrl) : url.replace(localUrl, devUrl);
```

Thay `YOUR_DEV_URL` và `YOUR_STAGE_URL` bằng url của bạn.

- Save lại.

Lần sau chỉ cần bấm vào bookmark là đoạn JS trên sẽ được thực hiện.
