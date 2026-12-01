//arrays
//srtings 
//         12345678
let str = "dipanshu"
console.log(str)

console.log(str[0])

console.log(str[7])

console.log(str.length)

let str2='nitin'
str2="abc@123"

//string interpolation /string concatination
let fn = "dipanshu"
let ln = "chawde"

// my first name is dipanshu and my last name is chawde

console.log(`my first name is ${fn} my last name is ${ln} ....`)

console.log("my first name is "+fn+" my last name is "+ln)

let x=10
let y=20
let z="aa"
let j ="bb"
console.log(x+y)
console.log(z+j)
console.log(x+z)
console.log(z+x)

let city = "ahilyanagar"

//0  1  2  3  4  5  6  7  8  9  10
//a  h  i  l  y  a  n  a  g  a  r

console.log(city)
console.log(city.length)

//        01234567
let nm = "dipanshu"
console.log(nm.length)
//  (0  ;  i<8 ;i++)
for(let i=0;i<nm.length;i++){
    console.log(nm[i])
}

//upper case lower case 

nm = "DipaNSHu chAWde"

console.log(nm.toUpperCase())
console.log(nm.toLowerCase())

//includes()

nm="dipanshu chawde"
console.log(nm.includes('dip'))
console.log(nm.includes('nshu'))
console.log(nm.includes('pas'))
console.log(nm.includes("hu c"))

//indexOf()

console.log(nm.indexOf("d"))
console.log(nm.indexOf(" "))

console.log(nm.indexOf("z"))

//startswith(), endswith()
nm="Dipanshu chawde"
console.log(nm.startsWith("d"))
console.log(nm.startsWith("D"))
console.log(nm.startsWith("Dip"))
console.log(nm.startsWith("Dipp"))

console.log(nm.endsWith("e"))
console.log(nm.endsWith("wde"))

console.log(nm.endsWith("wwde"))


//repeat
let n="aditya"

console.log(n.repeat(3))

for(let i =1;i<5;i++){
    console.log(" * ".repeat(i))
}