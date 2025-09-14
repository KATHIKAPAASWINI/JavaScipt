//use of let and var keyword
// let is block scope we can acess only with in block
// let example
{
    let name="user"
    console.log(name)
}
console.log(name) // here we geterror that name not defined
//for more security to avoid errors "let" is used in realtime projects

//var variable
{
    var name="luckky"
    console.log(name)
}
console.log(name)  // it will be accessin this lined and also used in entire program

// constant
//in real time constant keyword used mostly bcz of unknown persons not to change the value of constant
const pi=3.14 
//pi=4.2 we cant change value but 
console.log(pi*2)//we can modify the value
console.log(pi)
