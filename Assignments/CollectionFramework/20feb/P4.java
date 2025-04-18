<<<<<<< Updated upstream
import java.util.Scanner;

interface SumOfDigits{
    public int sum(int n);
}
class P4{
    public static void main(String[] args) {
        SumOfDigits s=n->{
           int sum=0;
           while (n!=0) {
            sum+=n%10;
            n/=10;
           }
           return sum;
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the digit for sum : ");
        int num=sc.nextInt();
        System.out.println( "Sum of the digits : " +s.sum(num));
    }
=======
import java.util.Scanner;

interface SumOfDigits{
    public int sum(int n);
}
class P4{
    public static void main(String[] args) {
        SumOfDigits s=n->{
           int sum=0;
           while (n!=0) {
            sum+=n%10;
            n/=10;
           }
           return sum;
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the digit for sum : ");
        int num=sc.nextInt();
        System.out.println( "Sum of the digits : " +s.sum(num));
    }
>>>>>>> Stashed changes
}