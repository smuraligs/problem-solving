/**
 * You are given an integer array nums and an integer k.
 * In one operation, you can pick two numbers from the array whose sum equals k and remove them from the array.
 * Return the maximum number of operations you can perform on the array.
 * @param {number[]} nums 
 * @param {number} k 
 * @returns 
 */

var maxOperations = function(nums, k) {
    let map = new Map();
    let count=0;
    for(let i=0;i<nums.length; i++) {
        let counterNum = k-nums[i];
        if(map.has(counterNum)) {
            let counterIndexArr = map.get(counterNum);
            let counterIndex = counterIndexArr[0];
            nums.splice(i,1,-1);
            nums.splice(counterIndex,1,-1);
            count++;
            counterIndexArr.splice(0,1);
            if(counterIndexArr.length) {
                map.set(counterNum, counterIndexArr);
            }
            else {
                map.delete(counterNum);
            }
        }
        else {
            if(map.has(nums[i])) {
                let indexArr = map.get(nums[i]);
                indexArr.push(i);
                map.set(nums[i], indexArr);
            } else {
                map.set(nums[i], [i]);
            }
        }
    }
    return count;
};


let inps = [
  {
    arr: [2,5,4,4,1,3,4,4,1,4,4,1,2,1,2,2,3,2,4,2],
    k:3
  },
  {
    arr: [1,2,3,4],
    k:5
  },
  {
    arr:[3,1,3,4,3],
    k:6
  }
];

for(const inp of inps) {
  console.log(maxOperations(inp.arr, inp.k));
}