// TODO: Create a function that validates user input
function validateUsername(username) {
  
  if (typeof username !== "string" || username.trim() === "") {
    return "Error: Username cannot be empty.";
  }

  /
  if (username.trim().length < 3) {
    return "Error: Username must be at least 3 characters long.";
  }

  /
  return "Success: Username is valid.";
}


console.log(validateUsername("Joe"));      



// TODO: Create a function that demonstrates multiple error types
function processAge(age) {
  
  if (typeof age !== "number" || Number.isNaN(age)) {
    throw new TypeError("Age must be a valid number.");
  }

 
  if (age < 0 || age > 120) {
    throw new RangeError("Age must be between 0 and 120.");
  }

  
  if (age < 18) {
    throw new Error("User must be at least 18 years old.");
  }

  return `Access granted! Age ${age} is valid.`;
}


const testValues = ["twenty", -5, 15, 25];

for (const value of testValues) {
  try {
    console.log(processAge(value));
  } catch (err) {
    console.log(`${err.name}: ${err.message}`);
  }
}


// TODO: Create a collection of helper functions for string manipulation

const stringHelpers = {
  
  capitalise(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  
  reverse(str) {
    return str.split("").reverse().join("");
  },

  
  isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleaned === cleaned.split("").reverse().join("");
  },

  
  truncate(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + "...";
  },


  wordCount(str) {
    if (!str || str.trim() === "") return 0;
    return str.trim().split(/\s+/).length;
  }
};


console.log(stringHelpers.capitalise("cApE tOwN"));           

// TODO: Create helper functions for array operations
const arrayHelpers = {
 
  sum(arr) {
    let total = 0;
    for (const num of arr) {
      total += num;
    }
    return total;
  },


  findMax(arr) {
    if (arr.length === 0) return null;
    return Math.max(...arr);
  },

  
  removeDuplicates(arr) {
    return [...new Set(arr)];
  },

  
  getEvenNumbers(arr) {
    return arr.filter((num) => num % 2 === 0);
  },

  /
  average(arr) {
    if (arr.length === 0) return 0;
    return this.sum(arr) / arr.length;
  }
};


const sampleNumbers =;
const duplicateItems = ["apple", "banana", "apple", "orange", "banana"];

console.log(arrayHelpers.sum(sampleNumbers));              
console.log(arrayHelpers.removeDuplicates(duplicateItems)); 
console.log(arrayHelpers.getEvenNumbers(sampleNumbers));   // [10, 20, 30, 40]
console.log(arrayHelpers.average(sampleNumbers));          

