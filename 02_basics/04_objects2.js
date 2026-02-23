const tinderUser = {}
tinderUser.id = '123abc'
tinderUser.name = 'John Doe'
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser = {
    email: 'john@example.com',
    fullname: {
        userfullname: {
            firstname: 'John',
            lastname: 'Doe'
        }
    }
 }
//console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: 'a', 2: 'b'}
const obj2 = {3: 'c', 4: 'd'}
const obj3 = Object.assign({}, obj1, obj2)
//console.log(obj3);

const course = {
    coursename : 'Javascript',
    price : '999',
    courseInstructor : 'Pakshal'
}
//const {courseInstructor} = course

//console.log(courseInstructor);

const {courseInstructor: instructor} = course
console.log(instructor);