
const array = [];

function averageNum(array) {
    return array.reduce((prev, curr) => prev += curr, 0) / array.length || 0;
}


console.log(averageNum(array))

const task2 = [10, 343445353, 3453445, 3453545353453]

function func(arr) {

    const sorted = arr.sort((a, b) => a - b);

    return sorted[0] + sorted[1];

}


// console.log(func(task2));


const task3 = [1, 2, 2, 2, 3, 4, 4, 4, 5, 6, 7, 1, 2, 2, 2, 3, 4, 4, 4, 5, 6, 7] // a =2, b = 4


function swap(arr, a, b) {
    const copyArr = arr.slice();
    
    
    const startIndex = Date.now();

    let indexA = arr.indexOf(a);  // O(N)
    let indexB = arr.lastIndexOf(b); // O(N)

    arr[indexA] = b;
    arr[indexB] = a;
    const endIndex = Date.now()

   //O(2N)
    
    const startFor = Date.now()

    let isASwapped = false;
    let bLastIndex = 0;
    // O(N)
    for(let i= 0; i < copyArr.length; i++){

        if(copyArr[i] === b) {
            bLastIndex = i;
        }

        if(copyArr[i] === a && !isASwapped){
            copyArr[i] = b;
            isASwapped = true;
        }
    }

    copyArr[bLastIndex] = a;
    const endFor = Date.now()


    console.log(endIndex - startIndex, endFor - startFor)


    return arr
    

}

console.log(swap(task3, 2, 4));
