<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Student implements Comparable<Student> {
    private int rollNumber;
    private String name;
    private int totalMarks;

    public Student(int rollNumber, String name, int totalMarks) {
        this.rollNumber = rollNumber;
        this.name = name;
        this.totalMarks = totalMarks;
    }

    public int getRollNumber() {
        return rollNumber;
    }

    public String getName() {
        return name;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    @Override
    public String toString() {
        return "Roll Number: " + rollNumber + ", Name: " + name + ", Total Marks: " + totalMarks;
    }
    @Override
    public int compareTo(Student student) {
        return Integer.compare(student.totalMarks, this.totalMarks);
    }
}

class NameComparator implements Comparator<Student> {
    @Override
    public int compare(Student student1, Student student2) {
        return student1.getName().compareTo(student2.getName());
    }
}

class RollNumberComparator implements Comparator<Student> {
    @Override
    public int compare(Student student1, Student student2) {
        return Integer.compare(student1.getRollNumber(), student2.getRollNumber());
    }
}

public class P3 {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();

        students.add(new Student(1, "John Doe", 90));
        students.add(new Student(2, "Jane Doe", 95));
        students.add(new Student(3, "Bob Smith", 80));
        students.add(new Student(4, "Alice Johnson", 92));
        students.add(new Student(5, "Mike Brown", 88));
        System.out.println("Default Sorting (by Total Marks):");
        Collections.sort(students);
        printStudents(students);

        System.out.println("\nSorting by Name (in alphabetical order):");
        Collections.sort(students, new NameComparator());
        printStudents(students);

        System.out.println("\nSorting by Roll Number (in ascending order):");
        Collections.sort(students, new RollNumberComparator());
        printStudents(students);
    }

    public static void printStudents(List<Student> students) {
        for (Student student : students) {
            System.out.println(student.toString());
        }
    }
}
=======
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Student implements Comparable<Student> {
    private int rollNumber;
    private String name;
    private int totalMarks;

    public Student(int rollNumber, String name, int totalMarks) {
        this.rollNumber = rollNumber;
        this.name = name;
        this.totalMarks = totalMarks;
    }

    public int getRollNumber() {
        return rollNumber;
    }

    public String getName() {
        return name;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    @Override
    public String toString() {
        return "Roll Number: " + rollNumber + ", Name: " + name + ", Total Marks: " + totalMarks;
    }
    @Override
    public int compareTo(Student student) {
        return Integer.compare(student.totalMarks, this.totalMarks);
    }
}

class NameComparator implements Comparator<Student> {
    @Override
    public int compare(Student student1, Student student2) {
        return student1.getName().compareTo(student2.getName());
    }
}

class RollNumberComparator implements Comparator<Student> {
    @Override
    public int compare(Student student1, Student student2) {
        return Integer.compare(student1.getRollNumber(), student2.getRollNumber());
    }
}

public class P3 {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();

        students.add(new Student(1, "John Doe", 90));
        students.add(new Student(2, "Jane Doe", 95));
        students.add(new Student(3, "Bob Smith", 80));
        students.add(new Student(4, "Alice Johnson", 92));
        students.add(new Student(5, "Mike Brown", 88));
        System.out.println("Default Sorting (by Total Marks):");
        Collections.sort(students);
        printStudents(students);

        System.out.println("\nSorting by Name (in alphabetical order):");
        Collections.sort(students, new NameComparator());
        printStudents(students);

        System.out.println("\nSorting by Roll Number (in ascending order):");
        Collections.sort(students, new RollNumberComparator());
        printStudents(students);
    }

    public static void printStudents(List<Student> students) {
        for (Student student : students) {
            System.out.println(student.toString());
        }
    }
}
>>>>>>> Stashed changes
