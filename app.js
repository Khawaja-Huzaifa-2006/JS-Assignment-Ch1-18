// QUESTION 01 //
var aB = prompt("Enter your Age")
if (aB < 13) {
    alert("Child")
}
else if (aB > 13 && aB < 19) {
    alert("Teenager")
}
else {
alert("Adult")
}

// QUESTION 02 //
var cD = prompt("Enter a Number (Divisible by 2 & 3)")
if (cD % 2 === 0 && cD % 3 === 0) {
    alert("Divisible by Both")
} else {
    alert("Not Divisible by Both")
}

// QUESTION 03 //
var eF = prompt("Enter Password")
if (eF === "sylani123") {
    alert("Access Granted")
}else {
    alert("Access Denied")
}

// QUESTION 04 //
var gH = prompt("Enter any One Nummber")
var iJ = prompt("Enter any One Nummber")
if (gH > iJ) {
    alert(gH)
} else {
    alert(iJ)
}

// QUESTION 05 //
var kL = ["Red","Blue","Green","Yellow","Black"]
alert (kL[0] +" " + kL[4])

// QUESTION 06 //
var mN = ["Apple","Orange","Grapes"]
console.log(mN)
mN.push("Cherry")
console.log(mN)

// QUESTION 07 //
var oP = ["Lahore","Karachi","Islamabad","Hyderabad","Faisalabad"]
alert(oP)
oP.shift( )
alert(oP)

// QUESTION 08 //
var qR = [10,20,30,40,50]
alert(qR)
qR.splice(2,1)
alert(qR)

// QUESTION 09 //
var sT = [100,200,300,400,500]
console.log(sT)
sT.slice(1,4)
console.log(sT)

// QUESTION 10 //
var subC = Number( prompt("Enter your Computer Subject Marks"))
var subP = Number( prompt("Enter your Physics Subject Marks"))
var subM = Number( prompt("Enter your Math Subject Marks"))
var allSub = [subC,subP,subM]
var totalMarks = allSub[0] + allSub[1] + allSub[2]
alert(totalMarks)
var averageMarks = totalMarks / allSub.length
alert(averageMarks)

// QUESTION 11 //
var uV = Number( prompt("Enter your Birthday Month Number (1-12)"))
if (uV === 12 || uV >= 1 && uV <=2) {
    alert("Winter")
} else if (uV >= 3 && uV <= 5) {
    alert("Spring")
} else if (uV >= 6 && uV <= 8) {
    alert("Summer")
} else if (uV >= 9 && uV <= 11) {
    alert("Autumn")
}

// QUESTION 12 //
for (wX = 2; wX<=20; wX++) {
    if( wX % 2 === 0) {
        console.log(wX)
    }
}

// QUESTION 13 //
var yZ = ["Ali", "Sara", "Ahmed", "Ayesha"]
for (var i = 0; i < yZ.length; i++) {
    console.log(yZ[i]);
}

// QUESTION 14 //
var num_1 = Number( prompt("Enter a Number"))
for (table = 1; table <= 10; table++) {
    alert(num_1 + "x" + table + "=" + num_1 * table)
}

// QUESTION 15 //
var numbers = [2, 4, 6, 8, 10];
var sum = 0;
for ( aZ = 0; aZ < numbers.length; aZ++) {
  sum += numbers[aZ];
  console.log("The sum of the numbers is:", sum)
}

// QUESTION 16 //
var yname = prompt("Enter your Name")
if (yname === "Alice" || yname === "Bob") {
    alert("Welcome!")
} else {
    alert("You are not authorized")
}

// QUESTION 17 //
var ynum = Number( prompt("Enter any one number (Number Checker)"))
if (ynum >= 1)
    if(ynum % 2 === 0) {
    alert("Poaitive Even")
} else{
    alert("Positive Odd")
} else {
    alert("Negative Number")
}

// QUESTION 18 //
var fName = ['Apple','Banana','Cherry','Date','Elderberry']
console.log(fName)
fName.splice(2,0,"Mango")
console.log(fName)