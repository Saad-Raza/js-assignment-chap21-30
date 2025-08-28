// Strings: Measuring Length and Extracting Part


// 1. Measure the length of str
let str1 = "Hello, World!"
console.log("Length of str:", str1.length) // Output: 13

// 2. Extract "World" from str
let extracted = str1.slice(7, 12)
console.log("Extracted substring:", extracted) // Output: World

// 3. Check if "cat" exists in sentence
let sentence1 = "The cat is sleeping"
let hasCat = sentence1.includes("cat")
console.log("Contains 'cat':", hasCat) // Output: true

// 4. Find starting index of "sleep"
let indexSleep = sentence1.indexOf("sleep")
console.log("Index of 'sleep':", indexSleep) // Output: 12


// Strings: Finding a Character at a Location


// 1. Character at index 3
let text1 = "JavaScript"
console.log("Character at index 3:", text1.charAt(3)) // Output: a

// 2. Last character of string
let text2 = "Programming"
let lastChar = text2.charAt(text2.length - 1)
console.log("Last character:", lastChar) // Output: g


// Rounding Numbers


// 1. Round to nearest integer
let num1 = 7.8
console.log("Rounded:", Math.round(num1)) // Output: 8

// 2. Use Math.floor()
let num2 = 5.9
console.log("Math.floor:", Math.floor(num2)) // Output: 5

// 3. Use Math.ceil()
let num3 = 4.2
console.log("Math.ceil:", Math.ceil(num3)) // Output: 5


// Generating Random Numbers


// 1. Random number between 0 and 1
console.log("Random (0-1):", Math.random())

// 2. Random whole number between 1 and 10
let random1to10 = Math.floor(Math.random() * 10) + 1
console.log("Random (1-10):", random1to10)


// Converting Strings to Integers and Decimals


// 1. Convert string to integer
let strNum1 = "100"
let intNum = parseInt(strNum1)
console.log("Integer:", intNum) // Output: 100

// 2. Convert string to decimal
let strFloat1 = "3.141"
let floatNum = parseFloat(strFloat1)
console.log("Float:", floatNum) // Output: 3.141


// Converting Numbers to Strings and Vice Versa


// 1. Convert number to string
let num4 = 250
let strFromNum = num4.toString()
console.log("Number to string:", strFromNum) // Output: "250"

// 2. Convert string to number using Number()
let strNum2 = "45.67"
let numFromStr = Number(strNum2)
console.log("String to number:", numFromStr) // Output: 45.67

// 3. Round to 2 decimal places
let num5 = 5.6789
let rounded2Decimals = num5.toFixed(2)
console.log("Rounded (2 decimals):", rounded2Decimals) // Output: "5.68"

// 4. Limit to 4 decimal places
let num6 = 3.1415926535
let rounded4Decimals = num6.toFixed(4)
console.log("Rounded (4 decimals):", rounded4Decimals) // Output: "3.1416"
