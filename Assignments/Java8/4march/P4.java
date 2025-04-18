import java.util.Scanner;

interface RandomNumberGenerator{
    int generate(int min,int max);
}
public class P4 {
    public static void main(String[] args) {
        RandomNumberGenerator rng=(min,max)->{
            return (int)(Math.random()*(max-min+1)+min);
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of elements in the array : ");
        int n=sc.nextInt();
        System.out.println("Enter the elements of the array : ");
        int[] arr=new int[n];
        for(int i=0;i<n;i++){
            arr[i]=sc.nextInt();
        }
        int result =rng.generate(arr[0],arr[1]);
        System.out.println("Random number between "+arr[0]+" and "+arr[1]+" : "+result);

        // System.out.println("Random number between 1 and 10 : "+rng.generate(1,10));
        // System.out.println("Random number between 1 and 100 : "+rng.generate(1,100));
        // System.out.println("Random number between 1000 and 9999 : "+rng.generate(1000,9999));

    }
}