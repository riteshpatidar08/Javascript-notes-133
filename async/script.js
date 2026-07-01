// // console.log('synchronous code');

// // setTimeout(function () {
// //   console.log('3 second');
// // }, 3000);

// // setTimeout(function () {
// //   console.log('5 second');
// // }, 5000);

// setTimeout(function () {
//   console.log('2 second');
// }, 2000);

// // console.log('exit');

// // //NOTE js runtime environment
// // //NOTE js engine
// // //NOTE callstack //data structure => fn variable LIFO
// // //NOTE web api's //browsers
// // //NOTE callback queue //macrotask queue
// // //NOTE event loop

// // console.log([1,2,3,4])

// //NOTE synchronous vs async ::

// //CALLBACK FUNCTION :::::

// // CALLBACK VS PROMISE

// //several steps => dependent

// function step1(callback) {
//   setTimeout(() => {
//     const items = 'SHIRT';
//     console.log(`${items} added to Cart`); //id
//     //  next step ko call krdega
//     callback(items);
//   }, 1000);
// }

// function step2(callback) {
//   console.log(callback); //id ==> user fetch
//   setTimeout(() => {
//     console.log(`order successfully placed for Shirt}`);
//     callback(); //user
//   }, 1000);
// }

// function step3() {
//   setTimeout(() => {
//     //user => reviews
//     console.log(`order dispatched`);
//   });
// }

// // step1(step2(step3));

// step1(() => {
//   step2(() => {
//     step3();
//   });
// });

// //NOTE :: CALLBACK HELL ;
// //NOTE  :: Callback makes code async ???

// //NOTE Callback khud async nhi hota , callback async behave kab krta hain jab usko koi async code callkrta hain..

// //NOTE synchrnous
// [1, 2, 3, 4].map(() => {});

// //NOTE setTimeout(()=>{
// // }) => callback async

// const setIntervalId = setInterval(() => {
//   console.log('Call this fn every 2 sec'); //date
// }, 2000); //watch

// //clearing the interval after 10 seconds using clearInterval
// setTimeout(() => {
//   clearInterval(setIntervalId);
// }, 10000);

// //NOTE PROMISES ::

// //NOTE promises are the js object which act as a placeholder for the future values of async task...

// //NOTE     resolve => fulfilled  reject  => reject::

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     if (Math.random() > 0.5) {
//       resolve('GADI LELI');
//     } else {
//       reject('GADI NHI LI');
//     }
//   }, 2000);
// });

// promise
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // console.log(fetch('http://localhost:27017'))

// console.log('hiiii');

// //creating a function which returns a promsie

// function fetchData(dfs) {
//   return new Promise((resolve, reject) => {
//     resolve(dfs);
//   });
// }
// const data = [{ username: 'test', email: 'test@gmail.com' }];

// console.log(fetchData(data));

// //NOTE fetching the data from third party api
// fetch('https://jsonplaceholder.typicode.com/posts')
//   .then((res) => {
//     return res.json(); //Note res.json() bhi promise return krega usko handle krne k liye wapis se .then use karenge
//   })
//   .then((data) => console.log(data))
//   .catch((err) => {
//     console.log(err);
//   });

// //async await , Promise.all  , Promise.race

// //how to use async await

// async function fetchData() {
//   try {
//     const res = await fetch('https://jsonplacolder.typicode.com/posts');
//     console.log(res);
//     const data = await res.json(); //return
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log('run everytime');
//   }
// }

// fetchData();
// console.log(fetchData());

// //time taking task

// //sync code //async code

// new Promise(()=>{})

Promise.resolve('javascript').then((data) => {
  console.log(data);
});

Promise.reject('error : not found').catch((err) => {
  console.log(err);
});

console.log('hii');

setTimeout(() => {
  console.log('console of setTimeout');
}, 0);

Promise.resolve().then(() => {
  console.log('promise is resolved');
});

console.log('byeeee');
