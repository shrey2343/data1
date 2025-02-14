import java.util.Scanner;
class Ex8{
    public static void main (String args[]){
        Scanner sc=new Scanner(System.in);
        int i=1,n,Sum=0;
        System.out.println("Enter a no.:");
            Sum=sc.nextInt();
        
        while(i<=9)
        {
            System.out.println("Enter a no.:");
            n=sc.nextInt();
            i++;
            Sum=Sum+n;
        }
        System.out.println("Sum="+Sum);
        
    }
}