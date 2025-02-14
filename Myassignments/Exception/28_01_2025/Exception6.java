/* QNO 1............................................

 Task:
 Create a Java program to handle the following scenarios:
 
 Division by zero using ArithmeticException.
 Accessing an invalid index in an array using ArrayIndexOutOfBoundsException.
 Parsing an invalid number format using NumberFormatException.
 Accessing a method or field of a null object using NullPointerException.
 For each case:
 
 Write code that triggers the exception.
 Handle the exception using a try-catch block.
 Print meaningful messages to the user in the catch block.
 Use a finally block to demonstrate cleanup or a closing statement.
 */
class Demo{
    void shreya()
    {
        try{
          String x = null;         // unchecked exception 
          int y = x.length();   
        } 
        catch( NullPointerException rr)
        {
            System.out.println("null Exception ");
        }
    }
}
class Ops88{
    public static void main(String[]args){
        Demo obj  = new Demo();
        try{
            String S1 = args[0];
    String S2 = args[1];                      // ArrayIndexOutOfBounds
    int c = Integer.parseInt(S1);
    int ch = Integer.parseInt(S2);           // NumberOutOfBounds
    int y = c/ch;                                //   Arithmetic exception
}
catch (ArrayIndexOutOfBoundsException tt)
{
    System.out.println("enter valid datatype");
}
catch (NumberFormatException uu)
{
    System.out.println("can't convert String into integer");
}
catch(ArithmeticException rr)
{
    System.out.println("don't divide the num by 0");
}
finally
{
    System.out.println("done ");
}
}}


