// function accepted methods yane wo methods jo function ko accept krtay hain

//-------------------------------------------------------------

//sort
// sort ka ya kam ha numbers agr agay pechay hon jasa 10 bad ma ho or 20 phlay ho hum isay sort kr ka 10 phla or 20 bad ma kr skatay hain ya assending or dessending order ma kam krta hain ya sort hamasha ak function accept krta ha 
// let arr2 = [20,10,30,50,45,40];
// // is sort ka function ma 2 values lane hote hain ap is ka name kuxh bhi rakh saktay ho
// let newarr1 = arr2.sort(function(a,b){
//     return a-b// agr hum na a-b likha hum ko accending order ma array milay ga or agr b - a likha to decending order ma array ho jay ga
// })
// console.log(newarr1)

//--------------------------------------------------------------

// for each har bar ak ak bandaa paa jata ha  or tum sense kr sktay ho
//map har bar ak ak  banday pa jaata ha or kuxh return krta ha 
// filer kuxh return krta ha 
// reduce kuxh return krta ha 

//--------------------------------------------------------------

// foreach 
//foreach har ak ka leya function chalata ha (ap ka array foreach function or val  ) {for each mtlb har ak ka leya array kay har ak ka leya function chalay or barbar val ma ak value ay ge phale bar 11 ay ga 2 bar 62 ay ga val ma  or andr likha huwa code ak bar chalay ga }
// let arr = [11,62,3,4,25]
// arr.forEach(function(val){
//     console.log(val+1)
// })

//-------------------------------------------------------------

//map sirf  tab use krna ha jab ap ko ak new  array banana ha pichalay array ka data ka bases par
//map ka new array ma utnay he members ain gay jo ap ka puranay array ma hain agr purana array ma 5 members hain or jo new array banay ga wo 5 members ka he banay ga map dikhtay he sath demagh ma ak blank array bana lana ha is ka andr ka function jo  jo return karay ga us ko is blank array mayyy daltay rahna
// let arr = [11,62,3,5,25]
// let newarr = arr.map(function(val){
//     if(val > 10) return val

// })
// console.log(newarr);


// ap ka array ma har bar ak ak value ay ge 12 foreach ke trha ap nay jo return kr deya 12 to pahle value ka leya 2 ka leya 12 3 ka leya 12 4 ka leya 12 agr map return nahin karain ga to undefined ay ga ya ak new variablle ma ay ga us ka bad kam karay ga 

//-------------------------------------------------------------
// 🎯 Mini Project: Student Result Management System (JS Only)

//📦 Data (isko change nahi karna)
let  students = [
    {name: "Ali", marks: 72},
    {name: "zara", marks: 56},
    {name: "ayesha", marks: 80},
    {name: "aaliyan", marks: 60},
    {name: "zehra", marks: 50}
];
//--------------------------------------------------------------

// ✅ TASK 1: forEach
// 👉 Har student ka name + marks print karo
// students.forEach(function(students){
//     console.log(students.name, "score", students.marks)
// })
//--------------------------------------------------------------

//✅ TASK 2: map
//👉 Sirf marks ka new array banao
// let newarr = students.map(function(students) {
//     return students.marks
// })
// console.log(newarr)
//--------------------------------------------------------------

// ✅ TASK 3: map
// 👉 Har student ke marks me +5 grace marks add kar ke new array banao
// let arr = students.map(function(students){
//     return {
//         name:students.name,
//         marks:students.marks + 5
//     }
// })
// console.log(arr)

//--------------------------------------------------------------

// ✅ TASK 4: sort
// 👉 Students ko marks ke hisaab se ascending order me sort karo
// let  arr = students.sort(function(a,b){
//     return a.marks - b.marks;
// })
// console.log(arr)

//-------------------------------------------------------------
//filter ya krta ha ak new array banata ha map ke trha jasa map dakh ka demagh ma ak array banaya tha wasa he filter dakh ka bhi demagh ma ak filter bana lana ha filter ya ha puranay array ma sa kuxh members new array a lata ha or kuxh ko chor data ha is ma true ya false return krtay hain 
let arr = [1,2,3,4,5,6,7,8]
arr.filter(function(val) {
    if(val > 4 )return true// is codition ma val 4 tak ay ga or  value flase ho jay ge jaha tak true ho ge value waha tak chalay ge baki vales nazar nahin ain ga 
    console.log(val)
})