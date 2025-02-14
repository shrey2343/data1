// package homework;
/*QNO 2.
ArrayList of Objects
Objective: Use an ArrayList to manage custom objects.
Tasks:

Create a Student class with attributes like name, age, and marks.
Add multiple Student objects to an ArrayList.
Display the details of all students. */
import java.util.*;
import java.util.Scanner;
import java.io.*;

class Student{
	String name;
	int age;
	int marks;
	
	Student(String name,int age,int marks){
		this.name=name;
		this.age=age;
		this.marks=marks;
	}
	public String getname() {
		return this.name;
	}
	public int getage() {
		return this.age;
	}
	public int getmarks() {
		return this.marks;
	}
	public String toString() {
		return "Student_Name"+name+"\nStudent_Age"+age+"\nStudent_Marks"+marks;
		
	}
}

 public class P2{
	public static void main(String args[]) {
		ArrayList<Student> student=new ArrayList<>();
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the length of the data ");
		int i=sc.nextInt();
		for(int j=0;j<i;j++) {
			System.out.println("Enter the name");
			String name=sc.nextLine();
			sc.nextLine();
			System.out.println("Enter the age");
			int age=sc.nextInt();
			sc.nextLine();
			System.out.println("Enter the marks");
			int marks=sc.nextInt();
			sc.nextLine();
			student.add(new Student(name,age,marks));
		}
		for(Student s:student) {
			System.out.println(s);
			System.out.println();
		}
	}

}
