/*question no 4......

Validating Email Address and Handling Custom Exceptions

Write a program to validate an email address and display appropriate exceptions if any errors are encountered.
Create 3 custom exception classes as below
1.	DotException
2.	AtTheRateException
3.	DomainException
A typical email address should include a '.' character, '@' character, and a valid domain name. Valid domain names for practice include 'in', 'com', 'net', or 'biz'.
Input format :
The first line of input contains the email to be validated.
Output format :
Print 'Valid email address' if the email address provided meets the criteria, or 'Invalid email address' along with the appropriate exception message. Display 'Invalid Dot usage', 'Invalid @ usage', or 'Invalid Domain' messages based on the email ID provided.
Refer to the sample output for reference.
Sample test cases :
Input 1 :
sample@gmail.com
Output 1 :
Valid email address
Input 2 :
sample@gmail.com.
Output 2 :
DotException: Invalid Dot usage
Invalid email address
Input 3 :
sample@g@mail.com
Output 3 :
AtTheRateException: Invalid @ usage
Invalid email address
Input 4 :
sample@gmail.con
Output 4 :
DomainException: Invalid Domain
Invalid email address
*/
 import java.util.*;
 import java.io.*;

 class AtTheRateException extends RuntimeException{

    AtTheRateException(String str)
    {
        super (str);
    }
 }
 class DotException extends RuntimeException{

    DotException(String str)
    {
        super (str);
    }
 }

 class DomainException extends RuntimeException{

    DomainException(String str)
    {
        super (str);
    }
 }
 public class Ops89 {
public static void main (String[]args){
    Scanner sc = new Scanner(System.in);

    System.out.println("enter your email address");
     String email = sc.nextLine();

     int count = 0;

     for(int i=0;i<email.length();i++)
     {
        if(email.charAt(i)=='@')
        {
            count++;
        }
    }
        if(count==1)
        {
            System.out.print("");
        }
        else
        {
           throw new AtTheRateException("Invalid @ usage");
        }
    
int countDot = 0;
        for(int i=0;i<email.length();i++)
        {
           if(email.charAt(i)=='.')
           {
             countDot++;
           }
        }
           if(countDot==1)
           {
               System.out.print("");
           }
           else
           {
              throw new DotException("Invalid Dot usage");
           }
   
    if( email.endsWith(".com")||email.endsWith(".in")||email.endsWith(".net")||email.endsWith(".biz"))
    {
        System.out.println("emil address is valid");
    }
    else
    {
        throw new DomainException("Invalid Domain");
    }
     }
}
