// // // function handleClick (){
// // // const btn =    document.createElement('button');
// // // btn.textContent = `New Button`
// // // document.body.appendChild(btn)
// // // }

// // // const btn = document.getElementById('button');

// // // console.dir(btn);

// // // btn.onclick = function () {
// // //   alert('this event is set using js');
// // // };

// // // btn.onclick = function () {
// // //   console.log('helloooooooooooooo');
// // // };

// // // addEventListener useFull imp

// // // btn.addEventListener('click', (e) => {
// // //   console.log(e.target);
// // //   console.log(e.type) //information about the event
// // //   console.log('this is handled by event listener');
// // // });

// // // btn.addEventListener('mousenter', () => {
// // //   document.body.style.backgroundColor = 'red';
// // // });

// // // btn.addEventListener('mouseleave', () => {
// // //   document.body.style.backgroundColor = 'white';
// // // });

// // // addtoCart ==> icon badge increase

// // //mouse enter vs mouseover => kisi ek kya hoga event bubbling hoga

// // const form = document.getElementById('form');

// // // console.log(form);
// // // form.addEventListener('submit', (e) => {
// // //   e.preventDefault(); //always use this in the first line of the handler function
// // //   const firstname = document.getElementById('firstname');
// // //   const email = document.getElementById('email');
// // //   const obj = {
// // //     firstname: firstname.value,
// // //     email: email.value,
// // //   };

// // //   console.log('form submmitteddd successsfullly ', obj);
// // // });

// // //NOTE firstname , //NOTE lastname  , //email , //gender radio button
// // //male female option

// // ///SUBMIT ==> FORM PAR values ==> object ==> backend ;

// // //change , input

// // const inputEl = document.getElementById('firstname');

// // inputEl.addEventListener('input', (e) => {
// //   // console.log('event is triggered');
// //   // const data = {
// //   //   [e.target.name] : e.target.value
// //   // } //very use ful in react
// //   const p = document.getElementById('error');

// //   if (e.target.value.length < 8) {
// //     p.innerText = 'Name must be alteast 8 character';
// //   } else {
// //     p.innerText = '';
// //   }

// //   console.log('input', e.target.value);
// //   console.log(e.target.value.length);
// //   // console.log(inputEl.value);
// // });

// // inputEl.addEventListener('change', (e) => {
// //   console.log('change', e.target.value);
// // });

// // inputEl.addEventListener('focus', () => {
// //   inputEl.style.backgroundColor = 'yellow';
// // });

// // inputEl.addEventListener('blur', () => {
// //   inputEl.style.backgroundColor = 'white';
// // });

// // // let validForm = true ;
// // //firstname=> validForm = false alert('firstname is required)
// // //lastname
// // //email
// // //gender
// // //  validate krna hain
// // // if(validform){
// // //   submit
// // // }

// const firstname = document.getElementById('firstname');
// const lastname = document.getElementById('lastname');
// const email = document.getElementById('email');
// const gender = document.querySelectorAll('input[type=radio]');

// const firstnameError = document.getElementById('error_firstname');
// const lastnameError = document.getElementById('error_lastname');
// const emailError = document.getElementById('error_email');
// const genderError = document.getElementById('error_gender');

// const form = document.getElementById('form');

// form.addEventListener('submit', (e) => {
//   e.preventDefault();

//   let isValidForm = true;
//   if (firstname.value.trim() === '') {
//     alert('firstname is required');
//     isValidForm = false;
//   } else if (firstname.value.trim().length < 2) {
//     alert('name will greater than 2 character');
//     isValidForm = false;
//   }

//   if (lastname.value.trim() === '') {
//     alert('lastname is required');
//     isValidForm = false;
//   }

//   if (email.value.trim() === '') {
//     alert('Email is required');
//   } else {
//     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     const isValidEmail = emailPattern.test(email.value.trim());
//     if (isValidEmail) {
//       alert('Email is valid');
//     } else {
//       alert('Email is invalid');
//       isValidForm = false;
//     }
//   }

//   if (!gender[0].checked && !gender[1].checked) {
//     alert('Please select a gender');
//     isValidForm = false;
//   }
//   console.log(gender[0].checked);
//   console.log(gender[1].checked);

//   let isChecked;
//   if (gender[0].checked) {
//     isChecked = 0;
//   } else {
//     isChecked = 1;
//   }

//   let data;
//   if (isValidForm) {
//     data = {
//       firstname: firstname.value,
//       lastName: lastname.value,
//       email: email.value,
//       gender: gender[isChecked].value,
//     };
//   } else {
//     console.log('Please fill all the required fields');
//   }
//   console.log(data);
// });

//NOTE key events ::

// document.body.addEventListener('keypress', (e)=>{
//   console.log(e)
// })
const box = document.getElementById('box');
// box.style.transform = 'translate(500px , 500px)'
let x = 0;
let y = 0;
document.body.addEventListener('keydown', (e) => {
  let stepSize = 40;

  console.log(x);
  if (e.key === 'ArrowRight') {
    box.textContent = '🚶‍➡️';
    x += stepSize;
    console.log(x);
    box.style.transform = `translate(${x}px  , ${y}px)`;
  } else if (e.key === 'ArrowLeft') {
    box.textContent = '🚶';
    x -= stepSize;
    box.style.transform = `translate(${x}px , ${y}px)`;
  } else if (e.key === 'ArrowDown') {
    y += stepSize;
    box.style.transform = `translate(${x}px , ${y}px)`;
  } else if (e.key === 'ArrowUp') {
    y -= stepSize;
    box.style.transform = `translate(${x}px , ${y}px)`;
  }
});

// window.open('https://www.google.com')\
// document.body.addEventListener('keyup' , (e)=>{
// console.log(e)
// })


//select kaise krte hain
//NOTE  events [ submit , input , change , click ]::

//NOTE openWeather , todo list 


//NOTE synchronous code vs async code ????

//NOTE if js is only synchrnous how it manages the async code ???

