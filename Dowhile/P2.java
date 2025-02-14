import java.util.Scanner;
public class P2 {
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);
        int I,Q,R,choice=1,net=0,A;
        do{
            System.out.print("Enter the item no.:");
            I=sc.nextInt();
            System.out.print("Enter the quantity:");
            Q=sc.nextInt();
            System.out.print("Enter the rate:");
            R=sc.nextInt();
            A=Q*R;
            System.out.print("your amount is:"+A);
            net=net+A;
            System.out.print("Do you want to continue...! Press 1");
            choice=sc.nextInt();
        }while (choice==1);
        System.out.print("Final bill amount:"+net);
    }
    
}
/* WAP to Calculate bill */
