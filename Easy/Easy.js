function exercise(exName) {
  return function () {
    return `Today's exercise: ${exName}`;
  };
}

// Usage:
console.log(exercise("Running")());  
console.log(exercise("Swimming")());
console.log(exercise("Dancing")());
console.log(exercise("Fencing")());
