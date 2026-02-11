// 1. count no. of characters
// 2. no. of vowels and list
// 3. duplicate characters
// 4. remove space
// 5. get max character repeated

console.log("Hello World".length);



let str = "hello world";
let vowels = "aeiou";
let count = 0;
let list = [];
for (let ch of "hello world") {
  if (vowels.includes(ch)) {
    count++;
    list.push(ch);
  }
}
console.log(count); 
console.log(list);  



let freq = {};
for (let ch of "hello world") {
  if (ch !== " ") {
    freq[ch] = (freq[ch] || 0) + 1;
  }
}
for (let key in freq) {
  if (freq[key] > 1) {
    console.log(key);
  }
}



console.log("hello world".replaceAll(" ", ""));



let freq2 = {};
let maxChar = "";
let maxCount = 0;
for (let ch of "hello world") {
  if (ch !== " ") {
    freq2[ch] = (freq2[ch] || 0) + 1;
  }
}
for (let key in freq2) {
  if (freq2[key] > maxCount) {
    maxCount = freq2[key];
    maxChar = key;
  }
}
console.log(maxChar, maxCount); 