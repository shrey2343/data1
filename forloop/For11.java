
import java.util.Scanner;
class For11{
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter first number:");
        int n1=sc.nextInt();
        System.out.println("Enter second number:");
        int n2 = sc.nextInt();

        for(int i = n1; i<=n2;i++){
            int flag=0;
            for ( int j =2;j<i;j++){
                if(i%j==0){
                    flag=1;
                    break;
                }
            }
            if(flag==0){
                System.out.println(i);
            }
        }
    }
}