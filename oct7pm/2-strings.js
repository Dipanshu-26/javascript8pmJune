
// trim()
    //action=> remove the space from start and end
    //return => new string

let q1="   goa    "
let q2 = q1.trim()
console.log(q2)
console.log(q1.length)
console.log(q2.length)

// trimStart()
    //action => remove the space from start
    //return => new string

q1="   goa    "
q2=q1.trimStart()
console.log(q2)
console.log(q1.length)
console.log(q2.length)

//trimEnd()
    //action => remove the space from last/end
    //return => new string
q1="   goa    "
q2=q1.trimEnd()
console.log(q2)
console.log(q1.length)
console.log(q2.length)

//padStrt() padEnd()

q1 = "goa"
console.log(q1.padEnd(7,"$"))
console.log(q1)
console.log(q1.padEnd(7,"$"))
console.log(q1.padEnd(7," "))
console.log(q1.padStart(7," "))



//split()
    //action=>splits string in to array on given parameter
    //return=>array
let q3 = "dipanshu"    

let q4=q3.split("")
console.log(q4)

q3 = "dipanshu@chawde@pune"     //["dipanshu","chawde","pune"]

q4=q3.split("@")
console.log(q4)

let price = "₹10000"
let p2=price.split("₹")
console.log(p2)

let q5="dipanshu"
console.log(q5.split("").reverse().join(""))

let revStr=""
for(let i=0;i<q5.length;i++){
    revStr=q5[i]+revStr
}
// ""d ==>d
// i+d ==>id 
// p+id  ==> pid 
// ...
console.log(revStr)

//replace() replaceAll()
let str="i am learning javascript and Javascript is nice."

console.log(str.replace("javascript","python"))
console.log(str.replace("Javascript","python"))

str="i am learning javascript and javascript is nice."
console.log(str.replaceAll("javascript","python"))


//concat()
    //action=>concatinate strings
    //return=>new concatinated string

let a="dipanshu"
let b = "chawde"
console.log(a.concat(b))
console.log(b.concat(a))

//slice()
    //stringName.slice(startPostion, endPosition(not included))
    //action=>slice string
    //return => sliced string



 //0   1   2   3   4   5   6   7   8   9   10
 //a   h   i   l   y   a   n   a   g   a   r  
//-11 -10 -9  -8  -7   -6  -5 -4   -3  -2  -1

let city="ahilyanagar"

console.log(city.slice(2,7))   //ilyan
console.log(city.slice(0,9))
console.log(city.slice(-10,-6))  //hily
console.log(city.slice(-1,-8))  

//charAt() , charCodeAt()

 //0   1   2   3   4   5   6   7   8   9   10
 //a   h   i   l   y   a   n   a   g   a   r  
//-11 -10 -9  -8  -7   -6  -5 -4   -3  -2  -1

city="ahilyanagar"
console.log(city.charAt(1))
console.log(city.charAt(10))
//console.log(city.charAt(-2))
console.log(city.charAt(12))

console.log(city.charCodeAt(1))
city="$city"
console.log(city.charCodeAt(0))