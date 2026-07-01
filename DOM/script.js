// console.log(document);

//dom manipulation select karna

//5 methods jo document par call hogi :

// const headingTags = document.getElementsByTagName('h1');
// console.log(headingTags); //ek htmlCollection :jiskko main loop nhi krskta

// kab krta hu jab main isko array main convert krdu
// const h1elements = [...headingTags];
// console.log(h1elements);

// h1elements.forEach((tag) => {
//   tag.className = 'heading';
// });

// console.log(headingTags[0]);
// console.log(headingTags[1]);

//NOTE getElementsByClassName ; => HTMLCollection
//NOTE getElementById ; ==> ya bhi ek element return hoga ;
//NOTE querySelector
// const para = document.querySelector('.para');
// console.log(para)
//NOTE querySelector all

// const paraAll = document.querySelectorAll('.para');
// console.log(paraAll)

// paraAll.forEach((tag)=>{
//     console.log(tag.textContent)
// })

//TASK : meeeting schedular using the toLocalString;

//NOTE NODELIST VS HTMLCOLLECTION ;

//NOTE STEP 1 => SELECT ;
//NOTE CONTENT READ / UPDATE KRNA ;

//read the content of both the tags ;
const headingFirst = document.getElementById('name_first');

// h1 ===> headingFirst type object /// properites / method
console.log(headingFirst);
console.dir(headingFirst);

//content => read

// 1. textContent ;
console.log(headingFirst.textContent);
console.log(headingFirst.innerText);
console.log(headingFirst.innerHTML);
headingFirst.innerHTML = '<div><p>hello</p></div>';
headingFirst.innerText = '<div><p>hello</p></div>';
// 2. innerText;

// 3. innerHTML

// const usersData = [
//   { userName: 'Rohan', email: 'rohan@gmail.com' },
//   {
//     userName: 'Rohit',
//     email: 'rohit@gmail.com',
//   },
// ];

// const container = document.getElementById('container');

// usersData.forEach((data) => {
//   container.innerHTML = `<div><p>${data.userName}</p></div>`;
// });

{
  /* <div>
  <div><p>name</p><p>email</p></div>
  <div><p>name</p><p>email</p></div>
</div> */
}

//img src ? //a href ?
const image = document.getElementById('image');

console.dir(image);
image.src =
  'https://cdn.zeptonow.com/production/ik-seo/tr:w-470,ar-2400-2400,pr-true,f-auto,q-40,dpr-2/cms/product_variant/c9117a6c-73ef-4df7-b6fa-c3e3507f3d99/Sunpure-Refined-Sunflower-Oil-Pouch.jpeg';

const link = document.getElementById('link');
console.log(link.innerText);
console.log(link.href);

let companyName = 'Zepto';

if (companyName === 'Zepto') {
  link.innerText = 'Zepto';
  link.href = 'https://www.zepto.in';
}

const inputEl = document.getElementById('firstname');

console.log(inputEl.value);

const inputCheckbox = document.querySelectorAll('input[type=checkbox]');

console.log(inputCheckbox);

inputCheckbox.forEach((checkbox) => {
  if (checkbox.checked) {
    console.log(checkbox.value);
  }
});

//form banana with all the input types unki values ko console krna hain


//carousel
//model
//drawer
//popover
//dropdown