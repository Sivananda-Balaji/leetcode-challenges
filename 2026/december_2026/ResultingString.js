//3561. Resulting String After Adjacent Removals

var resultingString = function (s) {
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    if (stack.length === 0) {
      stack.push(s[i]);
    } else {
      const strCharCode = s.charCodeAt(i);
      const stackCharCode = stack[stack.length - 1].charCodeAt(0);
      const diff = Math.abs(strCharCode - stackCharCode);
      if (diff === 1 || diff === 25) {
        stack.pop();
      } else {
        stack.push(s[i]);
      }
    }
  }
  return stack.join("");
};

const s = "abc";

const result = resultingString(s);

console.log(result);
