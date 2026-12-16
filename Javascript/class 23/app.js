// let today = new Date();

// console.log(typeof(today));

// let day = today.getDay();
// let date1 = today.getDate();
// let year = today.getFullYear();

// console.log('day',day);
// console.log('date1',date1);
// console.log('year',year);

// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];


// console.log();


// let month = today.getMonth();

// // console.log(month + 1);

// let hours = today.getHours();

// // console.log(hours);

// let minute = today.getMinutes();
// let seconds = today.getSeconds();
// let mili = today.getMilliseconds();
// let time = today.getTime();

// console.log('minute',minute);
// console.log('seconds',seconds);
// console.log('mili',mili);
// console.log('time',time);


var doomsday = new Date("June 30, 2035");

var today = new Date();

let msToday = today.getTime();

let msDooms = doomsday.getTime();

let msDiff = msDooms - msToday;

// console.log(msDiff);

let dDiff = Math.floor(msDiff / (1000 * 60 * 60 * 24));

console.log(dDiff);








