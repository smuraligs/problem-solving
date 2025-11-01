// [1,1,1,2,2,3]

function keepDuplicatesOnlyTwice(nums) {
    let x=2;
    for (let i = 2; i < nums.length; i++) {
        if (nums[i] !== nums[x - 2]) {
            nums[x] = nums[i];
            x++;
        }
    }
    return [x, nums]; //nums is the modified array, x is the no. of elements from index 0 that contains the solution.
};

let inputs = [
    [1,1,1,2,2,3],
    [0,0,1,1,1,1,2,3,3],
    [1,2,2,2,2,2,3,3,4,5,5,6,6,6,6]
];

inputs.forEach(function(inp) {
    let res = keepDuplicatesOnlyTwice(inp);
    console.log(res[0], inp.slice(0, res[0]));
})
