//2124. Check if All A's Appears Before All B's

var checkString = function (s) {
  let isCondition = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "b") {
      isCondition = true;
    }
    if (s[i] === "a" && isCondition) {
      return false;
    }
  }
  return true;
};

const s = "aaabbb";

const result = checkString(s);

console.log(result);
