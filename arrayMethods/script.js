//array methods  === (functions) // keyword

//Array methods

const numbers = [1, 2, 3, 4, 5];

//NOTE push method :
//add a new element to the end ;

numbers.push(7);

console.log(numbers);

//NOTE pop method  :

const popoutput = numbers.pop();
console.log(popoutput); //remove element from last
console.log(numbers);

//push , pop original array ko change krega (mutate krna)

//shift unshift

//shift remove element from start
numbers.shift();
console.log(numbers);

numbers.unshift(1);
console.log(numbers);

//add or remove => push , pop , shift , unshift ;

//push method kya return krti hain ==> ? naye array ki length ;
//pop method kya return krti hain ==> ? delete hua element ;

//NOTE extract the part of an array =>  slice , at ;

const colors = [
  'red',
  'green',
  'blue',
  'black',
  'orange',
  'yellow',
  'white',
  'purple',
];

//slice hamesha new array return karega

const sliceOutput = colors.slice(1, 6);

console.log(sliceOutput);

//**** imp

const a = colors.slice(1);
console.log(a);

//scenerio 3 ;

const b = colors.slice(-1);
console.log(b);

const c = colors.slice(-6, -4);
console.log(c);

const d = colors.slice(5, 1); //if start index is greater than end index then we will get empty arary
console.log(d);

console.log(colors); //***** slice method does not change the original array::::::

//NOTE at => extract element

//accept the index of a particular element you want to check
console.log(colors.at(20));

console.log(colors[colors.length - 1]);
console.log(colors[20]);

//SEARCHING  NOTE includes ;
//check the element if it is exists or not ;
console.log(colors.includes('gren')); //true or false

//NOTE indexOf

console.log(colors.indexOf('red', 4));

if (colors.includes('red')) {
  console.log('red is available');
}

if (colors.indexOf('green') != -1) {
  console.log('green is available in the color choice');
}

const evenNumbers = [2, 4, 2, 4, 6, 8, 8];

console.log(evenNumbers.lastIndexOf(10));

//joins and concat

//JOIN ACCEPT A SEPARATOR
const sentence = ['react', 'is', 'a', 'framework'];
console.log(sentence.join(' '));

//concat
const tech = ['html', 'css'];
const optionaltech = ['tailwind'];
const mergeTech = optionaltech.concat(tech);

console.log(mergeTech);
console.log(tech, optionaltech);

//NOTE add , remove , replace ;

// splice ***** imp
// (splice vs slice)

const odd = [23, 45, 67, 99, 103, 105, 999999, 5555555];

//delete operation ;
// console.log(odd.splice(4,2));

//add operation

// console.log(odd.splice(4,0,67777 , 87777))

//replace operation

// console.log(odd.splice(4,1 , 109));
console.log(odd.slice(1));
console.log('original array after slice', odd);

console.log(odd.splice(1));
console.log('original array after splice', odd);

//kya points yaad rkho
//points to remember ;

//push , pop , shift , unshift , join , includes , indexof , lastindexof , at , slice , splice  , concat ..

//NOTE HIGHER ORDER METHODS ===== map, forEach , filter , find , some , every , findIndex , reduce

//reverse , sort , toReversed  , toSorted , toSpliced , flat ,

//NOTE forEach ; (higher order method)

const elments = [100, 1000, 10000, 100000];

const forEachOutput = elments.forEach((el, index) => {
  console.log(el, index);
});

console.log(forEachOutput);

//Filter

const filterOutput = elments.filter((el) => {
  return el > 1000;
});

console.log(filterOutput);
// 100 > 1000 ; //false toh yeah wala el naye array m include nhi hoga [];
// 1000 > 1000 ; //false toh yeha include nhi hoga [] ;
// 10000 > 1000 ; //true 10000 => [10000] ;
// 100000 > 1000 : //true 100000 => [10000 , 100000]

const findOutput = elments.find((el, index) => {
  return el > 1000;
});

console.log(findOutput);
//100 > 1000 //false include nhi hoga
//1000 > 1000 //false XXXXXX
//10000 > 1000 //true => return 10000

const userData = [
  { name: 'rohan', age: 20, email: 'rohan@gmail.com', isActive: true },
  { name: 'Amit', age: 21, email: 'amit@gmail.com', isActive: false },
  { name: 'Nirmal', age: 22, email: 'nirmal@gmail.com', isActive: true },
  { name: 'Tabish', age: 23, email: 'tabish@gmail.com', isActive: false },
  { name: 'Abhinav', age: 24, email: 'abhinav@gmail.com', isActive: true },
];

const questions = [
  { question: 'What is callback function?', marks: 20, isAttempt: true },
  { question: 'How forEach works?', marks: 10, isAttempt: false },
  { question: 'what is higher order function?', marks: 30, isAttempt: true },
];

//NOTE remove the questions which is inactive from the current questions array using splice method.

// 2 .calculate total marks of attempted questions ;
let totalMarks = 0;

for (let i = 0; i < questions.length; i++) {
  console.log(questions[i].isAttempt);
  if (questions[i].isAttempt) {
    console.log(questions[i].marks);
    totalMarks = totalMarks + questions[i].marks;
  }
  // console.log(totalMarks)
}

console.log(totalMarks);

//NOTE MAP  : (IMPORTANT) ;

const arrOfSomething = [1, 2, 3, 4, 5, 6];

// ['pankaj' , 'tabish','shubham'] => ['Pankaj', 'Tabish', 'Shubham']
//  original array      //  logic       transform

const multiplesoftwo = arrOfSomething.map((el) => {
  return el * 2;
});

console.log(multiplesoftwo);
// [2,4,6,8,10,12]

//map , filter and reduce :

//reduce => array ko single value main convert karna hain =>

const res = multiplesoftwo.reduce((acc, el) => {
  console.log(acc, el);
  return acc + el;
}, 0);

console.log(res);

//note calculate total cart value

const cart = [
  { itemName: 'shirt', price: 1499, quantity: 4 },
  { itemName: 'jeans', price: 1699, quantity: 2 },
  { itemName: 'tshirt', price: 999, quantity: 5 },
];

// calculate total cart values
//find max element using === ternary operator

// [1,2,3,4,5] => accumulartor = 1 , current = 2
// return current > acc ? current : acc

// findIndex => indexOf , lastIndexOf ;

const numbersss = [10, 11, 12];

const result = numbersss.findIndex((el) => {
  return el < 10;
});

console.log(result);

//reverse ;
console.log(numbersss.reverse());
console.log(numbersss);

//some and every ;

const els = [1, 2, 3, 4, 5];

const someRes = els.some((el) => {
  return el > 2;
});
console.log(someRes);

const everyRes = els.every((el) => {
  return el > 2;
});

console.log(everyRes);


const tableOfTen = [10,20,30,40,50];

console.log(tableOfTen.toReversed());
console.log(tableOfTen) ;

//which methods mutates the original array :
//reverse , splice , pop , shift , unshift , push , sort ;
//note what is higher order methods in array : map , filter ,reducer , forEach , find , findINdex ,some ,every 


// Flat , flatmap , sort 

// //static Array.from , new Array