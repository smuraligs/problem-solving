/**
 * Design an algorithm to encode a list of strings to a single string. The encoded string is then decoded back to the original list of strings.
 * 
 * Soln 1: A naive solution would be to use a non-ascii character as a delimiter.
 * 
 * Soln 2: Try to encode and decode the strings using a smart approach based on the lengths of each string. 
 * How can you differentiate between the lengths and any numbers that might be present in the strings? 
 * 
 * Soln 3: We can use an encoding approach where we start with a number representing the length of the string, followed by a separator character (let's use # for simplicity), 
 * and then the string itself. To decode, we read the number until we reach a #, 
 * then use that number to read the specified number of characters as the string.
 */

let log = console.log;

function encode(strs) {
  let op = "";
  strs.forEach(function(str) {
      op += str.length + '#' + str;
  });
  return op;
}

log(encode(['ab','cde']));


function decode(str) {
  let res = [];
  for(let i =0; i<str.length;  ) {
    let j = i;
    let num = '';
    
    while(str[j] != '#') {
      num += str[j];
      log('in loop', num);
      j++;
    }
    num = parseInt(num);
    res.push(str.slice(j+1, j+num+1));
    i=j+num+1;
  }
  return res;
}

log(decode("2#ab3#cde"));