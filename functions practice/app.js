//Function
// function asa banta ha 
// function abc () {
//     console.log("hey there")
// }
//function ko call krna ka leya ya likhtay hain phla function ka name phir ( rounded bracket) or hum jitne dafa bhi call akarain ga function call ho ga 
// abc()
//interview questions 
// 1️⃣ Function kya hota hai?
// Answer:Function code ka ek block hota hai jo baar baar use kiya ja sakta hai.



// function number sa nahin likh skatay kisi varibale sa nahin likh sakatay or key word nahin likh saktay jasa if  else 
// --------------------------------------------------------------------------------------
                         //Function declaration and arrow functions

// function in variable
// is ko hum function expression bhi kahtay hain
// asa bhi hum function bana skatay hain ka hum ak variable ma function bana saktay hain or usa variable ka name sa call bhi kr skatay hain jasa hum is code ma kr rahay hain 
// is function ko hum function expression kahtay hain 
// let fun = function () {
//     console.log(`hey there how  are you `)
// }
// fun()

// -------------------------------------------------------------------------------------------

//Function declaration 
// is function ka name function statement ha 
// function abcd () {
//     console.log("Shareyans coding")
// }
// abcd()

// ---------------------------------------------------------------------------------------------

// Fat arrow function 
// phla ak variable bnaya ga arrow function ka leya jis ka andr data save ho ga arrow function ka or phr us ke variable k name sa arrow function call ho ga 
// let arrow = () => {
//     console.log("error 404")
// }
// arrow()

// -----------------------------------------------------------------------------------------------

//parameters and arrguments
//parameter
// function ka andr jo (round bracket hain in ko hum parameter kahtay hain or parameter ka andr hum value likhtay hain ) 

//arguments
// jab hum function ko call krtay hain name sa sath (bracket laga ka) us ko hum arguments kahtay hain

// is ma hum (is ka use dakahin ga())
// function Animal (v1) {// is ka andr value a gai or agr hum function ma is  value ka name call karain ga to wo chal jay ga 
//     console.log(`${v1} is running`)
// }
// Animal("Horse") // yaha pa hum na value bhaje ok wo gai function pa 50 line ka ( is pa )
// Animal ("Dog") // hum usi function ko call kr ka values ko change kr skatay hain or same process wo he ho ga 
// Animal ("cat")


// ------------------------------------------------------------------------------------------------
// add () // is ka andr hum real value bhajtay hain 
// function add (v1, v2) { //(2) ya value ka name hum kuch bhi rakh sakatay hain is ka andr 1 ke value chali jay ge okk 
//     console.log(v1 + v2)// (3)or yahha pa hum na (is bracket ke value ko add kr deya jis ke waja sa ans 3 aya )
// }
// add(1, 2)//(1) dakho ya hum na value de sahi 
// // or agr ma is ke function ko call krta huwa value badal dun to jo value ho ge wasa he ho jay ge 
// add(5 ,6)// yaha pa value change ho gai 

// ---------------------------------------------------------------------------------------------------
// default rest and spread parameter

// Default parameter
// is ka andr hum parameter() ka andr he value da skatay hain is ko default parameter kahtay hain
// function add (val1 = 5, val2 = 5){// is ma hum parameter ka andr bhi value da sktay hain 
//     console.log(val1 + val2)
// }
// add(10, 10)// lakin agr hum arguments yani function calladd() ka andr value dal lain to parameter ke value jo ha wo nahin rahay ge blka arguments ke value a jay ge  

// -------------------------------------------------------------------------------------------------------
// Rest and spread parameter

// Rest or spread dono ya he ha 
// hum na agr koi function banaya or us ka argumnets yano jo  function ko call krta ha us ke value ziyada hui to 
// function abcd (...val) { // is parameter ka andr hum dot 3 laga daty hain is jo bhi arguments ke value ha wo bar bar likne nahin parahay ge 
//     console.log(val)
// }
// abcd(1,2,3,4,5,6,7,8) // agr is argument ke value ziyada hui to hum parameter ma  (... or val ka koi bhi name ) likh dataya hain is sa ak   aray type object ka andr argumnets ke value a jain ge sari

//-------------------------------------------------------------------------------------------------------
// first class function function ko values ke trha use karain ga 
//Explain is ma hum function ka andr function banain ga 
// function alex (fun){ // hum ma hum parameter ka andr jo name ho ga us ko use kr ka function ko call karain ga 
//     fun() // is ma hum na 2 function ko call keya ha 
//     }
// alex (
//     function(){// yaha hum na function ka andr dusra function banaya ha 
//         console.log("hey there how are you")
//     }
// )


//------------------------------------------------------------------------------------------------------
// High order functions
// is ma hum function ka andr function banain gay or us ko hum return ka andr karain ga 
// function fun () {
//     console.log("hello world ")
//     return(
//         function dun () {
//             console.log("Hey there")
//         }
//     )
// }
// fun()()// is ma jo hum double call kr rahay ha 1 call function ko call kr raha ha jab ka 2 ()bracket yani jisa hum arguments kahtay hain us ma hum return ka andr function ko call kr rahay hain 

// ---------------------------------------------------------------------------------------------------
//Cloures 
// ak function jo return karay ak or function or retutn hona wla function hamasha use karay ga parent function ka koi variable 

// function abcd (){
//     let a = 10
//     return(
//         function(){// ya jo function ha ya parent variable use kar raha ha 
//             console.log(a + 1 )

//         }
//     )
// }
// abcd()()
 

//-------------------------------------------------------------------------------------------------------
// lexical scpoing
// is ma hum function ka andr functions banain ga dakho is kay a ho hum abcd ka bhar hum kahin is variable ko access nahin kr skatay sirf functions ka andr kr skatay hain  concept ya ha ka hum na abcd ka jo variable ha us ko hum efgh ka andr access kr skatay hain lakin us ka bhar hum usa access nahin kr skatay 
// function abcd () {
//     let a = 15
//     console.log(a)
//     return(
//     function efgh () {
//         let b = 15
//         console.log(a + b)
//         return(
//         function ijkl (){
//             let c = 15
//             console.log(a + b + c)
//         })
//     })
// }
// abcd()()()

//-------------------------------------------------------------------------------------------------------

//IIFE (immeddiately invoked function expression )
// is ma hum function banain gay or us ka name nahin rakahain ga us puray function ko hum round bracket sa cover karain ga() is ko hum iffe kahtay hain immeddately avoked is ka mtlb ya foran he chal jay ga 
// (function(){
//     console.log(5)

// })()// or is ka bad he hum isa khali bracket sa call kr dain ga 


// Hoisting difference between declaration and expression 
// ak hhez banay sa phal usa use kr lana jasa ka hum na function banaya line number 10 pa sahi or hum na usa call lr leya line 1 pa isa kahtay ha hositing 
// is ma hum na function statement banay to ya hoist ho skata ha 
// a(10)// dakho hum is call -phla kr rahay hain isi ko hum hoisting kahtaya hain 
// function a (num) {// function declaration ha javascript is ko phal he load kr late ha 
//     console.log(num)
// }


// agr hum isis chez ko function expreesssion bana dain to ya workk nahin karay ge 
// example
// a()// ab ay ga error q  ka hum na ak variable ka andr function banaya or usa call keya ya work nahin karaya ga error ay ga (cannot access a before initilization)

// function expression hoist nahin ho skata 
// let a = function () {
//     console.log("hui hui hui")
// }// lakin age hum isa necha call karain ga ya work karay ga q ka ya intialized ho gaya ho ga samjha 
// a()