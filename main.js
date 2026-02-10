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
