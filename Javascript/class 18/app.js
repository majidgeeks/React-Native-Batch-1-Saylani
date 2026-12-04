// let arr = ['arshad', 'faisal'];
// let user = prompt('A')

// toLowerCase
// toUpperCase

// let str = 'Arshad';

// console.log('str',str);


// let change = str.toLowerCase();

// console.log('change',change);

let cleanestCities = ['islamabad', 'LAHORE', 'Multan', 'Faisalabad','Rawalpindi'];

let user = prompt('enter city name');

for(let i = 0; i < cleanestCities.length; i++){
    if(cleanestCities[i].toLowerCase() === user.toLowerCase()){
        alert('yes it is one cleanest city');
    }
}
