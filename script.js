// //variables
// //keywords ?

// // let , const , var

// let firstName = 'test';

// //read
// console.log(firstName);

// //replace ;
// firstName = 'Amit';
// console.log(firstName);

// // let firstName  = 'test1' ;

// //let se jo variable banega uski value replace hoskti hain wapis usse name se main variable nhi banskta ..

// let lastName = 'Singh'; //variable declare karna
// lastName = 'Jain'; //reassign (value change karna)

// // let lastName = 'Mehta' //redeclare krna hain (same Name se variable wapis baanana)
// //NOTE naming of variables ;
// //cannot write number at start
// let  = 'ritesh'

// // firstname  ==> firstName
// // lastname
// // collegename   ===> camelCase
// // productprice
// // discoutprice discount_price  (snake_case)
// // isjavascriptfun => isJavascriptFun

// // // product price
// // productPrice  ==> camel case

// // let isjavscriptfuntolearn
// // let discountPrice = 500

// //NOTE js uses camelCase naming convention for variables naming :

// const age = 34 ;
// //redeclare X, reassign X
// // age = 40 ;

// console.log(age);

// //var ecmaScript es6 => 2015 let const

// var productPrice = 190 ;
// productPrice = 120 ;
// console.log(productPrice)
// var productPrice = 200 ;
// console.log(productPrice)

// //reassign (value repalce) , naya variable bhi banaskte hain same name se

// // question : let , const , var
// // what is javscript .

// //what is synchronous language.

// //naming convention .
// //naming kaise karni hain.

// data and value
let age = 45;

console.log(age)
console.log(typeof age);
//DATA TYPES : 6 core data type  //BIGINT (NUMBER) AND SYMBOL (object iterable)

//DATA TYPE => PRIMITIVE AND NON PRIMITVE :

//seven datatypes
// number //string //boolean //null //undefined //
// bigint //symbol

const productName = `SamsungTv`;
console.log(typeof productName);

const isAvailable = false;
const isYouOnline = true;

console.log(typeof isYouOnline);
//undefined
let productPrice;

console.log(typeof productPrice);

//null

let data = null;

console.log(typeof data); //null type ka type object milega(bug)


//NOTE Non Primitive array and object ;

//NOTE ordered list of values which is stored in a single variable , in js array can include any data type.

let friends = ['rohan', 'amit' ,'shubham' ,1 , true];

//NOTE Object stores the data in key and value pair ; 
const phoneDetails = {
    phonePrice : '50k',
    color : 'black'
}

const productDetails = {
    productName  : "Rin",
    price : 100 ,
    discountPrice : 80 
}

//NOTE Operators ;

//ya toh value pr operate hoga ya variable
// console.log(40+60);

// let itemprice = 100 ;
// let itemPrice2 = 200 ;
// console.log(itemprice + itemPrice2);


//NOTE Airthmatic Operators ;
//NOTE (+ , - , / , % , * , ** , );
console.log(4+4);  
console.log(4-1);
console.log(4*4);
console.log(2**2);
console.log(2/2);
console.log(10%4);

console.log('My' + ' ' + 'Name' + " " + 
    'Rohan'
);
//NOTE Assignment Operators ;

//NOTE  = , += , -= , *= , **= , /= 

let countryName = 'India';

// add and assign (+=)

let a = 10;
//  a = a + 10 ;

 a += 10 ;
 console.log(a)

 let b = 20 ;
 b -= 10 ;
 console.log(b);


 //Comparison Operators 
//  ==  , === , != , !== , > , < , >= , <= 

//NOTE == double equal (LOOSE EQUALITY) ;

console.log(10  == '10') ; 
console.log(10 === '10') //false //strict equality

//not equal or strict not equal 

console.log(10 != '10') ; 
console.log(10 !== '10') ;
console.log(5 !== 5) ;
console.log(5 > 10);
console.log(5 < 10);
console.log(5 >= 5);
console.log(5 <= 5);



//NOTE logical Operators ;
//NOTE && || ! 
let username = 'ritesh@123'
let password = 'ritesh@123'
console.log(5 > 10 && 2  < 5) ;
console.log(username === 'ritesh@123' && password === 'ritesh@123');

// let user = 'banwari'
// console.log(!user) ;

console.log(!false)

// console.log('ritesh' && 5);


//NOTE unary operators 
// pre increment , post increment , pre decrement , post decrement 

let z = 5 ;
//pre increment pehle increment hoga phir variable ki value use hogi
console.log(++z);
//post increment pehle use hoga phir increment hoga
console.log(z++);
console.log(z);

let y = 13 ;
console.log(++y + y++); 
//NOTE   15 + 17 => 32
console.log(y++ +  ++y);

//TYPE CONVERSION AND TYPE COERSION :

//TYPE CONVERSION => '1' => 1
//NOTE in type conversion we can convert a type into another type using some inbuilt function (explicit ==> developer krta hain)
console.log(Number('1234'));
console.log(String(true)) ;

//kuch values asi hoti hain jab aap inko boolean main convert karte ho to yeah true or false deti hain ;

//NOTE TRUTHY AND FALSY  VALUES ;

let userr ;
console.log(Boolean(userr)) //undefined = false
console.log(Boolean(null)) //null false ;
console.log(Boolean(false)) //false 
console.log(Boolean(0)) //false ;
console.log(Boolean(-0)) //false ;
console.log(Boolean('')) //false; 
console.log(Boolean(NaN)) //false;

console.log(Boolean('data')) ;//true
console.log(Boolean(-4)) //true

//  console.log(typeof NaN)
// NaN = type number


//TYPE COERSION : 
//kuch operation hum ase implement karenge   jab wo execute honge to js automatically type convert kredega  (js  karega ==> implicit)

console.log(5 + '5') ;
console.log(5 - '2') ;
console.log(true + true) ;
console.log('5' == 5);
console.log(false + false);
console.log(5 - '-2');
console.log(null + null) ;
console.log(undefined + undefined);
console.log(+'5'); //imp


//NOTE truthy and falsy value : 




//NOTE type conversion and coersion :

