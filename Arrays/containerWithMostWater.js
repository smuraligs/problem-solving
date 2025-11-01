function maxWater(height) {
    let latestMaxCapacity = 0, i = 0, j = height.length - 1;
    while(i<j) {
        let min = Math.min(height[i], height[j]);
        newCapacity = (j-i) * min;
        latestMaxCapacity = Math.max(newCapacity, latestMaxCapacity);
        if(height[i] < height[j]) {
            i++;
        } else {
            j--;
        }
        // console.log('last in loop', i, j);
    }
    return latestMaxCapacity;
};

let inputs = [
    [1,8,6,2,5,4,8,3,7],
    [1,1],
    [1, 5, 4, 3],
    [3, 1, 2, 4, 5],
    [2, 1, 8, 6, 4, 6, 5, 5]
];


for(inp of inputs) {
    console.log(maxWater(inp));
}