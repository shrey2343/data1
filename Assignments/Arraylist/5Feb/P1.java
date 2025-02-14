/* QNO 1:-

 Hospital Patient Management System
Scenario: A hospital maintains a list of patients using an ArrayList. Each patient has a patient ID, name, disease, and age. Implement:

Adding new patients
Displaying all patient records
Searching for patients by disease
Removing a discharged patient by ID
Finding the youngest patient
 */
import java.util.*;
import java.io.*;
class Pdetails{
    int Pid;
    String Pname;
    String Pdisease;
    int Page;
    Pdetails(int Pid,String Pname,String Pdisease,int Page){
        this.Pid=Pid;
        this.Pname=Pname;
        this.Pdisease=Pdisease;
        this.Page=Page;
    }
    public String toString(){
        return "Patient ID:"+Pid+"\nPatient Name:"+Pname+"\nPatient Disease:"+Pdisease+"\nPatient Age:"+Page;
    }

}
class P1{
    public static void main(String args[]){
        ArrayList<Pdetails> patient=new ArrayList<>();
        Scanner sc = new Scanner (System.in);
        System.out.println("Enter the number of patients to be added");
        int i = sc.nextInt();
        for(int j=0;j<i;j++){
            System.out.println("Enter the Patient Id");
            int Pid=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the Patient Name");
            String Pname=sc.nextLine();
            System.out.println("Enter the Patient Disease");
            String Pdisease=sc.nextLine();
            System.out.println("Enter the Patient Age");
            int Page=sc.nextInt();
            sc.nextLine();
            patient.add(new Pdetails(Pid, Pname, Pdisease, Page));

        }
        for(Pdetails p:patient){
            System.out.println(p);
            System.out.println();
        }
         System.out.println("Search Patient by disease");
        String dis = sc.nextLine();
        for(int k=0;k<patient.size();k++){

            

            if(patient.get(k).Pdisease.equals(dis)){

                System.out.println(patient.get(k));
            }
            
        }

        System.out.println("Youngest patient : ");
        int ind = 0;
        int min = patient.get(0).Page;
        for(int l=1;l<patient.size();l++){

            if(patient.get(l).Page<min){

                min = patient.get(l).Page;
                ind = l;
            }
            System.out.println(patient.get(ind));
        }




    }

}