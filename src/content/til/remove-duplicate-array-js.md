---
title: "Cách xoá phần tử lặp trong js"
---

### Input
```js
const arr = [1, 2, 3, 4, 5, 6, 7, 6, 5];
```

### Use Set
```js
const uniArr = [...new Set(arr)];
```

### Use filter
```js
const uniArr = arr.filter((v, i) => arr.indexOf(v) === i);
```

### Use forEach
No recommend
```js
let exist = {};
arr.forEach(function(e) {
  if (!exist[e]) {
    exist[e] = true;
  }
})
const uniArr = Object.keys(exist)
```
