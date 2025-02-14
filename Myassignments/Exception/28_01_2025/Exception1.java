import java.util.Scanner;
import java.io.*;
class Exception1{
public static void main(String[] args) {
    System.out.println("main");
    try{
        int z = 10/0;
        }
     catch(ArithmeticException rr){
        System.out.println("Please do not enter Zero");
     }
     try{
        int a[] = {1,2,3,4};
        System.out.println(a [5]);
     }
     catch (ArrayIndexOutOfBoundsException ee){
        System.out.println("out of array");
     }
     try{
        String sr=null;
        System.out.println(sr.length());
     }
     catch (NullPointerException ss){
        System.out.println("String is empty");
     }
System.out.println("done");

}
}