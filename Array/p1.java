import java.util.Scanner;

 class p1 {
    public static void main 
    (String[] args) {
        
    int sum = 0;
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter the numbers you want to add in  :");
    int s=sc.nextInt();
    int ar[]=new int[s];
    System.out.println("enter "+s+" elements");

    for(int i=0;i<s;i++){
        ar[i]=sc.nextInt();
       sum=sum+ar[i];
    }
    System.out.println("Sum of all elements "+sum);

    }
}
/* WAP to print sum of all numbers */