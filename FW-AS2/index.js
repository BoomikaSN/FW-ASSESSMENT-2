// Question 1 : sum of the array 

let a = [4,6,7,8,26]

let sum = 0;
for(let i =0; i< a.length;i++){
    sum+=a[i]
}
console.log("ARRAY:",a)
console.log("Sum of the arrray element :",sum)

// Question 2 : count of even number and odd number


let b = [4,6,7,8,26]

let even = 0
let odd = 0 

for(let i =0;i<b.length;i++){
    if (b[i] % 2 === 0) {
        even++
    }
    else{
        odd++
    }
}

console.log("ARRAY:",b)
console.log("Total even number in arry:",even)
console.log("Total odd number in array",odd)

// Question 3 : capitalize the first letter of each word

let s1 = "everything gonna be okay";
let w = s1.split(" ");

let capitalizedS1 = "";
for (let i = 0; i < w.length; i++) {
    capitalizedS1 += w[i][0].toUpperCase() + w[i].slice(1);
    if (i !== w.length - 1) {
        capitalizedS1 += " ";
    }
}

console.log("Original String:", s1);
console.log("Capitalized String:", capitalizedS1);