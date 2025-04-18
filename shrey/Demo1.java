import java.util.ArrayList;

class Employee{
    int id;
    String name;
    double Salary;

    Employee(int id,String name, double Salary){
        this.id=id;
        this.name=name;
        this.Salary=Salary;
    }
    public int getid(){
        return id;
    }
    public String getname(){
        return name;
    }
    public double getSalary(){
        return Salary;
    }
    public String toString(){
        return "Id = " + id + " Name = " + name + " Salary = " + Salary;
    }
}



public class Demo1 {
    public static void main(String[] args) {
        ArrayList<Employee> e=new ArrayList<>();
        ArrayList<Employee> Salary=new ArrayList<>();
        
        e.add(101,"Prashant",50000.90);
        e.add(102,"Rishabh",3000.90);
        e.add(103,"Nisha",4000.80);
        e.add(104,"Sourabh",2000.70);
        e.add(105,"Shalini",7000.60);
        //System.out.println(e);
        for(Employee a:e){
            if(a.getSalary()>5000){
                Salary.add(a);
            }
        }
      //  System.out.println(a);

    }
    
}
