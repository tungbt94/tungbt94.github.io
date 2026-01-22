---
title: "Cách check valid date từ day, month, year"
---

```js
const date = new Date(`${year}-${month}-${day}`)
const isValidDate = (Boolean(+date) && date.getDate() == day)
```
