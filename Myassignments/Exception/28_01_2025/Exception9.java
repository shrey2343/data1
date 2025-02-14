/*
 Divide by zero exception.
 Write a program to obtain two numbers and print their quotient. In case of an exception print the exception message.
 Input format :
 Provide a single line of input separated by a space. Obtain the integers N1 and N2.
 Output format :
 Display the quotient if there is no exception; otherwise, print the exception message.
 Refer to the sample output for reference.
 Code constraints :
 Integers only.
 Sample test cases :
 Input 1 :
 44 2
 Output 1 :
 22
 Input 2 :
 2 0
 Output 2 :
 java.lang.ArithmeticException

*/
import java.util.Scanner;
public class Exception9{
     public static void main (String []args){
         Scanner sc = new Scanner(System.in);
         try{
             
             System.out.println("enter first and second number");
             int first = sc.nextInt();
             int second  = sc.nextInt();
             
             int result = first/second ;
             System.out.println("result is "+result);
            }
            catch(ArithmeticException cc)
            {
                System.out.println(cc);
}
finally{
    System.out.println("done");
    
}
}
}