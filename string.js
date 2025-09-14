// string is sequence of character reprs by single('') or(" ") index start with "0"
//declaration of String
let name="aswini reddy"
console.log(name[5]) // how to acces the string
console.log(name.length) // finding the length of string
console.log(name[name.length-1]) //to find last charcter

//METHODS OF STRING

//Trim
let user="  aswini  "
console.log(user.length)
user.trim()
console.log(user.length) // same lenth as output  bcz string immutable
let NewString=user.trim() // we can only modify by new string not exsisting string
console.log(NewString.length)

//toUpperCase
let a="aswini"
let newa=a.toUpperCase()
console.log(newa)

//toLowerCase
let b="BEAUTY"
let newb=b.toLowerCase()
console.log(newb)

//concatination
let fname="ashu"
let lname="Reddy"
let newuser=fname+lname // to get space b/w the write (fname+" "+lname)
console.log(newuser)

//STRING TEMPLATE
let salary=10000
let employee="ram" //to get (my name is ram and my salary is 10000)
console.log("my name is " +employee+ " and my salary is "+salary+"")
console.log('my name ${employee} and my salary is ${salary}')

//CONVERTING STRING TO NUMBER
let num1="45"
let num2="56"
let total=+ num1 + + num2
console.log(total)

//CONVERTING NUMBER TO STRING
let num=23
num=23+" "
console.log(typeof num)