---
title: "Cách truyền mảng vào function"
---

### Example
```js
const cities = ['Hanoi', 'Paris', 'Stockholm'];

function printCities(city0, city1, city2) {
  console.log(city0);
  console.log(city1);
  console.log(city2);
}
```

### ES6
```js
printCities(...cities)
```

### Old way
```js
printCities.apply(null, cities)
```
