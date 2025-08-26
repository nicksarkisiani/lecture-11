
const arr = ["sdf", 1, NaN, false, null];



const arr1 = new Array(10);


console.log(arr)

// arr.length = 3;
// console.log(arr)



// arr.length = 5;
// console.log(arr)

// const str = "123"

// str.length = 5;

// console.log(str, str.length)




// add elements

arr.push(1,2) // end
arr.unshift(1,2) // start

// delete elements

const lastElem = arr.pop(); // end
const firstElem = arr.shift(); // start

console.log(arr, lastElem)




// forEach filter map reduce

const stack = []


let sum = 0;
arr.forEach((elem) => {
    if(typeof elem === "number" && !isNaN(elem)){
        sum += elem;
    }

    if(elem % 2 === 0){
        stack.push(elem)
    }

});



console.log(sum)
const filteredArr = arr.filter(elem => typeof elem === "string")




const mappedArr = arr.map(elem => {

    if(typeof elem === "number"){

        if(isNaN(elem)) {
            elem = 0;
        }

        elem *= 2;
    } else if(typeof elem === "string"){
        elem = elem.toUpperCase();
    } else {
        elem = false;
    }

    return elem;
})


const mapped2Array = arr.map(elem => typeof elem === "string" ? elem.toUpperCase() : elem)


console.log(filteredArr, mappedArr)




const nums = [5,3,1,2,4]


const result = nums.reduce((prev, curr) => {
    prev += curr;

    return prev;
}, 0)

console.log(result)

const sorted = nums.sort((a, b) => a - b);
console.log(sorted)



// task 1











