/*
 * WAP to check if a given string contain special character or not
 */

 import java.util.*;

 class Main{
 
     public static void main(String[] args) {
         
         Scanner sc = new Scanner(System.in);
 
         System.out.println("Enter your Password");
 
         String s = sc.nextLine();

         int flag=0;
        
         if((s.length()>7&&s.length()<16)){

            for(int i = 0;i<s.length();i++){

                if((s.charAt(i)>='A'&&s.charAt(i)<='z')&&(s.charAt(i)<=9&&s.charAt(i)<=9)&&(s.charAt(i)=='@'||s.charAt(i)=='#'||s.charAt(i)=='$')&&(s.charAt(i)!=' ')){
    
                    flag =1;
                } 
         } 
         } else{

            flag = 0;
         }

         if(flag==0){

            System.out.println("Inavalid Password");
         } else{

            System.out.println("Valid Password");
         }
         
     }
 }