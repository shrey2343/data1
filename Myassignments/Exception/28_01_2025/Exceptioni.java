import java.util.Scanner;
 import java.io.*;
 import java.util.InputMismatchException;
 class IllegalArguementException extends RuntimeException{
    IllegalArguementException(String s){
        super(s);
        System.out.println("Enter valid Grade");
    }
    void ValidateGrade(){
        
    }
    class InputMismatchException extends RuntimeException{
        InputMismatchException(int i){
            System.out.println("Do not enter string");
        }
    }
}
class Exceptioni
{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int grade =0;
        System.out.print("Enter the Student name : ");
        String name=sc.next();
        System.out.print("Enter Your Grade here :");

        try{

             grade=sc.nextInt();

            try{
                if ( grade<0 || grade>100){
                    throw new IllegalArguementException("Invalid Grade");
                }
                else {
                    System.out.println("Grade for ["+ name+"]"+":"+"Grade"+"["+grade+"]");
                }
        } catch(NumberFormatException ee){

            System.out.println(ee);
        }
        
        
    }
    catch(IllegalArgumentException rr){
        System.out.println("Please enter the valid grade !!");
    }
        try {
            String i=sc.nextLine();
                        if( (i.charAt(0) >= 'a' && i.charAt(0) <= 'z') || (i.charAt(0) >= 'A' && i.charAt(0) <= 'Z')){
                throw new InputMismatchException();
            }
            else{
                System.out.println("Grade for ["+ name+"]"+":"+"Grade"+"["+grade+"]");
            }
        }
        catch(InputMismatchException ss){
            System.out.println("Give the valid number");
        }
            
        } 
    }