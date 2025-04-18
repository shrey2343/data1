<<<<<<< Updated upstream
import java.util.*;
import java.util.Scanner;
import java.util.HashMap;

class P4{
    static Scanner sc=new Scanner(System.in);
    static Map<String, Double> m = new HashMap<String, Double>();
    public static void main(String[] args) {
        System.out.println("*******EMPLOYEE SALARY MANAGEMENT SYSTEM********");
        System.out.println("1.Add Employee : ");
        System.out.println("2.Remove Employee : ");
        System.out.println("3.Update Employee Salary : ");
        System.out.println("4.Display Employee : ");
        System.out.println("5.Exit : ");
        System.out.println("Enter your choice : ");
        int n=sc.nextInt();
        System.out.println("Do you want to continue ! Press 1 to continue and 2 to exit !");
        int m=sc.nextInt();
        if(m==1){
        switch (n) {
            case 1:
                addEmployee();
                break;
            case 2:
                removeEmployee();
                break;
            case 3 :
                updateEmployee();
                break;
            case 4:
                displayEmployee();
                break;

            case 5:
                System.exit(0);
                break;

            default:
            System.out.println("Invalid option please choose coorect option : ");
                break;
        }
    }
    else{
        System.out.println("Enter the valid input : ");
    }
    }
    public static void addEmployee(){
        System.out.println("Enter the Employee name : ");
        String name=sc.nextLine();
        sc.nextLine();
        System.out.println("Enter the salary of the Employee : ");
        double salary=sc.nextDouble();
        sc.nextLine();
        if(m.containsKey(name)){
            System.out.println("Employee already exists! Please enter salary instead !!");
        }
        else{
            m.put(name, salary);
            System.out.println("Employee added successfully!!!");
        }
    }
    public static void removeEmployee(){
        System.out.println("Enetr the Employee name you want to remove : ");
        String name=sc.nextLine();
        if(m.containsKey(name)){
            m.remove(name);
            System.out.println("Employee removed Sucessfully !!!");
        }
        else{
            System.out.println("Employee does not exists!!!");
        }
    }
    public static void updateEmployee(){
        System.out.println("Enetr the name of the employee you want to update : ");
        String name=sc.nextLine();
        if(m.containsKey(name)){
            System.out.println("Enter the updated salary of the employee : ");
            double salary=sc.nextDouble();
        }
        else{
            System.out.println("Employee does not exists!!!");
        }
    }
    public static void displayEmployee(){
        for(Map.Entry<String,Double> entry:m.entrySet()){
            System.out.println(entry.getKey()+" : "+entry.getValue());
        }
    }
    public void exit(){
        System.exit(0);
    }
=======
import java.util.*;
import java.util.Scanner;
import java.util.HashMap;

class P4{
    static Scanner sc=new Scanner(System.in);
    static Map<String, Double> m = new HashMap<String, Double>();
    public static void main(String[] args) {
        System.out.println("*******EMPLOYEE SALARY MANAGEMENT SYSTEM********");
        System.out.println("1.Add Employee : ");
        System.out.println("2.Remove Employee : ");
        System.out.println("3.Update Employee Salary : ");
        System.out.println("4.Display Employee : ");
        System.out.println("5.Exit : ");
        System.out.println("Enter your choice : ");
        int n=sc.nextInt();
        System.out.println("Do you want to continue ! Press 1 to continue and 2 to exit !");
        int m=sc.nextInt();
        if(m==1){
        switch (n) {
            case 1:
                addEmployee();
                break;
            case 2:
                removeEmployee();
                break;
            case 3 :
                updateEmployee();
                break;
            case 4:
                displayEmployee();
                break;

            case 5:
                System.exit(0);
                break;

            default:
            System.out.println("Invalid option please choose coorect option : ");
                break;
        }
    }
    else{
        System.out.println("Enter the valid input : ");
    }
    }
    public static void addEmployee(){
        System.out.println("Enter the Employee name : ");
        String name=sc.nextLine();
        sc.nextLine();
        System.out.println("Enter the salary of the Employee : ");
        double salary=sc.nextDouble();
        sc.nextLine();
        if(m.containsKey(name)){
            System.out.println("Employee already exists! Please enter salary instead !!");
        }
        else{
            m.put(name, salary);
            System.out.println("Employee added successfully!!!");
        }
    }
    public static void removeEmployee(){
        System.out.println("Enetr the Employee name you want to remove : ");
        String name=sc.nextLine();
        if(m.containsKey(name)){
            m.remove(name);
            System.out.println("Employee removed Sucessfully !!!");
        }
        else{
            System.out.println("Employee does not exists!!!");
        }
    }
    public static void updateEmployee(){
        System.out.println("Enetr the name of the employee you want to update : ");
        String name=sc.nextLine();
        if(m.containsKey(name)){
            System.out.println("Enter the updated salary of the employee : ");
            double salary=sc.nextDouble();
        }
        else{
            System.out.println("Employee does not exists!!!");
        }
    }
    public static void displayEmployee(){
        for(Map.Entry<String,Double> entry:m.entrySet()){
            System.out.println(entry.getKey()+" : "+entry.getValue());
        }
    }
    public void exit(){
        System.exit(0);
    }
>>>>>>> Stashed changes
}