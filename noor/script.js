function Student(name, age, initialGrade) {
  this.name = name;
  this.age = age;

  let grade = initialGrade;

  this.getGrade = function() {
    return grade;
  };

  this.setGrade = function(newGrade) {
      grade = newGrade;
  };

  this.introduce = function() {
    console.log(`Hi, my name is ${this.name}, I’m ${this.age} years old, and I’m in grade ${grade}.`);
  };
}

const noor = new Student("Noor", 20, "A");
noor.introduce();
