
let speed, angle, aSpeed, r, g, b, d;
let obj1, obj2;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

angleMode(DEGREES);
angle = 0;
aSpeed = 5;

//create object

obj1 = new object();
obj2 = new object();

}

function draw() {
background(200,50,60);


d = sinMap(10,40);
r = sinMap(20,255);
g = sinMap(100,150);
b = sinMap(50,50);

obj1.display(r,g,b,d);
obj1.update(4);
obj1.keepInCanvas();


d = sinMap(10,90);
r = sinMap(100,255);
g = sinMap(20,150);
b = sinMap(100,150);

obj2.display(r,g,b,d);
obj2.update(8);
obj2.keepInCanvas();

angle += aSpeed;

}


function sinMap(start2,stop2){

let myMap;
myMap = map(sin(angle),-1,1,start2,stop2);

return myMap;

}