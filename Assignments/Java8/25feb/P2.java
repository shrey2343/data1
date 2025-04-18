import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

class Student {
    int id;
    String name;
    int age;
    double marks;
    String department;

    public Student(int id, String name, int age, double marks, String department) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.marks = marks;
        this.department = department;
    }
    public String toString() {
        return "Student{id=" + id + ", name='" + name + "', age=" + age + ", marks=" + marks + ", department='" + department + "'}";
    }
}

public class P2 {
    public static void main(String[] args) {
        List<Student> students = Arrays.asList(
            new Student(1, "Ajay", 22, 80.5, "Computer Science"),
            new Student(2, "Babita", 19, 65.3, "Mathematics"),
            new Student(3, "Chelcy", 21, 90.2, "Computer Science"),
            new Student(4, "Daud", 18, 72.8, "Physics"),
            new Student(5, "Nakul", 23, 85.0, "Computer Science"),
            new Student(6, "Rohit", 20, 78.5, "Engineering"),
            new Student(7, "Shreya", 22, 88.0, "Biology"),
            new Student(8, "Shrey", 24, 79.0, "Computer Science")
        );
        System.out.println("Students with marks greater than 75:");
        students.stream()
                .filter(student -> student.marks > 75)
                .forEach(System.out::println);
        System.out.println("\nStudents in Computer Science department:");
        students.stream()
                .filter(student -> student.department.equals("Computer Science"))
                .forEach(System.out::println);
        System.out.println("\nStudents older than 20 years:");
        students.stream()
                .filter(student -> student.age > 20)
                .forEach(System.out::println);
        System.out.println("\nStudents whose names start with 'A':");
        students.stream()
                .filter(student -> student.name.startsWith("A"))
                .forEach(System.out::println);
    }
}