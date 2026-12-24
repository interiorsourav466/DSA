// set appraoch
const countUniqueSet = (arr) => {
  return new Set(arr).size;
};
let arr1 = [1, 1, 2, 2, 2, 3];
console.log(countUniqueSet(arr1));

//Hash appraoch

const countUniqueHash = (arr) => {
  if (arr.length === 0) return 0;
  let seen = {};
  let c = 0;
  for (let i = 0; i < arr.length; i++) {
    if (!seen[arr[i]]) {
      seen[arr[i]] = true;
      c++;
    }
  }
  return c;
};
let arr2 = [1, 1, 2, 2, 2, 3];
console.log(countUniqueHash(arr2));

//Sorting + Linear Scan

const countUniqueSort = (arr) => {
  if (arr.length === 0) return 0;
  arr.sort((a, b) => a - b);
  let c = 1;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1]) {
      c++;
    }
  }
  return c;
};
let arr3 = [1, 1, 2, 2, 2, 3];
console.log(countUniqueHash(arr3));

//brute force appraoch
const countUnique = (arr) => {
  let c = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        c++;
        break;
      }
    }
  }
  return arr.length - c;
};
let arr4 = [1, 1, 2, 2, 2, 3];
console.log(countUnique(arr4));
