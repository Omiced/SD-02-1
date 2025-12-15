// Refer to Task 4 in your Instructions to complete this task

for (let i = 0; i < 1; i++) {
    console.log("This is Task Four!");
  };

  for(let number = 1; number <= 105; number++){
   
    
    if (number % 3 === 0 && number % 5 === 0 ){
      console.log(`FizzBuzz`)
    } else if(number % 3 === 0  ){
      console.log(`Fizz`)
    } else if(number % 5 === 0){
      console.log(`Buzz`)
    } else if ( number % 7 === 0){
      console.log (`Woof`)
    } else console.log(number)
    
}

