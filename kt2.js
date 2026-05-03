console.log("Задача 1")

let word = 'Арнольд';
let result = '';

for (let i = 0; i < word.length; i++) {
    let char = word[i];
    let lowerChar = char.toLowerCase();
    if (lowerChar !== 'а' && lowerChar !== 'о') {
        result += char;
    }
}

console.log(result.toLowerCase());



console.log("Задача 2")

let num = 20;

for (let i = 1; i <= num; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
}



console.log("Задача 3")

let num = 5;
let result = "";

for(let i = 1; i <= num; i++){
  result += i;
  console.log(result);
}



console.log("Задача 4")

let num = 4;
let sum = 0;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial *= i; 
    sum += factorial; 
}

console.log(sum);



console.log("Задача 5")

let word = "потоп";
let isPalindrome = true;

for(let i = 0; i <= word.length / 2; i++){
  if(word[i] != word[word.length - i - 1]){
    isPalindrome = false;
    break;
  }
}

if(isPalindrome == true){
  console.log("YES");
} else {
  console.log("NO");
}