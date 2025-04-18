import java.util.*;
import java.util.stream.Collectors;

class Student {
    String name;
    int age;
    int marks;

    public Student(String name, int age, int marks) {
        this.name = name;
        this.age = age;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }

    public String toString() {
        return name + " - " + marks;
    }
}

public class P5 {
    public static void main(String[] args) {
        List<Student> students = Arrays.asList(
            new Student("Rohit", 20, 85),
            new Student("Nakul", 22, 45),
            new Student("Shreya", 21, 92),
            new Student("Shrey", 23, 55),
            new Student("Ajay", 19, 78),
            new Student("Rashmika", 24, 88)
        );
        List<String> topPerformers = students.stream()
            .filter(s -> s.getMarks() > 50) 
            .sorted(Comparator.comparingInt(Student::getMarks).reversed()) 
            .limit(3) 
            .map(s -> s.getName().toUpperCase()) 
            .collect(Collectors.toList()); 
        System.out.println("Top 3 Performers:");
        topPerformers.forEach(System.out::println);
    }
}