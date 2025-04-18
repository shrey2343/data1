<<<<<<< Updated upstream
import java.util.Scanner;
import java.util.*;

class P2{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        Map<String,Integer> m=new HashMap<String,Integer>();
        System.out.println("Enter the number you want to add in the list:");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the name of the Student : ");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the Marks of the students : ");
            int marks=sc.nextInt();
            sc.nextLine();
            System.out.println("Student name are : "+name);
            System.out.println("Student marks are : "+marks);
            for(Map.Entry<String,Integer> entry:m.entrySet()){
                System.out.println(entry.getKey()+" : "+entry.getValue());
            }
        }
    }
=======
import java.util.Scanner;
import java.util.*;

class P2{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        Map<String,Integer> m=new HashMap<String,Integer>();
        System.out.println("Enter the number you want to add in the list:");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the name of the Student : ");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the Marks of the students : ");
            int marks=sc.nextInt();
            sc.nextLine();
            System.out.println("Student name are : "+name);
            System.out.println("Student marks are : "+marks);
            for(Map.Entry<String,Integer> entry:m.entrySet()){
                System.out.println(entry.getKey()+" : "+entry.getValue());
            }
        }
    }
>>>>>>> Stashed changes
}