const arr = [1, 2, 3, 4, 5, 6];

let reverseArr = [];
for (let i = arr.length - 1; i > 0; i--) {
  console.log(arr[i]);
  reverseArr.push(arr[i]);
}

console.log(reverseArr);

//STRING METHODS :

const langauge = 'Javascript';

console.log(langauge[0]); //J

langauge[0] = 'M';
console.log(langauge);

//original mutate hogi ya nhi

//toUppercase() , toLowerCase() ;
console.log('test'.toUpperCase());
console.log('TEST'.toLowerCase());

//slice to extract any part of a string ;
const str = 'Javascript is a programming language';
const newStr = 'test';
console.log(newStr[0].toUpperCase() + newStr.slice(1));

//const arrofNames = ['amit', 'abhinav', 'pankaj' , 'sajid' ] ;
// output
// => ['Amit' , 'Abhinav',
//     'Pankaj' , 'Sajid'
// ]
console.log(str.slice(7, 2));

//NOTE substring
console.log(str.substring(7, 2)); //2 , 7 //substring reverses the order when the start index is greater then end index ;

//NOTE includes
console.log(str.includes('is'));

//NOTE at
console.log(str.at(-1));

//NOTE startsWith and endsWith
console.log(str.startsWith('Javascript is  a'));
console.log(str.endsWith('language'));
// language

//NOTE SPLIT ;

const lib = 'React is a library';
//no paramter
const token = 'Bearer Tldkfjaklj423443j2ncvwr43-232&&';

console.log(token.split(' ')[1]);
console.log(token.slice(7));
console.log(token.substring(7));
console.log(lib.split('a'));

const backend = 'node is a javascript runtime';

//NOTE edon si a tpircs  emitnur //map //split //join //reverse
const arrr = backend.split(' ');
const reverseNewarr = arrr.map((w) => {
  return w.split('').reverse().join('');
});
console.log(reverseNewarr.join(' '));

//NOTE  Given ["hello", "world", "js", "code"], return only words longer than 3 characters in uppercase.

//NOTE  Count Vowels in Each Word
//  Given ["javascript", "python", "ruby"], return an array of how many vowels each word has.

//NOTE  map , for loop , map , for of  'aeiou' => j
// 'aeiou'.includes('j')

//trim , trimEnd , trimStart

//indexOf , lastIndexOf

//repeat
console.log('ha'.repeat(4));
//concat
console.log('Frontend'.concat(' developement'));
//replace replaceAll
console.log('we is in is jaipur'.replaceAll('is', 'are'));
//padStart , padEnd

console.log('5456'.padStart(12, '*'));

//NOTE create a function which takes a debit card number as string '32343432432434' starting k 12 ko padding deni hain * se

function maskCard(str) {
  console.log(str.slice(-4).padStart(12, '*'));
}

maskCard('34567788764345656');


search , match
// 3 length => '005'
// 5. Remove Duplicates from a String
// Given "programming", return only unique characters in the order they appear.
//  programming =
//  str = 'progamin'

// 6. Find the Longest Word
// Given "React is a library of javascript", find and return the longest word.

// filter(()=>{})
function filterArray(arr, callback) {
  let filterEdArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i)) {
      filterEdArr.push(arr[i]);
    }
  }
}
filterArray(arr, (el) => {
  return el > 2;
});
