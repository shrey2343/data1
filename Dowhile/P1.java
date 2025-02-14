import java.util.Scanner;
 class P1{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int a,b,c,choice=1;
        do{
            System.out.print("Enter the first number:");
            a=sc.nextInt();
            System.out.print("Enter the second number:");
            b=sc.nextInt();
            c=a+b;
            System.out.println("Sum:"+c);
            System.out.print("Do you want to continue..Press 1");
            choice=sc.nextInt();
         }while(choice==1);
    }
}
/* WAP to sum of two numbers */