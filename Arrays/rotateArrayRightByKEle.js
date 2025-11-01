function rotate(nums, k) {
    let len = nums.length;
    if(k>len) {
        k=k%len;
    }

    for(let i=0, j=len-k-1; i<j; i++, j--) {
        let temp = nums[i];
        nums[i]=nums[j];
        nums[j] = temp;
    }

    for(let i=len-k, j=len-1; i<j; i++, j--) {
        let temp = nums[i];
        nums[i]=nums[j];
        nums[j] = temp;
    }

    for(let i=0, j=len-1; i<j; i++, j--) {
        let temp = nums[i];
        nums[i]=nums[j];
        nums[j] = temp;
    }

    return nums;
};

let inps = [
    {a:[1,2,3,4,5,6,7], k:3},
    {a:[1,2,3,4,5,6,7], k:1},
    {a:[9,8,7,6,5,4], k:4},
    {a:[-1], k:2},
    {a:[1,2], k:7},
];

inps.forEach((inp)=> {
    console.log(rotate(inp.a, inp.k));
})
