/**
 * Given a string s and an integer k, return the maximum number of vowel letters in any substring of s with length k.
 * @param {string} s
 * @param {number} k
 * @return {number}
 */

function maxVowels(s, k) {
    let i=0, l=s.length, maxCount = 0, count=0, 
        vowels = new Set(['a','e','i','o','u']);
    while(i<l) {
        if(vowels.has(s[i])) count++;

        if(i>=k && vowels.has(s[i-k])) count--;

        if(count > maxCount) maxCount=count;
        i++;

    }
    return maxCount;
};

let inps= [
    {'s' : "abciiidef", 'k' : 3},
    {'s' : "aeiou", 'k' : 2},
    {'s' : "leetcode", 'k' : 3}
];
for(const inp of inps) {
    console.log(maxVowels(inp.s, inp.k));
}