let log = console.log;
function reverseWords(s) {
    let cleanWords = s.trim().split(' ').filter((w)=> !!w);
    return cleanWords.reverse().join(' ');
}

let inps = [
    "this is good",
    "   this is good too  ",
    "   this    too is    good  "
];

inps.forEach((inp) => {
    log("'"+ inp + "' => "+reverseWords(inp));
});


function reverseWordsNew(s) {
    let words = s.trim().split(' ');
    // log(words.length);
    let a = words.filter((w)=> {
       return w.trim().length >0;
    });
    for(let i=0, j=a.length-1; i<j; i++, j--) {
        let temp = a[i].trim();
        a[i]=a[j].trim();
        a[j]=temp;
    };
    return a.join(' ');
}

// inps.forEach((inp) => {
//     log(reverseWordsNew(inp));
// });



