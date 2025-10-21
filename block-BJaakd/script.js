//1. Create a promise. Have it resolve with a value of Promise Resolved! in resolve after a delay of 1000ms, using setTimeout. Print the contents of the promise after it has been resolved by passing console.log to .then
// Your code

const mypromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise Resolved");
  }, 1000);
});

mypromise.then((resolvecontent) => console.log(resolvecontent));

// 2. Create another promise. Now have it reject with a value of Rejected Promise! without using setTimeout. Print the contents of the promise after it has been rejected by passing console.log to .catch
// Your

const mypromise2 = new Promise((resolve, reject) => {
  reject("Rejected Promise");
});

mypromise2.catch((rejectcontent) => console.log(rejectcontent));

// 3. Create another promise. Now have it reject with a value of Rejected Promise! without using setTimeout. Print the contents of the promise after it has been rejected by passing console.log to .catch and also use .finally to log message Promise Settled!.
// Your code

const mypromise3 = new Promise((resolve, reject) => {
  reject("Rejected Promise");
});

mypromise3
  .then((resolvetext) => console.log(resolvetext))
  .catch((rejecttext) => console.log(rejecttext))
  .finally(() => console.log("Promise settled"));

// 4. What will be the output of the code below.
console.log("A");

// Asynchronous code finises in 0 seconds (Callback Queue)
setTimeout(() => console.log("B"), 0); // callback queue

// A promise that resolves right away (Microtask Queue)
Promise.resolve().then(() => console.log("C"));

console.log("D");

// A D B C

// 4. Write a function named wait that accepts time in ms returns a promise. The promise gets resolved after given time.
// Your code

function wait(time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise Resolved");
    }, time);
  });
}

let data = wait(3000);
data.then(console.log);

// 5. Do the following:
// Create a new promise
// Resolve with 21
// Use .then and return adding 10 to the value you will get as parameter
// Use .then and return adding 100 to the value you will get as parameter
// Use .then and check if the value you get is greater than 100 throw new error with any message
// Catch the error using .catch

// Your code

const mypromise4 = new Promise((resolve, reject) => {
  resolve(21);
});

mypromise4
  .then((value) => value + 10)
  .then((value2) => value2 + 100)
  .then((value3) => {
    if (value3 > 100) {
      throw new Error("Some error occured");
    }
  })
  .catch((msg) => {
    console.log(msg);
  });

// 6. Do the following:
// Create a new promise
// Resolve the promise with ['A']
// Use .then and concat B into the parameter and return
// Use .then and return and object like {0: 'A', 1: 'B'}
// Use .then and log the value
// Your code

const mypromise5 = new Promise((resolve, reject) => {
  resolve(["A"]);
});

mypromise5
  .then((val1) => {
    val1.push("B");
    return val1;
  })
  .then((val2) => {
    console.log(val2);
  });

// 7. Do the following:
// Create a new promise named first and resolve it with 1
// Use .then on first and return 2 also check the value you get access to by logging
// Chain .then on above and return 3 also check the value you get access to by logging
// Chain .then on above and return 4 also check the value you get access to by logging
// Your code

const first = new Promise((resolve, reject) => {
  resolve(1);
});

first
  .then((val1) => {
    console.log(val1);
    return 2;
  })
  .then((val2) => {
    console.log(val2);
    return 3;
  })
  .then((val3) => {
    console.log(val3);
    return 4;
  })
  .then((val4) => console.log(val4));

// 8. Do the following:
// Create a new promise named first and resolve it with 1
// Use .then on first and return 2 also check the value you get access to by logging
// Use .then on first and return 3 also check the value you get access to by logging
// Use .then on first and return 4 also check the value you get access to by logging
// Your code

const first1 = new Promise((resolve, reject) => {
  resolve(1);
});

first1.then((val1) => {
  console.log(val1);
  return 2;
});
first1.then((val2) => {
  console.log(val2);
  return 3;
});
first1.then((val3) => {
  console.log(val3);
  return 4;
});

// 9. Try to understand the difference between the problem 8 and 9. Write your observation.
// - In problem 8 we are return a new promise everytime
// but
// - In problem 9 we are using only one promise and solving problems

// Do the following
//10. Create a promise and resolve it with John
// Use .then and return another promise that resolves with Arya
// Use .then log the value you get access to and return another promise that resolves after 2000ms with value Bran
// Use .then to log the value

const prom = new Promise((resolve, reject) => {
  resolve("John");
});

prom
  .then((val1) => {
    console.log(val1);
    return Promise.resolve("Arya");
  })
  .then((val2) => {
    console.log(val2);

    return new Promise((res, rej) => {
      setTimeout(() => {
        res("Bran");
      }, 2000);
    });
  })
  .then((val3) => console.log(val3));
