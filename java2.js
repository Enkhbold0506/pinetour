// 1. Print each character of the word on its own line.
let word = "code";
for (i=0; i<word.length; i++){
    console.log(word[i])
}



// 2. Count the characters using a loop (increment a counter).
//    Do NOT just print .length — count them one by one.
const text = "javascript";
let count = 0
for( i=0; i<text.length; i++){
text.length[i] === count++
}
console.log(count)


// 3. Count how many vowels () are in the string.
const phrase = "education";
let count = 0
const vowels = ['a', 'e', 'i', 'o', 'u']
for(i=0; i<phrase.length; i++){
  if(phrase[i] === 'a' ||phrase[i] === 'e' ||phrase[i] === 'i' ||phrase[i] === 'o' ||phrase[i] === 'u'){
    count++
  }
}
console.log(count)


// 4. Count how many times the letter "a" appears.
const sentence = "banana";
// Expected: 3
let count = 0
const a = 'a'
for(i=0; i<sentence.length; i++){
    if(sentence[i] === "a"){
        count++
    }
}
console.log(count)


// 5. Reverse the string into a NEW string (don't use a built-in reverse).
//    Build it character by character, then print it.
const name = "elbeg";
let mn = ""
// Expected: geble
for(i = name.length-1; i>=0; i--){
    mn = mn+ name[i]
}
console.log(mn)


// 6. Build a NEW string with all the spaces removed, then print it.
const spaced = "h e l l o";
// Expected: hello
let nospace =''
for(i= 0; i< spaced.length; i++){
    if(spaced[i] !==' '){
        nospace = nospace + spaced[i]
    }
}
console.log(nospace)


// 7. Build a NEW string where every space is replaced with a dash "-".
const title = "learn java script";
let x =''
for(i=0 ; i<title.length; i++){
    if(title[i] === " "){
        
        x = x + "-"
    } else{
        x = x + title[i]
    }
}
console.log(x)


// 8. Check if the word is a palindrome (reads the same forwards and
//    backwards). Print true or false.
    const candidate = "level";
    let x =''
    let y =''
    for(i=0; i<candidate.length; i++){
    x=x+ candidate[i]
    }
    for(i=candidate.length-1; i>=0; i--){
        y=y+candidate[i]
    }
    if(y === x){
        console.log(true)
    } else{
        console.log(false)
    }

// 9. Count how many words are in the sentence.
//    Hint: words are separated by spaces.
const line = "I love javascript a lot";
let count = 0
for(i=0; i<line.length; i++){
    if(line[i]===" "){
        count++
    }
}
console.log(count+1)


// 10. Count how many UPPERCASE letters are in the string.
//     Hint: a character ch is uppercase when  ch >= "A" && ch <= "Z"
const mixed = "HelloWorldJS";
let count = 0
for(i=0; i<mixed.length; i++){
    if(mixed[i]>="A" && mixed[i]<="Z"){
        count++
    }
}
console.log(count)
// your code here