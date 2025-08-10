package library.main;

import library.service.StudentService;
import library.service.TeacherService;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        StudentService studentService = new StudentService();
        TeacherService teacherService = new TeacherService();
        Scanner scanner = new Scanner(System.in);

        System.out.println("Library Management System");
        System.out.println("1. Add Student");
        System.out.println("2. Add Teacher");
        System.out.println("3. Exit");
        System.out.println("Enter your choice : ");

        int choice = scanner.nextInt();
        scanner.nextLine();

        switch (choice) {
            case 1 -> System.out.println("Student Added");
            case 2 -> System.out.println("Teacher Added");
            case 3 -> System.exit(0);
            default -> System.out.println("Invalid choice!");
        }
    }
}
