let log = console.log;

function productExceptSelf(nums) {
    const n = nums.length;
    const output = new Array(n).fill(1);

    let prefix = 1;
    //fill output array with product of elements to its left
    nums.forEach((n, i) => {
        output[i] = prefix;
        prefix *= n;
    });

    log(output);
    suffix = 1;
    //calc suffix and multiply it with existing prefix value in output array
    for(let i=n-1; i>=0;i--) {
        output[i] *= suffix;
        suffix *= nums[i];
    }
    
    log(output);
    return output;
};

let inps = [
    [1,2,3,4,5],
    [1,2,-3,-4,2],
    [1,2,0,4,5]
]
inps.forEach(inp => productExceptSelf(inp));