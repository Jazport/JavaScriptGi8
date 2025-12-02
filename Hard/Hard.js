function patient() {
  const PII = {
    name: "John",
    ssn: "123-45-6789"
  };

  return {
    getName: function () {
      return PII.name;
    }
  };
}

const patient2 = patient();

console.log(patient2.name);  // undefined
console.log(patient2.ssn);   // undefined
console.log(patient2.getName()); // John
