//------------------------problem: 1 -----------------------------


// let car = {
//   brand: "Toyota",
//   model: "Corolla",
//   year: 2022,
//   getInfo() {
//     return `${this.brand} ${this.model} (${this.year})`;
//   }}
//   console.log(car.getInfo())

//------------------------problem: 2  -----------------------------


// class introduction {
//     constructor(name , age) {
//         this.name = name
//         this.age  = age
//     }
//     introduce(){
//         return `Hi I am ${this.name} and I am ${this.age} years old` 
//     }

// }
// let intro = new introduction(Ali,25)

// console.log(intro.introduce())

//------------------------problem: 3 -----------------------------



// let object ={
// count : 0,
// increase(){
// this.count++  

// }

// }
// let inc = object.increase.bind(object)
// inc()
// console.log(object.count); 



//------------------------problem: 4 -----------------------------

// let animal = {
//     speak (){
//         console.log("Animal sound")
//     }
// }
// let dog = {
//     eats : true,
// }
// dog.__proto__ = animal;



//------------------------problem: 5 -----------------------------

// class properties {
//     constructor(book,title) {
//         this.book = book
//         this.title = title
//     }
//     describe(){
//         return console.log(`Book:${this.book} by ${this.title}`)
//     }
// }

// let e = new properties("1995","Harry potter")
// e.describe()



//------------------------problem: 6 -----------------------------




// class animal  {
    
//     eats(){
//         console.log("True")
//     }
//     speaks(){
//         console.log("True")
//     }
// }


// class lion extends animal{
//     roar(){
//         console.log("true")
//     }
// }
// let l = new lion()
// let a = new animal ()


//------------------------problem: 7 -----------------------------


// class animal  {
//     constructor(name){
// this.name = name
//     }
//     eats(){
//         console.log("True")
//     }
//     speaks(){
//         console.log("True")
//     }
// }


// class lion extends animal{
//     constructor(name){
// super(name)
//     }
//     roar(){
//         console.log("true")
//     }
// }
// let l = new lion("lion1222")
// let a = new animal ("animal2323")

//------------------------problem: 8 -----------------------------


// function student(name) {
//     this.name = name
// }

// student.prototype.sayHi = function () {
//    console.log(`Hi ${this.name}`) 
// }
// let s1 = new student("Ali")
// let s2 = new student("sara")
// s2.sayHi()

// console.log(s1.sayHi === s2.sayHi); 

//------------------------problem: 9 -----------------------------






