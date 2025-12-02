function sharePizza(x, y) {
  let slicesEach = (x / y).toFixed(2);
  return `Each person gets ${slicesEach} slices of pizza; from our ${x} slice pizza`;
}


console.log(sharePizza(8, 2));
console.log(sharePizza(8, 3));
console.log(sharePizza(21, 20));
console.log(sharePizza(10, 3));
