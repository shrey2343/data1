import java.util.Scanner;
class Ex9{
    public static void main (String args[]){
        Scanner sc=new Scanner(System.in);
        int i=1,n,sum=0;
        System.out.print("Enter the no=");
        n=sc.nextInt();
        while(i<=n){
            if(i==n){
                System.out.print(i);
            }else{
                System.out.print(i+"+");
            }
            
            sum=sum+i;
            i++;
        }
        System.out.println();
        System.out.print("sum="+sum);
    }
}