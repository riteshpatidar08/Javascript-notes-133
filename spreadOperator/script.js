//NOTE SPREAD OPERATOR (...) ;

//unpack krna  ;

// const arr = [1,2,3,4];

// console.log(...arr) //1,2,3,4

//Array

//TO create a shallow copy ;
//only create a copy of first level not nested ones ;
//Shallow copy is the copy of first level in non primitive data types ;
const arr = [1, 2, 3, 4, [5, 6]];

const newArr = [...arr];

console.log(arr);
console.log(newArr);

newArr[4][0] = 100; //nested level change //apply in both because spread operator only copies the values of first level

console.log(newArr);
console.log(arr);

// const fruits = ['apple' , 'grapes'];
// const newFruits = fruits ;  // #455 ;

// newFruits[0] = 'mango';

// console.log(fruits)
// console.log(newFruits)

//note use Case 2 - we can merge two arrays to create a new one :

const tools = ['VsCode', 'Sublime'];
const language = ['java', 'js'];

//add new value to the start and end ;
const updateLanguage = ['python', ...language, 'js', 'ruby'];
console.log(updateLanguage);
const toolLanguages = [...tools, ...language];

console.log(toolLanguages);

//NOTE object main implement kar hain :

//NOTE TOPICS COMPLETED
//NOTE INTRO
//NOTE DATA TYPES
//NOTE OPERATOR
//NOTE TRUTHY AND FALSY
//NOTE TYPE CONVERSION AND COERSION
//NOTE TEMPLATE STRING
//NOTE CONDITIONAL STATEMENT
//NOTE LOOPS
//NOTE FUNCTIONS
//NOTE SCOPE
//NOTE HOISTING
//NOTE ARRAY METHODS
//NOTE OBJECT METHODS
//NOTE  DESTRUCTURING
//NOTE SPREAD OPERATOR
//NOTE REST OPERATOR/REST PARAMTER
//NOTE UPCOMING : MATH METHODS , DATE METHOD , NUMBER METHODS  SET ,  MAP  ,DOM (UI INTERACTION)

// JavaScript Assignment: Object Destructuring & Spread Operator

// Given Object

const employee = {
  id: 501,
  personalInfo: {
    firstName: 'Aman',
    lastName: 'Sharma',
    age: 28,
    contact: {
      email: 'aman.sharma@gmail.com',
      phone: '9876543210',
    },
  },

  address: {
    current: {
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: 302001,
    },
    permanent: {
      city: 'Kota',
      state: 'Rajasthan',
      pincode: 324001,
    },
  },

  company: {
    name: 'TechNova Solutions',
    designation: 'Frontend Developer',
    salary: {
      monthly: 55000,
      yearly: 660000,
    },
  },

  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],

  projects: [
    {
      name: 'E-Commerce Website',
      duration: '4 Months',
      techStack: ['React', 'Redux', 'Tailwind'],
    },
    {
      name: 'Job Portal',
      duration: '3 Months',
      techStack: ['Node.js', 'Express', 'MongoDB'],
    },
  ],
};

const {
  address: {
    current: { city, state },
  },
} = employee;

console.log(city , state)
// Tasks

//NOTE  Destructuring Tasks

// 1. Extract "firstName" and "lastName".
// 2. Extract "age".
// 3. Extract "email" from the nested object.
// 4. Extract "phone" and rename it as "mobileNumber".
// 5. Extract current city and state.
// 6. Extract permanent city.
// 7. Extract company name.
// 8. Extract designation.
// 9. Extract monthly salary.
// 10. Extract yearly salary and rename it as "annualSalary".
// 11. Extract first skill and remaining skills separately.
// 12. Extract first project's name.
// 13. Extract first project's duration.
// 14. Extract second project's tech stack.
// 15. Extract a property called "experience" with a default value of "2".

//NOTE Spread Operator Tasks

// 16. Create a copy of the employee object.
// 17. Add a new property "experience: 4".
// 18. Add a new property "linkedin".
// 19. Update monthly salary to "65000".
// 20. Update current city from Jaipur to Delhi.
// 21. Add a new skill "TypeScript".
// 22. Create a new object containing all employee details and add "isActive: true".
// 23. Merge the following object into employee:

// const extraInfo = {
//   department: "Engineering",
//   joiningYear: 2024,
// };

// 24. Create a copy of the first project and change its duration to "6 Months".

// Challenge Tasks

// 25. Create the following object using only destructuring and spread operator:

const personInfo = {
  fullName: "Aman Sharma",
  city: "Jaipur",
  company: "TechNova Solutions",
  designation: "Frontend Developer",
  totalSkills: 5
}

// 26. Write a function that destructures values directly in its parameter and returns:
function printDetails({fullName , company,designation}){
  console.log(`${fullName} works as a ${designation} at ${company}`)
}
printDetails(personInfo)
// "Aman Sharma works as a Frontend Developer at TechNova Solutions."

// Bonus Challenge

// Without using direct property access ("employee.personalInfo.firstName" etc.), create a new object:

// {
//   name: "Aman Sharma",
//   email: "aman.sharma@gmail.com",
//   city: "Jaipur",
//   salary: 55000,
//   primarySkill: "HTML"
// }
