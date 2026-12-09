
// for(let i = 0; i < txt.length; i++){
//     if(txt.slice(i, i + 12) === 'World War II'){
//        alert('Yes found');  
//        found = true; 
//     }
// };

// if(!found){
    //     alert('not found')
    // };


//     let txt = `The New Yorker magazine doesn't allow the phrase World War II.They say it should
// be "the Second World War." So let's search the following sentence for the banned characters
// and replace them with the phrase that the New Yorker prefers.`;
    
// for(let i = 0; i < txt.length; i++){
//     if(txt.slice(i, i + 12) === 'World War II'){
//      txt = txt.slice(0, i) + 'Second world war' + txt.slice(i + 12);  
//     }
// };

// console.log(txt);




    let txt = `The New Yorker magazine doesn't allow the phrase World War II.They say it should
be "the Second World War." So let's search the following sentence for the banned characters
and replace them with the phrase that the New Yorker World War II prefers.`;

let finding = txt.indexOf('mera pakistan');

console.log(finding);

let findLast = txt.lastIndexOf('World War II');

console.log('findLast',findLast);



