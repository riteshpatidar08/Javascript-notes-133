// //non primitive array , object

// const arr = [1, 2, 3, 4, 5, true, null, undefined, { key: 'value' }];

// console.table(arr);

// console.log(typeof arr);

// console.log(arr.length); //**** */

// arr[7] = 'pankaj';
// console.table(arr);
// // let firstName = 'ritesh' ;
// // if(typeof firstName === 'string') console.log(firstName)

// //NOTE how to find the last element of an array ;
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// //NOTE number of elements = length ;
// console.log(numbers.length);

// //element ko access kaise karte hain;

// console.log(numbers[numbers.length - 1]); //numbers[9]==> 10  /***** */

// const products = ['ac', 'laptop', 'fridge', 'iron', 'desktop'];

// //NOTE access the last element of the above array and update its value to = 'table'

// products[products.length - 1] = 'table';
// console.table(products);

// console.log(products[0]);
// console.log(products[1]);
// console.log(products[2]);
// console.log(products[3]);
// console.log(products[4]);
// console.log(products[5]); //value is not present at index 5 so we will get undefined

// // 1,2,3,4,5,6,7,8,9,10

// //NOTE for  , while , do while , for in , for of ;

// //for syntax

// //initialization
// // let i = 0 ; //loop starting point

// // //2 condition ;
// //  i < 5 ;
// // //  0 < 5  true code will run
// //NOTE 1 se 5

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

// //NOTE reverse loop from 20 ; 20 to 1 ;

// for (let i = 20; i >= 1; i--) {
//   console.log(i);
// }

// //NOTE print a table of 17 ;
// //output ; 17 * 1 = 17 ; 17*2 = 34

// for (let i = 1; i <= 10; i++) {
//   console.log(`17 * ${i} = ${17 * i}`);
// }

// //NOTE odd or even ;
// // 1 to 100
// //
// //NOTE even i = 2 ;  i += 2 ;
// //NOTE odd i = 1 ; i += 2 ;

// for(let i = 2 ; i <= 100 ; i += 2){

//     console.log(`even number : ${i}`)
// }

// for(let i = 1 ; i <=100  ; i += 2){
//     console.log(`odd Number : ${i}`)
// }

// //using loop calculate sum of the number till 200 ;
// // 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + ... 200

// let sum = 0 ;

// for(let i = 1 ;  i <= 200 ; i++){
//     sum = sum + i
// }
// console.log(sum)

// //best n(n+1)/2

// //NOTE find the largest in three numbers
// // let a = 39 ; b = 23 ; c = 50

const numbers = [1, 2, 3, 4, 5, 6, 7];

//print all the numbers
//sum of alll the elements in an array ;

//array.length
//array.length - 1
let sum = 0;
for (let i = 0; i <= numbers.length - 1; i++) {
  // sum += i ;
  sum = sum + numbers[i];
}

console.log(sum);

//NOTE count the number of even number in an array ;

let count = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    count++;
  }
}
console.log(count);

//NOTE find the average of the numbers array ;
const evenNumbers = [2, 4, 6, 8, 10, 12, 14];

let totalSum = 0;
for (let i = 0; i < evenNumbers.length; i++) {
  totalSum += evenNumbers[i];
}
console.log(totalSum);

const average = sum / evenNumbers.length;
console.log(average);

//questions
let firstArr = [1, 2, 3, 4, 5];
let secondArr = [];
// secondArr[0] = 2;
// secondArr[1] = 4
// console.log(secondArr)

for (let i = 0; i < firstArr.length; i++) {
  console.log(firstArr[i]);
  secondArr[i] = firstArr[i] * 2;
}

//iteration 1
// i = 0   , true
// secondArr[0] = 1 * 2

console.log(secondArr);

//NOTE reverse an array ;
const items = ['mobile', 'laptop', 'bag'];

for (let i = items.length - 1; i >= 0; i--) {
  console.log(items[i]);
}

//NOTE find the maximum number in an array ;
const randomNumber = [10, 20, 4, 100, 200, 555, 332];

// max = randomNumber[0];
// if(randomNumber[i] > max){
//   max = randomNumber[i]
// }

//minumber number in an array ;

//outer loop
for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(`${i} * ${j} = ${i * j}`);
  }
}

// 1 to 10

// 1 * 1 = 1 ;
// 1 * 2 = 2 ;

// 1 * 10 = 10 ;
// 2 * 2 = 2
// 2 * 10 = 20

const arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
  for (let j = 0; j < arr[i].length; j++) {
    console.log(arr[i][j]);
  }
}

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    document.write('*');
  }
  document.write('<br>');
}

// for(let i = 1 ; i <= 3 ; i++){
//   document.write('*')
// }

for(let i = 1 ; i<=4 ; i++){
  for(let j = 1 ; j <= i ; j++){
    document.write(j)
  }
  document.write('<br>')
}

for(let i = 1 ; i <= 4  ; i++){
  let str = ''
  //right traingle condition used to print space
  for (let j = 1; j <= i; j++) {
    str += ' '
  }

  //reverse right traingle condition to print *
for(let j =4 ; j >= i ; j--){
  str += '*'
}
console.log(str)
}


//NOTE : HTTP protocol
//NOTE : client - server
//NOTE Javascript evolution :
//NOTE design system : token 
//NOTE words => programming related words 
//NOTE bug //exception //error //keyword // 
//errors guide => 

  // console.log(firstname) //refrence error ;
  const firstName = '45';
  firstName() ;