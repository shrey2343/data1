import java.util.Scanner;
class For9{
    public static void main (String args[]){
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter your requirement for comparison..");
        int it=sc.nextInt();
        int sumeven = 0 , sumodd = 0;
        int i=0,n;
        while(i<=it)
        {
            System.out.println("Enter a no.:");
            n=sc.nextInt();
            
            if(n%2==0){
            sumeven = sumeven + n;
            }
            else{
                sumodd = sumodd+n;
            }
            i++;
    
        
    }
}
}