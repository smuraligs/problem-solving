let log = console.log;
var merge = function(nums1, m, nums2, n) {
    let i = m-1, j = n-1, toInsert = nums1.length-1;
    // log(i, j, toInsert);
    while(i>=0 && j>=0) {
        if(nums1[i] > nums2[j]){
            // log("l is g", i);
            nums1[toInsert] = nums1[i];
            // log(nums1);
            i--;
        } else if (nums2[j] >= nums1[i]) {
            // log("r is g", j);
            nums1[toInsert] = nums2[j];
            nums2.splice(j, 1);
            // log(nums1);
            j--;
        }
        toInsert--;

    }
    // log("i is lesser", i);
    if(i<0) {
        nums1.splice(0, nums2.length, ...nums2);
    }
    return nums1;
};

let testData = [
    {nums1: [1], m:1, nums2:[], n:0},
    {nums1: [1,2,3,0,0,0], m:3, nums2:[2,5,6], n:3},
    {nums1: [0], m:0, nums2:[1], n:1},
    {nums1: [5,6,7,0,0], m:3, nums2:[2,3], n:2},
    {nums1: [1,4,7,0,0,0,0], m:3, nums2:[2,3,5,8], n:4},
    {nums1: [4,0,0,0,0,0], m:1, nums2:[1,2,3,5,6], n:5},
    
]
testData.forEach(function(inp) {
    console.log(merge(inp.nums1, inp.m, inp.nums2, inp.n));
});