import java.util.Scanner ;
class For9 {
    
    public static void main (String args[]){
        
        Scanner sc = new Scanner(System.in);
        int a=0;
        System.out.println("Enter no.");
        int n=sc.nextInt();
        if(n==2){
            System.out.println("PRIME");
        }
        else{
            for(int i=3;i<=n/2;i++){
                if(n%i==0){
                    a = 1;
                    break;
                }
            }
            if(a==0){
                System.out.println("PRIME");

            }else{
                System.out.println("NOT PRIME");

            }
        }
        }
        }
        /* Prime numbber */        
    


