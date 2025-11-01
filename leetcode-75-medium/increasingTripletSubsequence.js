let log = console.log;
/**
 * Given an integer array nums, return true if there exists a triple of indices (i, j, k) such that i < j < k and nums[i] < nums[j] < nums[k]. 
 * If no such indices exists, return false.
 * This method is modified to return the subsequence itself.
 * 
 */ 
function increasingTriplet(nums) {
    let first = Infinity,
        second = Infinity;
    let res = [];
    for(let num of nums) {
        if(num <= first) {
            first = num;
            res.splice(0,1, first);
        }
        else if(num <= second) {
            second = num;
            res.splice(1,1, second);
        }
        else {
            res.push(num);
            return res;
        }
    }
    if(res.length < 3) {
        res=[];
    }
    return res;
}

let inps = [
    [1,2,3,4,5],
    [5,4,3,2,1],
    [100, 120, 50, 30, 20, 70, 90],
    [80, 70, 50, 80, 75, 90]
];

for(let inp of inps) {
    log(increasingTriplet(inp));
}


/**
 * TODO: Below is the generalised version of the function that returns N increasing subsequence.
 */
function increasingNSubsequence(nums, n) {
    let first = Infinity,
        second = Infinity;
    let 
    let res = [];
    for(let num of nums) {
        if(num <= first) {
            first = num;
            res.splice(0,1, first);
        }
        else if(num <= second) {
            second = num;
            res.splice(1,1, second);
        }
        else {
            res.push(num);
            return res;
        }
    }
    if(res.length < 3) {
        res=[];
    }
    return res;
}