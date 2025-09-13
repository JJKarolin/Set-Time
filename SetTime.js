console.log("Task 1");
console.log("Task 2");
console.log("Task 3");
// 
// console.log("Task 1");
// setTimeout(()=>{console.log("Task 2")},5000);
// console.log("Task 3")

// 
try
{
let count = 10;
function countdown()
{ 
    
    if(count > 0)
        setTimeout(countdown,1000);
    else
        console.log("Time's Up")
}
countdown()
}
catch(err)
{
  console.log(err.message);
}
