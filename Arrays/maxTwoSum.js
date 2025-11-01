var maxTwoSum = function(arr) {
    let latestMax = 0, i = 0, j = arr.length - 1;
    while(i<j) {
        let currentMax = arr[i]+arr[j];
        if (currentMax > latestMax) {
            latestMax = currentMax;
        }
        if(arr[i] < arr[j]) {
            i++;
        } else {
            j--;
        }
    }
    return latestMax;
};

let inputs = [
    [1,8,6,2,5,4,8,3,7],
    [1,1],
    [1, 5, 4, 3],
    [3, 1, 2, 4, 5],
    [2, 1, 8, 6, 4, 6, 5, 5]
];


for(inp of inputs) {
    console.log(maxTwoSum(inp));
}