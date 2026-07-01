// //NOTE MATH OBJECT :

// //round ;

// console.log(Math.round(4.5));  //upper value

// console.log(Math.round(4.4)); //lower value
// console.log(Math.round(4.0)); //4

// console.log(Math.round(4.9)); //5

// // .1 => .4 lower number
// // .5 => .9 higher number

// //NOTE Math.floor
// console.log(Math.floor(4.9))
// console.log(Math.floor(4.1));

// // 4 5X

// //NOTE Math.ceil
// console.log(Math.ceil(4.1)) //5

// //NOTE Math.trunc
// console.log(Math.trunc(4.9))
// console.log(Math.trunc(4.1))

// console.log(Math.floor(-4.5)); //-5
// console.log(Math.trunc(-4.5));

// //NOTE Math.max

// console.log(Math.max(1,2,3,4,5,6,7));

// //NOTE Math.min

// console.log(Math.min(1,2,3,4,5,6)) ;
// const arrr = [ 1,2,3,4,5,6,7];

// console.log(Math.max(...arrr))
// console.log(Math.min(...arrr));

// // [1,2,3,4,5] => []

// console.log(Math.abs(5));

// //Math.random();

// console.log(Math.floor((Math.random() * 10)+1));

// //NOTE range minimum and maximum 20 50 => generate random number in between this range :
// //NOTE  include min and max number also

// console.log(Math.sqrt(25));
// console.log(Math.pow(3,3))

// // 0.5 * 10 => 5

// const dateAndTime = new Date(); //constructor function //always return an object

// console.log(dateAndTime)

// // Tue Jun 16 2026 18:29:07 GMT+0530 (India Standard Time)

// console.log(dateAndTime.getFullYear());
// console.log(dateAndTime.getMonth());

// const date = new Date(1781615199956);
// console.log(date)

// // const customTimeAndDate = new Date(year , month , date , day , hours , minutes , seconds);
// // 0 = sun  , 6 = sat
// const customTimeAndDate = new Date(1997 , 7 , 8 , 8 , 40 , 60);
// console.log(customTimeAndDate) ;

// //age calculator ;

// const birthDate = new Date(1995 , 6 , 20);
// console.log(birthDate);

// console.log(birthDate.getFullYear());
// const currentDate = new Date();
// console.log(currentDate.getFullYear())

// const newDatee =  new Date();
// console.log(newDatee);

// newDatee.setMonth(7);
// console.log(newDatee) ;

// newDatee.setDate(10);
// console.log(newDatee);

// //formatting method ;

// console.log(timeOf.toDateString());
// console.log(timeOf.toTimeString());
// console.log(timeOf.toISOString());

// console.log(timeOf.toLocaleString('ja-JP'));
// console.log(timeOf.toLocaleDateString('hi-IN'));
// console.log(timeOf.toLocaleTimeString('hi-IN'));

const timeOf = new Date();
console.log(
  timeOf.toLocaleString('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second : "2-digit",
    timeZoneName: 'long',
  })
);
// amit -->   timezone : Asia/Kolkata ---> meeting generate ;
// nirma ---> timezone : Asia/Tokyo ---> meeting generate ;
// {
//     weekday: "long",
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//     hour: "2-digit",
//     minute: "2-digit"
//   })

// const users = [{username : 'amit' , timeZone : "Asia/Kolkata"}]
// );
