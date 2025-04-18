import java.util.Scanner;

interface MinMaxFinder{
    int[] find(int[] arr);
}
public class P2 {
    public static void main(String[] args) {
        
        MinMaxFinder mmf=(arr)->{
            int min=arr[0];
            int max=arr[0];
            for(int i=0;i<arr.length;i++){
                if(arr[i]<min){
                    min=arr[i];
                }
                if(arr[i]>max){
                    max=arr[i];
                }
            }
            return new int[]{min, max};
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of elements in the array : ");
        int n=sc.nextInt();
        System.out.println("Enter the elements of the array : ");
        int[] ar=new int[n];
        for(int i=0;i<n;i++){
            ar[i]=sc.nextInt();
        }
        int result[]=mmf.find(ar);
        System.out.println("Snmallest element = "+result[0]);
        System.out.println("Largest element = "+result[1]);
    }
}