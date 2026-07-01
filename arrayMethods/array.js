//NOTE FLAT

const numbers = [1, [2, 3, [4, 5, [6, 7, [8, 9]]]]];

const results = numbers.flat(Infinity);
console.log(results);

//NOTE FLATMAP ;

const data = [
  {
    id: 1,
    username: 'pankaj',
    email: 'pankaj@gmail.com',
    orders: [
      { orderId: 1, productName: 'shirt' },
      { orderId: 2, productName: 'jeans' },
    ],
  },
  {
    id: 2,
    username: 'Nirmal',
    email: 'Nirmal@gmail.com',
    orders: [
      { orderId: 1, productName: 'shirt' },
      { orderId: 2, productName: 'jeans' },
    ],
  },
];

//order array : map use => []

const ordrs = data.flatMap((user) => {
  return user.orders;
});
console.log(ordrs);

// NOTE add a new property in the user object ==> password using map method

const newData = data.map((user) => {
  user.password = `${user.id}234`;
  user.orders = user.orders.map((order) => {
    order.price = 400;
    return order;
  });
  return user;
});

console.log(newData);

// const obj = {
//     age : 40
// }

// console.log(obj.age)
// obj.name = 'nirmal'

//sort

const randomNumbers = [1, 4, 5, 3, 7, 8, 22];

const sortedArray = randomNumbers.sort((a, b) => {
  return b - a;
});

console.log(sortedArray);

// let a = 4 ;
// let b = 6 ;
// let temp = a
//  a  = b ;
//  b = temp ;

//  console.log(a,b)

// i = 0 ;
// j = i+1 ;

const arr = [16, 2, 23, 100];

//first iteration :  i = 0 ,   inner loop first iteration
// j = 1  {             }
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] < arr[j]) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }
}

console.log(arr);

//NOTE check if a variable holds an array : (Array.isArray())
let newArr = [1, 2, 3, 4];
if (Array.isArray(newArr)) {
  newArr.push(5);
}

console.log(newArr);

//NOTE find the index of an element without method;
//NOTE create an array of filtered items without method ;
//NOTE sort an array without method;
//NOTE reverse an array without method;
//NOTE task for tomorrow dry run each iteration for outer and inner loop for sorting an array

//NOTE string methods ;

const firstName = 'amit vaishav';

//toUppercase , tolowercase

console.log(firstName.toUpperCase());
console.log(firstName.toLowerCase());

//slice
console.log(firstName.slice(-4));
