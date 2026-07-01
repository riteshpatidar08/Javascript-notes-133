// const fuel = {
//   fuelType: 'petrol',
//   fuelPrice: 117,
//   'five hundred': 500,
// };
// //key , value
// // key + value = property
// //operation value fetch , key ki update krna , nayi key value pair add krna

// //DOT NOTATION , bracket notation ;
// console.log(fuel.fuelType); //value read krna

// //update the fuelType ;
// fuel.fuelType = 'Deisel';
// console.log(fuel);

// //add new key-value pair
// fuel.fuelCompany = 'HP';
// console.table(fuel);

// console.log(fuel.variant); //undefined

// // console.log(fuel.five hundrend)

// // bracket notation : ['key']
// console.log(fuel['five hundred']);

// //dynamically keys ki value ko fetch krna kisi program k basis par;

// let key = 'fuelPrice';

// console.log(fuel[key]);

// const mydetails = {
//   firstName: 'test',
//   age: 24,
//   city: 'jaipur',
//   info: function () {
//     console.log('hello');
//   },
// };

// function knowAboutMe(key) {
//   console.log(mydetails[key]);
// }
// knowAboutMe('firstName');

// //NOTE bracket notation vs dot notation  ;

// mydetails.info();
// console.log(typeof [1, 2, 3, 4]);

// // [1,2,3,4].push()

// // console.log(console)

// //Object Method :

// //NOTE Object.keys()
// //object ko loop karskta hu
// const keys = Object.keys(mydetails);
// keys.forEach((key) => {
//   console.log(`${key} : ${mydetails[key]}`);
// });

// //NOTE Object.values() ;

// console.log(Object.values(mydetails));

// //NOTE Object.entries //output : [[name,test],[age , 24],[city , jaipur],[info , f]];

// const entriesOutput = Object.entries(mydetails);

// //2nd way to loop the object ;
// entriesOutput.forEach((el) => {
//   console.log(el);
//   //   const key = el[0];
//   //   const value = el[1];
//   const [key, value] = el;
//   console.log(`${key} : ${value}`);
// });

// // firstName : test
// // age   : 23

// //NOTE object.freeze ;

// const userDetails = {
//   password: '234324',
//   keys: 'fdslj34224342332',
// };

// // Object.freeze(userDetails);

// // userDetails.password = '434434'; //and existing change nhi hogi
// // userDetails.name = 'test';  //nayi add nhi hoga

// // console.log(userDetails)

// //Object.seal();

// Object.seal(userDetails);
// userDetails.password = '434434'; //NOTE existing ki value ko update krskte hain.
// userDetails.name = 'test'; //NOTE nayi property add nhi hogi

// console.log(userDetails);

// //OBJECT.assign

// //merge

// const frontend = {
//   progammingLang: 'JS',
//   framework: {
//     framework1: 'vue',
//     framework2: 'angular',
//   },
// };

// const backend = {
//   framework: 'express',
// };

// // const newObj = Object.assign(frontend , backend);

// // console.log(newObj);
// // console.log(frontend)

// // console.log(backend);

// // // const obj = {
// // //     name : 'ritesh',
// // //     name : 'amit'
// // // }

// // // console.log(obj.name)

// const cloneFrontend = Object.assign({}, frontend); //shallow copy 1st level tak hi copy banegi
// console.log(cloneFrontend);

// cloneFrontend.framework.framework1 = 'react'; //nested level change will show in both the object
// cloneFrontend.progammingLang = 'Python'; //first level , change only show in the clonefrontend

// console.log(frontend);
// console.log(cloneFrontend);

// //check specific property exist on the object ;
// console.log(cloneFrontend.hasOwnProperty('fdskjf'));

// //array //string //object :

// //destructuring and spread operator and rest operator //react . node ;

// //extract the value of array and object into a variable ;

// //array ki destructuring index k basis par hoti hain ;
// const arr = [1, 2];

// const [one, two] = arr;

// const [name, email, password] = ['test', 'test@gmail.com', '32432rdsfkfj'];

// console.log(name, email, password);

// console.log(one, two);

// // const one = arr[0];
// // const two = arr[2];

// //NOTE VARIATION OF DESTRUCTURING IN AN ARRAY :::::::

// //1 element ko skip ;
// const [productName, , companyName] = ['TV', 455666, 'LG'];
// console.log(productName, companyName);

// //2 nested array destructuring ;
// // const [a, b, [c, d, [e, f, [g, h]]]] = [1, 2, [3, 4, [5, 6, [7, 8]]]];
// // console.log(a, b, c, d, e, f, g, h);

// //3 swap two variables :

// let a = 4;
// let b = 5;

// [b, a] = [a, b]; //[4,5]

// console.log(a, b);

// //object destructuring ;

// const cricket = {
//   players: 11,
//   teams: 2,
//   venue: 'mumbai',
//   groundCapacity: '40k',
//   teamsName: {
//     Asia: ['India', 'Bangladesh', 'srilanka'],
//   },
// };

// const {
//   venue,
//   teams,
//   teamsName: { Asia },
// } = cricket;

// console.log(Asia);


// //NOTE variation nested object 
// const newObjofValues = {
//     a : 1 ,
//     b : 2 ,
// }

// //NOTE rename the keys :

// const {a : aa , b : bb} = newObjofValues ;
// console.log(aa,bb)


// //default value
// const [loading , pending  , error = '500'  ] = [true , false,'400'];
// console.log(error)


// // error ==> undefined ==> 500 
// //default values in object ;


// //rest operator ::::

// const 
//rest operator ...
// const [a,b,...rest] = [1,2,3,4,5,6,7] ;
// console.log(a,b,rest)

const   {name , ...rest}   =   {name : "ritesh"  , city : "jaipur", pincode : 302018};

console.log(name , rest) ;


//REST PARAMETER : 

function test(greet, ...names ){
console.log(greet , names)
}

test('hello' , 'ritesh','nikhil','shubham')



