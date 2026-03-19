const number = [1,2,3,4,5]
// const newNumber = [];
// number.map(n => {
// 	newNumber.push(n*3)
// })

// console.log(newNumber)

// const users = [
// 	{
// 		name: 'Nguyễn Quang Huy',
// 		age: 23
// 	},
// 	{
// 		name: 'Nguyễn Quang Huy 1',
// 		age: 24
// 	}
// ]

// const newUser = users.map(user => user.name)
// console.log(newUser)

// const filterNumber = number.filter(n => n%2 == 0)
// console.log (filterNumber)

const tong = number.reduce((acc, prev) => acc + prev )
console.log(tong)