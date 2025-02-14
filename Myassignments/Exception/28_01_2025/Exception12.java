import java.util.Scanner;
import java.io.*;
class UnderAgeException extends RuntimeException{
    UnderAgeException(String str){
        super (str);
        
    }
}
class DrivingLicence extends RuntimeException{
    DrivingLicence(String str1){
        super(str1);
    }
    void VerifyAge(){
    
    }
}
class Exception12 {
    public static void main(String args[]){
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the Name : ");
        String str=sc.nextLine();
        System.out.println("Enter the Age : ");
            int i=sc.nextInt();
            if(i<18 || i>100){
                throw new UnderAgeException("Enter valid Age !!");
            }
            else{
                System.out.println("Age of ["+str+"]"+"is Eligilble ["+i+"]");
            }
            
        }
        


    }


