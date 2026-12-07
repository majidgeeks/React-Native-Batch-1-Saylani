// let str = 'Hello world';

// // console.log(str.length); 

// let copyStr = str.slice(0, 5);

// let check = str.slice(5, 2)
// // console.log(check);


// // console.log(copyStr)

// let copy2 = str.slice(-7,-1 );

// // console.log(copy2)


// let str = 'somechars';

// let first = str.slice(0, 4);
// console.log(first);


// let second = str.slice(4, 5).toUpperCase();
// console.log(second);


// let third = str.slice(5)
// console.log(third);

// let newStr = first + second + third

// console.log(newStr);


// let newFirst = str.slice(0, 1).toUpperCase();

// let newSecond = str.slice(1);

// // let str2 = newFirst + newSecond;

// let str2 = `${newFirst}${newSecond}`

// console.log(str2);


// let user = prompt('plz enter month');

// let month = '';

// if(user.length >= 3){
//     month = user.slice(0, 3);
// }

// console.log(month);


let str = prompt('enter your full name');

for(let i = 0; i < str.length; i++){
    console.log(str[i]);
    
    if(str.slice(i, i + 2) === "  "){
console.log('str.slice(i, i + 2) === "  "',str.slice(i, i + 2) === "  ");
     
        alert('doube space not allowed')
        break;
    }
}



