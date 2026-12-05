//3884. First Matching Character From Both Ends

var firstMatchingIndex = function (s) {
  let left = 0,
    right = s.length - 1;
  while (left <= right) {
    if (s[left] === s[right]) {
      return left;
    }
    left++;
    right--;
  }
  return -1;
};

const s = "abcacbd";

const result = firstMatchingIndex(s);

console.log(result);
