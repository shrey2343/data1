<<<<<<< Updated upstream
import java.util.Scanner;

interface Fibonacci{
    public int[] generate(int n);
}
class P3{
    public static void main(String[] args) {
        Fibonacci num=n->{
           int[] fib=new int[n];
               if(n>0){
                fib[0]=0;
               }
               if(n>1){
                fib[1]=1;
               }
               for(int i=2;i<n;i++){
                fib[i]=fib[i-1]+fib[i-2];
               }
               return fib;
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of the terms : ");
        int a=sc.nextInt();

        int[] fib=num.generate(a);
        System.out.println("Fibonaaci series : "+a+" terms : ");
        for(int j=0;j<=a;j++){
            System.out.println(fib[j]+ " ");
        }
    }
=======
import java.util.Scanner;

interface Fibonacci{
    public int[] generate(int n);
}
class P3{
    public static void main(String[] args) {
        Fibonacci num=n->{
           int[] fib=new int[n];
               if(n>0){
                fib[0]=0;
               }
               if(n>1){
                fib[1]=1;
               }
               for(int i=2;i<n;i++){
                fib[i]=fib[i-1]+fib[i-2];
               }
               return fib;
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of the terms : ");
        int a=sc.nextInt();

        int[] fib=num.generate(a);
        System.out.println("Fibonaaci series : "+a+" terms : ");
        for(int j=0;j<=a;j++){
            System.out.println(fib[j]+ " ");
        }
    }
>>>>>>> Stashed changes
}