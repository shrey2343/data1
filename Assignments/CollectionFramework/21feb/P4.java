<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

class Employee {
    int id;
    String name;
    int experience;
    double rating;

    public Employee(int id, String name, int experience, double rating) {
        this.id = id;
        this.name = name;
        this.experience = experience;
        this.rating = rating;
    }
    public String toString() {
        return "Employee ID: " + id + ", Name: " + name + ", Experience: " + experience + " years, Rating: " + rating;
    }
}

public class P4{
      public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        employees.add(new Employee(1, "Alice", 4, 4.5));
        employees.add(new Employee(2, "Bob", 2, 4.3));
        employees.add(new Employee(3, "Charlie", 5, 4.1));
        employees.add(new Employee(4, "David", 3, 4.2));
        employees.add(new Employee(5, "Eva", 6, 4.7));
        Predicate<Employee> isEligibleForPromotion = employee -> employee.experience >= 3 && employee.rating >= 4.2;

        List<Employee> eligibleEmployees = new ArrayList<>();
        for (Employee employee : employees) {
            if (isEligibleForPromotion.test(employee)) {
                eligibleEmployees.add(employee);
            }
        }
        System.out.println("Employees eligible for promotion:");
        for (Employee employee : eligibleEmployees) {
            System.out.println(employee);
        }
    }
}
=======
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

class Employee {
    int id;
    String name;
    int experience;
    double rating;

    public Employee(int id, String name, int experience, double rating) {
        this.id = id;
        this.name = name;
        this.experience = experience;
        this.rating = rating;
    }
    public String toString() {
        return "Employee ID: " + id + ", Name: " + name + ", Experience: " + experience + " years, Rating: " + rating;
    }
}

public class P4{
      public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        employees.add(new Employee(1, "Alice", 4, 4.5));
        employees.add(new Employee(2, "Bob", 2, 4.3));
        employees.add(new Employee(3, "Charlie", 5, 4.1));
        employees.add(new Employee(4, "David", 3, 4.2));
        employees.add(new Employee(5, "Eva", 6, 4.7));
        Predicate<Employee> isEligibleForPromotion = employee -> employee.experience >= 3 && employee.rating >= 4.2;

        List<Employee> eligibleEmployees = new ArrayList<>();
        for (Employee employee : employees) {
            if (isEligibleForPromotion.test(employee)) {
                eligibleEmployees.add(employee);
            }
        }
        System.out.println("Employees eligible for promotion:");
        for (Employee employee : eligibleEmployees) {
            System.out.println(employee);
        }
    }
}
>>>>>>> Stashed changes
