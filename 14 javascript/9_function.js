function getMilk(){
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
    console.log("moveleft");
}






// stanford karel
function main(){
   beepersRight();
   goUpTurnLeft();
   beepersLeft();
   goUpTurnRight();
      beepersRight();
   goUpTurnLeft();
   beepersLeft();
   goUpTurnRight();
      beepersRight();
}
 
function goUpTurnRight() {
   turnRight();
   move();
   turnRight();
}
 
function goUpTurnLeft() {
   turnLeft();
   move();
   turnLeft();
}
 
function beepersRight() {
   putBeeper();
   move();
   move();
   putBeeper();
   move();
   move();
   putBeeper();  
}
 
function beepersLeft() {
   move();
   putBeeper();
   move();
   move();
   putBeeper();
   move();
}


function getMilk(bottles) {   
  console.log("leaveHouse");
  console.log("moveRight");
  console.log("moveRight");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveRight");
  console.log("moveRight");
  console.log("buy " + bottles + " bottles of milk");
  console.log("moveLeft");
  console.log("moveLeft");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveLeft");
  console.log("moveLeft");
  console.log("enterHouse");
}

getMilk(10);



function getMilk(money, costPerBottle) {   
  console.log("leaveHouse");
  console.log("moveRight");
  console.log("moveRight");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveUp");
  console.log("moveRight");
  console.log("moveRight");
  console.log("buy " + calcBottles(money, costPerBottle) + " bottles of milk");
  console.log("moveLeft");
  console.log("moveLeft");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveDown");
  console.log("moveLeft");
  console.log("moveLeft");
  console.log("enterHouse");
  return calcChange(money, costPerBottle);
}
function calcBottles(startingAmount, costPerBottle){
    var numberOfBottles = Math.floor(startingAmount / costPerBottle);
    return numberOfBottles;
}
function calcChange(startingAmount, costPerBottle){
    var change = startingAmount % costPerBottle; 
    return change;
}
console.log(getMilk(5, 1.5)); //$1.5 milk







function lifeInWeeks(age) {
    
/************Don't change the code above************/    
    
    //Write your code here.
    var yearLeftToLive = 90 - age;
    var daysRemaining = yearLeftToLive*365;
    var weeksReamining = yearLeftToLive*52;
    var monthsRemaining = yearLeftToLive*12;
    console.log("You have "+daysRemaining+" days, "+weeksReamining+" weeks, and "+monthsRemaining+" months left.")
    
    
    
    
/*************Don't change the code below**********/
}



function bmiCalculator(weight, height){
    return weight/(height*height);
}

function bmiCalculator(weight, height){
    return Math.round(weight/(Math.pow(height, 2)));
}