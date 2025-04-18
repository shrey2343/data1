<<<<<<< Updated upstream
import java.util.*;
interface Power{
    public int findpower(int base,int exponent);
}
class P4{
    public static void main(String[] args) {
            Scanner scanner = new Scanner(System.in);
            
            
            System.out.print("Enter the base: ");
            int base = scanner.nextInt();
    
            System.out.print("Enter the exponent: ");
            int exponent = scanner.nextInt();
    
            Power power = (b, e) -> (int) Math.pow(b, e);
    
           
            int result = power.findpower(base, exponent);
            System.out.println(base + "^" + exponent + " = " + result);
        }
    }
=======
import java.util.*;
interface Power{
    public int findpower(int base,int exponent);
}
class P4{
    public static void main(String[] args) {
            Scanner scanner = new Scanner(System.in);
            
            
            System.out.print("Enter the base: ");
            int base = scanner.nextInt();
    
            System.out.print("Enter the exponent: ");
            int exponent = scanner.nextInt();
    
            Power power = (b, e) -> (int) Math.pow(b, e);
    
           
            int result = power.findpower(base, exponent);
            System.out.println(base + "^" + exponent + " = " + result);
        }
    }
>>>>>>> Stashed changes
