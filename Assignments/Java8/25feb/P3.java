import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

class Employee{
    int id;
    String name;
    int age;
    double salary;
    String department;

    public Employee(int id,string name,int age,double salary,String department){
        this .id=id;
        this.name=name;
        this.age=age;
        this.salary=salary;
        this.department=department;
    }
    public String toString() {
        return "Employee{id=" + id + ", name='" + name + "', age=" + age + ", salary=" + salary + ", department='" + department + "'}";
    }
}
class P3{
    public static void main(String[]args){
        List<Employee> employee = Arrays.asList(
            new Employee(1,"Shrey",21,10000,"IT"),
            new Employee(2,"Shreya",22,20000,"HR"),
            new Employee(3,"Ajay",23,30000,"Finance"),
            new Employee(4,"Rohit",24,40000,"IT"),
            new Employee(5,"Nakul",25,50000,"HR"),
            new Employee(6,"Anay",23,100000,"BBA"),
            new Employee(7,"Gargi",19,53000,"Architect"),
            new Employee(8,"Ishu",20,60000,"Engineer")


        );
        System.out.println("Employee with salary greater than 50000:");
        students.stream()
                .filter(employee -> employee > 50000)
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


    