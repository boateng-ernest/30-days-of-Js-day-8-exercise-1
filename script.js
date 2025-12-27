// 30 days of js-day 8 exercise 1
// Q1
let dog = {}

// Q2
console.log(dog);

// Q3  
dog.name = 'Aseda'
dog.legs = 4
dog.color = 'Brown'
dog.age = 3
dog.bark = function() {
    return 'Woof Woof'
}   

// Q4
console.log(dog.name)
console.log(dog.legs)
console.log(dog.age)
console.log(dog.bark())

// Q5
dog.breed="bullmastiff"
dog.getDogInfo=function(){
    return `${this.name} is a ${this.color} ${this.breed} with ${this.legs} legs. It is ${this.age} years old and says ${this.bark()}` 
}
console.log(dog.getDogInfo());

// End of 30 days of js-day 8 exercise 1