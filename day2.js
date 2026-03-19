// Hàm tính tổng 2 số
const sum = (a,b) => a + b
console.log ('Tổng', sum(2,1));

// Hàm tính diện tích hình chữ nhật
const dtcn = (cd, cr) => (cd+cr)*2
console.log('Diện tích hình chữ nhật:', dtcn(45,21))

// Hàm kiểm tra số chẵn lẻ
const ktchanle = number => number%2 == 0 ? "Chẵn" : 'Lẻ'
console.log('Kiểm tra chẵn lẻ:', ktchanle(10))

// Kiểm tra số lớn nhất
const sln = ( array = [] ) => {
	var max = 0;
	array.forEach( number => {
		if (number > max) {
			max = number
		}
	});

	return max
}

console.log('Số lớn nhất mảng: ',sln([11,12,14]))

// Hàm đảo

const reverseString = string => {
	let element = '';
	for (let index = string.length - 1; index >= 0; index--) {
		element += string[index];
	}

	return element;
}

console.log(reverseString('Nguyễn Quang Huy'))

// Callback function
const process = callback => {
	callback()
}

process(console.log('Callback function'))