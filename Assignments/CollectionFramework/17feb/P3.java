<<<<<<< Updated upstream
import java.util.*;
import java.util.Scanner;
import java.util.HashMap;

class P3{
    static Scanner sc = new Scanner(System.in);
    static Map<String,Integer> m = new HashMap<String,Integer>();
    
    public static void main(String[] args) {
        System.out.println("********** STUDENT MARKS MANAGEMENT SYSTEM **********");
        System.out.println("1. Add Student : ");
        System.out.println("2. Remove Student : ");
        System.out.println("3. Updated Student  Marks : ");
        System.out.println("4.Display Student :");
        System.out.println("5.Exit : ");
        System.out.println("Enter your choice : ");
        int n=sc.nextInt();
        sc.nextLine();
        switch (n) {
            case 1:
                addStudent();
                break;
                
            case 2:
                removeStudent();
                 break;
                                                
             case 3: 
                 updateStudent();
                 break;
                                                
            case 4:
                displayStudent();
                break;
                                                
            case 5:
                System.exit(0);
                 break;
                                                
            default:
                System.out.println("Invalid Option Please choose coorect option : ");
                break;
        }
    }
    
    public static void addStudent(){
        System.out.println("Enter a Student name : ");
        String name = sc.nextLine();
        System.out.println("Enter the marks of the student : ");
        int marks = sc.nextInt();
        sc.nextLine(); // consume the newline
        if(m.containsKey(name)){
            System.out.println("Student already exists! Please enter marks instead!");
        } else {
            m.put(name, marks);
            System.out.println("Student added successfully!");
        }
    }

    public static void removeStudent(){
        System.out.println("Enter the name of the student you want to remove : ");
        String name = sc.nextLine();
        if(m.containsKey(name)){
            m.remove(name);
            System.out.println("Student removed successfully!");
        } else {
            System.out.println("Student does not exist in the list!");
        }
    }

    public static void updateStudent(){
        System.out.println("Enter the name of the student you want to update : ");
        String name = sc.nextLine();
        System.out.println("Enter the new marks of the student :");
        int marks = sc.nextInt();
        sc.nextLine(); // consume the newline
        if(m.containsKey(name)){
            m.put(name, marks);
            System.out.println("Student marks updated successfully!");
        } else {
            System.out.println("Student does not exist in the list!");
        }
    }

    public static void displayStudent(){
        for(Map.Entry<String,Integer> entry : m.entrySet()){
            System.out.println(entry.getKey() + " : " + entry.getValue());
        }
    }
    public void exit(){
        System.exit(0);
    }
}   
=======
import java.util.*;
import java.util.Scanner;
import java.util.HashMap;

class P3{
    static Scanner sc = new Scanner(System.in);
    static Map<String,Integer> m = new HashMap<String,Integer>();
    
    public static void main(String[] args) {
        System.out.println("********** STUDENT MARKS MANAGEMENT SYSTEM **********");
        System.out.println("1. Add Student : ");
        System.out.println("2. Remove Student : ");
        System.out.println("3. Updated Student  Marks : ");
        System.out.println("4.Display Student :");
        System.out.println("5.Exit : ");
        System.out.println("Enter your choice : ");
        int n=sc.nextInt();
        sc.nextLine();
        switch (n) {
            case 1:
                addStudent();
                break;
                
            case 2:
                removeStudent();
                 break;
                                                
             case 3: 
                 updateStudent();
                 break;
                                                
            case 4:
                displayStudent();
                break;
                                                
            case 5:
                System.exit(0);
                 break;
                                                
            default:
                System.out.println("Invalid Option Please choose coorect option : ");
                break;
        }
    }
    
    public static void addStudent(){
        System.out.println("Enter a Student name : ");
        String name = sc.nextLine();
        System.out.println("Enter the marks of the student : ");
        int marks = sc.nextInt();
        sc.nextLine(); // consume the newline
        if(m.containsKey(name)){
            System.out.println("Student already exists! Please enter marks instead!");
        } else {
            m.put(name, marks);
            System.out.println("Student added successfully!");
        }
    }

    public static void removeStudent(){
        System.out.println("Enter the name of the student you want to remove : ");
        String name = sc.nextLine();
        if(m.containsKey(name)){
            m.remove(name);
            System.out.println("Student removed successfully!");
        } else {
            System.out.println("Student does not exist in the list!");
        }
    }

    public static void updateStudent(){
        System.out.println("Enter the name of the student you want to update : ");
        String name = sc.nextLine();
        System.out.println("Enter the new marks of the student :");
        int marks = sc.nextInt();
        sc.nextLine(); // consume the newline
        if(m.containsKey(name)){
            m.put(name, marks);
            System.out.println("Student marks updated successfully!");
        } else {
            System.out.println("Student does not exist in the list!");
        }
    }

    public static void displayStudent(){
        for(Map.Entry<String,Integer> entry : m.entrySet()){
            System.out.println(entry.getKey() + " : " + entry.getValue());
        }
    }
    public void exit(){
        System.exit(0);
    }
}   
>>>>>>> Stashed changes
