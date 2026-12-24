//Brute Force
const Brute_Force = (arr) => {
  let res=[]
  for(let i=0;i<arr.length;i++){
      let dup=false
    for(let j=0;j<res.length;j++){
      if(arr[i] ===res[j]){
        dup=true;
        break
      }
    }
    if(!dup){
      res.push(arr[i])
    }
  }
  return res
};
const arr1 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(Brute_Force(arr1));

// Set approach
const setApproach=(arr)=>{
    return [...new Set(arr)]
}
const arr2 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(setApproach(arr2));


//Filter approach
const removeDupFilter=(arr)=>{
    return arr.filter((item,index)=>arr.indexOf(item)===index)
}
const arr3 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(removeDupFilter(arr3));

// Hash Approach
const removeDupHash=(arr)=>{
    let seen={}
    let res=[]
    for(let i of arr){
        if(!seen[i]){
            seen=true
            res.push(i)
        }
    }
    return res
}
const arr4 = [1, 2, 3, 2, 4, 5, 3, 3, 6];
console.log(removeDupFilter(arr4));

