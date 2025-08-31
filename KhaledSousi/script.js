function Student(name , age , grade) {
  this.name = name
  this.age = age

  let _grade = (grade === "A" || grade === "F" ) ? grade : "F"

  this.getGrade = function(){
    return _grade
  }

  this.setGrade = function (newGrade) {
    if (newGrade === "A" || newGrade === "F") {
      _grade = newGrade
    }else {
      console.log("Grade Must Be 'A' Or 'F' ")
    }
  }

  this.introduce = function() {
    console.log(`Hi, my name is ${this.name}, I’m ${this.age} years old, and I’m in grade ${_grade}.`)
  }
}


const firstStudent = new Student("Khaled", "23" , "A")
firstStudent.introduce()

firstStudent.setGrade("F")
console.log(firstStudent.getGrade()) //DONE

firstStudent.setGrade("D")
console.log(firstStudent.getGrade()) // ERROR 
