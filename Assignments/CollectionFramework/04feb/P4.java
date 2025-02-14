/* QNO 4:

Create a Java program that enables users to dynamically input employee details and store them in an ArrayList.

The program should include a class named "Employee" with private attributes:
1.	employeeName - String
2.	employeeId - int
3.	employeeDepartment - String

The Employee class should have the following methods:
1.	Write a getter method for the above-mentioned attributes.
2.	An overridden toString() method that returns the employee's details.
Input format :
The first line consists of the size of the ArrayList.
The next consecutive line contains employeeName, employeeId, employeeDepartment.
Output format :
The output should display the list of employees.
Refer to the sample output for reference.
Sample test cases :
Input 1 :
1
Elon
101
CEO
Output 1 :
List of All Employees
Employee [employeeName=Elon, employeeId=101, employeeDepartment=CEO]
Input 2 :
2
Elon
101
CEO
Micheal
1001
Manager
Output 2 :
List of All Employees
Employee [employeeName=Elon, employeeId=101, employeeDepartment=CEO]
Employee [employeeName=Micheal, employeeId=1001, employeeDepartment=Manager]

 */
import java.util.ArrayList;
import java.util.*;
class Employee
{


private String EmployeeName;
private int employeeId;
private String EmployeeDepart;

Employee(String EmployeeName, int empid, String empD)
{
this.EmployeeName = EmployeeName;
this.employeeId = empid;
this.EmployeeDepart = empD;
}

public String getEmpName()
{

return this.EmployeeName;

}
public String getEmpDepart(){
return this.EmployeeDepart;
}
public int getEmpID(){
return this.employeeId;
}

public String toString(){

return "Employee Name: " + EmployeeName + "\nemployee Id: "+ this.employeeId +"\nEmployee Department: "+ EmployeeDepart;
}

}

public class P4
{
public static void main(String [] args)
{

ArrayList <Employee> emp = new ArrayList <>();

Scanner sc = new Scanner(System.in);

int i = sc.nextInt();

for (int j = 1; j<=i; j++)
{
int id = sc.nextInt();
String name = sc.nextLine();
System.out.println();
String depart = sc.nextLine();
emp.add(new Employee(name,id,depart));
}


for (Employee e : emp){

System.out.println(e);

System.out.println();

}


}
}