/* Search in an ArrayList
Objective: Write a program to search for an element in an ArrayList.

Tasks:

Allow the user to enter multiple strings into an ArrayList.
Prompt the user to enter a string to search for.
Check if the string exists in the list and display its position(s).*/
import java.util.*;
import java.io.*;
import java.util.Scanner;
class p5{
    public static void main (String args[])
    {
        Scanner sc =new Scanner (System.in);
        System.out.println("Enter Array Size:");
        int size = Integer.parseInt(sc.nextLine());
        List <String> Name=new ArrayList<String>(size);
        System.out.println("Enter the names : ");
        for(int i=0;i<size;i++){
            Name.add(sc.nextLine());
        }
        System.out.println("Names are :"+Name);
        System.out.println("Enter the name to check : ");
        String remove=sc.nextLine();
        if(Name.contains(remove)){
            System.out.println(Name+"Milgya nam ");
        }
        else{
            System.out.println(Name+ "Hum pe to he hi na !!");
        }
          
    }
}