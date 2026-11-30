// let arr = [1,2,3,4,5];

// let arr2 = []

// for(let i = 0; i <= 5; i++){
//     if(i === 3){
//         continue;
//     }
//     console.log(i);
// }

// let std1 = ['ahmed', 'ali', 'saboor', 'ghulam', 'asmat'];

// let newStd = [];

// for(let i = 0; i < std1.length; i++){
//     if(std1[i] === 'saboor'){
//         continue;
//     }
//     console.log(std1[i]);
    
// }

// for(let i = 0; i < std1.length; i++){
//     if(std1[i] === 'saboor'){
//      newStd.push(std1[i])
//     }
// };

// console.log(newStd);


// Nested loop

// let std1 = ['ahmed', 'ali', 'saboor', 'ghulam', 'asmat'];
// let std2 = ['ahmed h', 'm ali', 'saboor hussain', 'ghulam ali', 'asmat hussain'];




// for(let first = 1; first < std1.length; first++){ // outer
//     console.log('first',std1[first]);
//    for(let second = 1; second < std2.length; second++){ // inner
//     console.log('second',std2[second]);
//    }

// }




// for(let first = 1; first <= 5; first++){ // outer 
//     console.log('first',first);
//    for(let second = 1; second <= 5; second++){ // inner
//     console.log('second',second);
//    }

// }


// for(let i = 1; i <= 10; i++){ // outer
//     console.log(i);
//     for(let j = 1; j <= 10 ; j++){
//         console.log(j);
        
//     }
// }



for(let i = 1; i < 10; i++){
    document.write('<br>');
    for(let j = 1; j <= i; j++){
        document.write(j);
    }
}