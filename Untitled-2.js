// 1. Print every element of the array, each on its own line.
const fruits = ["apple", "banana", "cherry"];
for(let i=0 ;i<3 ;i++   ){
    console.log(fruits[i])
}

// 2. Add up all the numbers and print the total.
const nums = [4, 8, 15, 16, 23, 42];
let sum=0
for(let i=0; i<6; i++ ){
    console.log(sum=sum+nums[i])
}


// 3. Count how many numbers in the array are even, and print the count.
const values = [3, 6, 9, 12, 15, 18];
let count = 0
for( let i=0; i<6; i++){
if(values[i]%2=== 0) {
    count++
}
}
console.log(count)

// 4. Find and print the largest number in the array.
const scores = [42, 17, 99, 23, 56];
let biggest= 0
for(i=0; i<5; i++){
    if(biggest < scores[i])
        biggest = scores[i]
}
console.log(biggest)

// 5. Find the smallest number AND the index where it sits.
//    Print:  smallest <value> at index <i>
const temps = [12, 5, 8, 3, 20];
let smallest = temps[0]

for(i=0; i<5; i++){
    if(smallest > temps[i]){
        smallest = temps[i]
}
}
console.log(smallest)

// 6. Build a NEW array where every number is doubled, then print it.
const base = [1, 2, 3, 4];
for(i=0 ; i<4; i++){
    console.log(base[i]*2)
}


// 7. Count how many times the target value appears in the array.
const items = [1, 2, 2, 3, 2, 4];
const target = 2;
let counts = 0;
for(i=0 ; i<6 ; i++){
    if(target===items[i]){
        counts++
    }
}
console.log (counts)


// 8. Calculate and print the average of the numbers.
const data = [10, 20, 30, 40];
let sum2 = 0
for(i=0 ; i<4 ; i++){
    sum2=sum2+data[i]
}
console.log(sum2/4)


// 9. Build a NEW array containing only the numbers greater than 10,
//    then print it.
const list = [5, 12, 8, 20, 3, 15];
for(i=0 ; i<6 ; i++){
    if(list[i]>10){
        console.log(list[i])
    }
}

// 10. Reverse the array into a NEW array WITHOUT using .reverse().
//     Then print the new array.
const letters = ["a", "b", "c", "d"];
for(i=0 ; i<4 ; i++){
    console.log(letters[3-i])
}