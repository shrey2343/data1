import java.util.*;
import java.util.function.Function;

class Employee {
    private int id;
    private String name;
    private double salary;

    public Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }

    public void setSalary(double salary) {
        this.salary = salary;
    }

    @Override
    public String toString() {
        return "Employee{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", salary=" + salary +
                '}';
    }
}

public class P5 {
    public static void main(String[] args) {
        List<Employee> employees = Arrays.asList(
                new Employee(1, "Ajay", 49000),
                new Employee(2, "Rohit", 57000),
                new Employee(3, "Shreya", 90000),
                new Employee(4, "Nakul", 7000),
                new Employee(5, "Shrey", 78000)
        );
        Function<Employee, Employee> applyHike = employee -> {
            if (employee.getSalary() < 50000) {
                employee.setSalary(employee.getSalary() * 1.10);
            }
            return employee;
        };
        employees.stream()
                .map(applyHike)
                .forEach(employee -> System.out.println(
                        "Updated Salary of " + employee.getName() + ": " + employee.getSalary()));
    }
}
