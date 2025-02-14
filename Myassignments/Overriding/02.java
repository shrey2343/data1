/*
2.
Create a parent class Animal with a method makeSound() that prints "Some generic sound."
Create subclasses:
Dog that overrides makeSound() to print "Woof Woof."
Cat that overrides makeSound() to print "Meow Meow."
In the Main class, use polymorphism to call makeSound() on different Animal objects.*/
class Animal{

    void makeSound(){

        System.out.println("Some generic sound");
    }
}

class Dog extends Animal{

    void makeSound(){

        System.out.println("woof woof");
    }
}

class cat extends Animal{

    void makeSound(){

        System.out.println("Meow Meow");
    }
}

class Beta{

    public static void main(String[] args) {
        
        Animal ob1 = new Dog();
        ob1.makeSound();

        Animal ob2 = new cat();
        ob2.makeSound();
    }
}