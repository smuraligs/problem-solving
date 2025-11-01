/**
 * Given a binary array nums and an integer k, return the maximum number of consecutive 1's in the array if you can flip at most k 0's.
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    let left=0, zeros=0, maxCount=0, right=0;
    for(right=0; right<nums.length; right++) {
        if(nums[right] == 0) zeros++;

        while(zeros>k) {
            if(nums[left] == 0) zeros--;
            left++;
        }
        maxCount = Math.max(maxCount, right-left+1);
    }

    return [maxCount, nums.slice(left,right+1)];
};

let inps= [
    {'nums' : [1,1,1,0,0,0,1,1,1,1,0], 'k' : 2},
    {'nums' : [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], 'k' : 3}
];

for(const inp of inps) {
    console.log(longestOnes(inp.nums, inp.k));
}