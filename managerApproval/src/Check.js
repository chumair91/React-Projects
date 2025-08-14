let number=[1,2,3,4,5,6,7,8,10];
 
function isEven(number){
return number%2===0;
}
for (let index = 0; index < number.length; index++) {
   let result= isEven(number[index]);
    console.log(result);
    
    
}