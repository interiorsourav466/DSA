//Brute Force
const Brute_Force = (arr) => {
  let res=[]
  for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
      if(arr[i]===arr[j]){
        res.push(arr[i])
        break
      }
    }
  }
  return res
};
const arr1 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(praBrute_ForcetiBrute_Forcee(arr1));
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
const arr2 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(practice(arr2));

 const  findDuplicates=(arr) =>{
        let res = [];

        for (let i = 0; i < arr.length; i++) {

            let idx = Math.abs(arr[i]) - 1;

            if (arr[idx] < 0) {
                res.push(Math.abs(arr[i]));
            } else {
                arr[idx] = -arr[idx];
            }
        }

        return res;
    }
    const arr3 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(practice(arr3));
