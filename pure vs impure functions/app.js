// pure vs impure functions 
//pure function 
// asa function ko bhar ke value ko na badlay us ko hum pure function kahain gay

//impure functions
// asa function jo bhar ke valu8e ko badal day wo ha impure function 

// ---------------------------------------------------------------------------------------------------
// pure function 
// define : is ma hum function sa koi bhar ke value nahin badal rahay jo bhi ha function apna andr he rakh raha ha hum isa pure function kahtay hain 
function abcd () {
    console.log("hey there whats going on ")
}
abcd()

//vs

//Impure function
// define: is ma hum function sqa bhar ke value badal rahay hain is leya isa impure function kahtay hain
let a = 2;
function efgh () {
    console.log(a++)
    console.log(a)
}
efgh()

//-------------------------------------------------------------------------------------------------------
// closures
// define : asa function jo return karay ak function retrun function ma parents function ka variable ka use ho 

function closures () {
    let a = 10;
    return(
        function(){
            for(let a = 1; a <= 20; ++a){
            console.log(a)}
        }
    )
}
closures()()