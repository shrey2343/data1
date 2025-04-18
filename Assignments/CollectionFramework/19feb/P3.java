<<<<<<< Updated upstream
import java.util.*;

interface Factorial{
    public int Calculate(int n);
}
class P3{
    public static void main (String Args[]){
      Factorial obj= n->{
        int s = 1;
        for(int i=1;i<=n;i++){
            
        s*= i;
        }
        
                return s;
      }  ;
      System.out.println("Factorial of the number is:"+obj.Calculate(6));


    }

=======
import java.util.*;

interface Factorial{
    public int Calculate(int n);
}
class P3{
    public static void main (String Args[]){
      Factorial obj= n->{
        int s = 1;
        for(int i=1;i<=n;i++){
            
        s*= i;
        }
        
                return s;
      }  ;
      System.out.println("Factorial of the number is:"+obj.Calculate(6));


    }

>>>>>>> Stashed changes
}