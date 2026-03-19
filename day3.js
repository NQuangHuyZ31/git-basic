// Mảng
const number = [1,2,3,4,5,6];

number.push(4)
number.pop()
number.shift()
number.unshift(4)

console.log(number)

// Object
const user = {
	name1: 'Nguyễn Quang Huy',
	age1: 23,
	job: 'Developer'
}

console.log(user.name1)
console.log(user['age1'])

// Destructuring

const {name1, age1} = user

console.log('name', name1)
console.log('age', age1)

const newUser = {
	...user,
	age1: 24
}

console.log(newUser)
