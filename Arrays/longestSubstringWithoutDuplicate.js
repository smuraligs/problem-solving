/**
 * To find the length of the longest substring without repeating characters.
 */
let log = console.log;

/* function findLongestSubstring(str) {
    let left = 0, right = 0, maxLength = 0;
    let set = new Set();
    // set.add(str[left]);
    while(right<str.length) {
        if(!set.has(str[right])) {
            set.add(str[right]);
            
            maxLength++;
            log('unique..', maxLength, right);
            right++;
        } else {
            let compare = str[right];
            while(str[left] != compare) {
                left++;
                set.delete(str[left]);
                maxLength--;
            }
            log('deleteddd...', maxLength, left);
            maxLength--;
            left++;
            right++;
        }
    }
    log(left, right);
    console.log("Longest substring is ", str.slice(left, right+1));
    return maxLength;
} */


function findLongestSubstring(s) {
  let left = 0, right = 0, maxLength = 0;
  let set = new Set();

  while(right < s.length) {
    let c = s[right];
    if(!set.has(c)) {
      set.add(c);
      maxLength++;
      right++
      log('if', left, right, maxLength);
    }
    else {
      log('else', s[left], c);
      while(s[left] != c) {
        // log('while');
        left++;
        set.delete(c);
        maxLength--;
      }
      left++;
      let newLength = right-left;
      if(newLength > maxLength) {
        maxLength = newLength;
      }
      right++;
      log("else ", left, right, maxLength);
    }
  }
  return maxLength;
}
// console.log(findLongestSubstring('abcdcefghi'));
// console.log(findLongestSubstring('abcdcefcghij'));
console.log(findLongestSubstring('abcdbcbb'));
