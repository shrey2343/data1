<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Employee implements Comparable<Employee> {
    private String name;
    private double score;

    public Employee() {}

    public Employee(String name, double score) {
        this.name = name;
        this.score = score;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
    @Override
    public String toString() {
        return String.format("%-20s %-10.2f", name, score);
    }

    @Override
    public int compareTo(Employee employee) {
        return Double.compare(employee.score, this.score);
    }
}

public class P5{
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of employees: ");
        int n = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over

        ArrayList<Employee> employees = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            System.out.println("Enter employee " + (i + 1) + " details: ");
            System.out.println("Enter employee name: ");
            String name = scanner.nextLine();
            System.out.println("Enter employee score: ");
            double score = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over

            Employee employee = new Employee(name, score);
            employees.add(employee);
        }
        Collections.sort(employees);

        System.out.println("\nLeaderboard (in descending order of scores):");
        System.out.println("------------------------------------------------");
        System.out.printf("%-20s %-10s\n", "Employee Name", "Score");
        System.out.println("------------------------------------------------");
        for (Employee employee : employees) {
            System.out.println(employee.toString());
        }
        System.out.println("------------------------------------------------");
    }
}
=======
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Employee implements Comparable<Employee> {
    private String name;
    private double score;

    public Employee() {}

    public Employee(String name, double score) {
        this.name = name;
        this.score = score;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
    @Override
    public String toString() {
        return String.format("%-20s %-10.2f", name, score);
    }

    @Override
    public int compareTo(Employee employee) {
        return Double.compare(employee.score, this.score);
    }
}

public class P5{
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of employees: ");
        int n = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over

        ArrayList<Employee> employees = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            System.out.println("Enter employee " + (i + 1) + " details: ");
            System.out.println("Enter employee name: ");
            String name = scanner.nextLine();
            System.out.println("Enter employee score: ");
            double score = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over

            Employee employee = new Employee(name, score);
            employees.add(employee);
        }
        Collections.sort(employees);

        System.out.println("\nLeaderboard (in descending order of scores):");
        System.out.println("------------------------------------------------");
        System.out.printf("%-20s %-10s\n", "Employee Name", "Score");
        System.out.println("------------------------------------------------");
        for (Employee employee : employees) {
            System.out.println(employee.toString());
        }
        System.out.println("------------------------------------------------");
    }
}
>>>>>>> Stashed changes
