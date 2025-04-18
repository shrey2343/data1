<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

class Student{
    String name;
    int marks;

    Student(String name,int marks){
        this.name=name;
        this.marks=marks;
    }
    public String getname(){
        return name;
    }
    public int getmarks(){
        return marks;
    }
}
class P1{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        ArrayList <Student> student=new ArrayList<>();
        System.out.println("Enter the number of the students you want : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the student name : ");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the marks of the students : ");
            int marks=sc.nextInt();
            Student students=new Student(name, marks);
            student.add(students);
        }
        Collections.sort(student ,new Comparator<Student>() {
           public int compare(Student s1,Student s2){
            return Integer.compare(s1.getmarks(), s2.getmarks());
           } 
        });
        System.out.println("\n Ranks of the students based on their marks in ascending order are : ");
         for(int i=0;i<n;i++){
            System.out.println("Ranks "+(i+1)+" : "+student.get(i).getname(i));
         }
    }
}
=======
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

class Student{
    String name;
    int marks;

    Student(String name,int marks){
        this.name=name;
        this.marks=marks;
    }
    public String getname(){
        return name;
    }
    public int getmarks(){
        return marks;
    }
}
class P1{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        ArrayList <Student> student=new ArrayList<>();
        System.out.println("Enter the number of the students you want : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the student name : ");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the marks of the students : ");
            int marks=sc.nextInt();
            Student students=new Student(name, marks);
            student.add(students);
        }
        Collections.sort(student ,new Comparator<Student>() {
           public int compare(Student s1,Student s2){
            return Integer.compare(s1.getmarks(), s2.getmarks());
           } 
        });
        System.out.println("\n Ranks of the students based on their marks in ascending order are : ");
         for(int i=0;i<n;i++){
            System.out.println("Ranks "+(i+1)+" : "+student.get(i).getname(i));
         }
    }
}
>>>>>>> Stashed changes
