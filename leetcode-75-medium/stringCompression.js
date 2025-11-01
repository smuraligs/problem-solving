let log = console.log;
/*function compress(chars) {
    let cc = chars[0], writePos = 0,count=0;
    chars.forEach((char, i) => {
        log( cc, '&' , char);
        if(cc == char) {
            count++;
            log('matching', count);
        } else {
            log('not matching');
            cc=char;
            let countArr=[];
            if(count>1) {
                countArr = count.toString().split('');
                // chars[writePos+1]=count.toString().split;
                chars.splice(writePos+1,countArr.length, ...countArr);
                writePos += (countArr.length+1);
            } else {
                writePos +=2;
            }
            log(count, chars);
            count = 1;
        }
    });
    if(count>1) {
        countArr = count.toString().split('');
        chars.splice(writePos+1,countArr.length, ...countArr);
        
        log(chars);
        return writePos+1+countArr.length;
    }
    else {
        log(chars);
        return writePos+1;
    }
    
};*/


function compress(chars) {
    let writePos = 0, i=0;
    
    while(i<chars.length) {
        let charToCompare=chars[i],
        count = 0;
        while(i<chars.length && chars[i] == charToCompare) {
            count++;
            i++;
        }
        chars[writePos++] = charToCompare;
        if(count>1) {
            for(const c of String(count))
                chars[writePos++] = c;
        }
    }
    return [writePos, chars];
}

let inps = [
    ["a","a","b","b","c","c","c"],
    ["a"],
    ["a","b","b","b","b","b","b","b","b","b","b","b","b"],
    ["a","a","b","b","b","c","c"]
];

for(let inp of inps) {
    // log('Input is ', inp);
    log('Output is ', compress(inp));
    // log('modified arr is ', inp);

}
