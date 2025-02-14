/* 
Create a driver class called Main. In the Main method, obtain integer input from the user. If the input is an integer, print the value or else throw the InputMismatchException.
Input format :
The input consists of a integer value.
Output format :
The output prints the given input otherwise throws InputMismatchException.
Refer sample output for reference.
Sample test cases :
Input 1 :
hello
Output 1 :
java.util.InputMismatchException
Input 2 :
9
Output 2 :
9 */

import java.util.Scanner;
class Exception2 {
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in);
        try{
        System.out.println("enter a num");
        int num =sc.nextInt();
        System.out.println(num);
        }
        catch(java.util.InputMismatchException tt)
        {
            System.out.println("java.util.InputMismatchException");
        }

    }
}


