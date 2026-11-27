// ==========================================
// 5. CONSTRUCTOR FUNCTIONS
// ==========================================

function Person(name, age) {
    this.name = name;
    this.age = age;
    this.introduce = function() {
        return "My name is " + this.name + " and I am " + this.age + " years old.";
    };
}

function createConstructorObject() {
    const name = document.getElementById("constructorName").value;
    const age = document.getElementById("constructorAge").value;

    if (!name || age === "") {
        alert("Enter name and age!");
        return;
    }

    const newPerson = new Person(name, age);
    document.getElementById("constructorOutput").textContent = newPerson.introduce();

}


// ==========================================
// 6. ES6 CLASSES
// ==========================================

class Student {
    study() {
        return "Student is studying JavaScript!";
    }

}

function createClassObject() {
    const student1 = new Student();
    document.getElementById("classOutput").textContent = student1.study();
}


// ==========================================
// 7. CLASS CONSTRUCTORS
// ==========================================

class Car {
    constructor(brand) {
        this.brand = brand;
    }
    getDetails() {
        return "My car brand is " + this.brand;
    }
}

function createCar() {
    const brand = document.getElementById("carBrand").value;
    if (!brand) {
        alert("Enter a car brand!");
        return;
    }

    const myCar = new Car(brand);
    document.getElementById("constructorClassOutput").textContent = myCar.getDetails();
}
