// #using set 
const practice = (arr) => {
  let set = new Set();
  let dup = new Set();
  for (let i of arr) {
    if (set.has(i)) {
      dup.add(i);
    } else {
      set.add(i);
    }
  }
  return [...dup]
};
const arr = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(practice(arr));
