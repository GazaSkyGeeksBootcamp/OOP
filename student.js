
function Student(name, age, grade) {
  this.name = name;
  this.age = age;

  let _grade=grade;

  

   this.setGrade=  function(val) {
    if (val ==="A"||val ==="F") {
      _grade =val;
    } else {
      
console.log("error , just A or F")

    }
  }



 this.getGrade=  function(){
    return _grade;
  }

//1st way
  //this.introduce= function() { 
  // console.log("Hi, my name is "+this.name+ " I am "+ this.age +" years old, and I am in grade "+ _grade); }
}

//this is other way to solve introduce fun:
Student.prototype.introduce = function() {

console.log("Hi my name is " + this.name +" I am " + this.age + " years old, and I am in grade " + this.getGrade());
};


const std1 = new Student("Ali", 20, "A");
std1.introduce(); 
std1.setGrade("F")
console.log(std1.getGrade());



