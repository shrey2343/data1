//question  2...............................
/*Basic Exception Handling:

Write a program to divide two numbers input by the user. Handle exceptions for the following:
Division by zero
Invalid input (e.g., entering non-numeric values)
Ensure the program continues to run until the user chooses to exit. 

*/



import java.util.Scanner;

class Ops88{
    public static void main (String []args){
        Scanner sc = new Scanner(System.in);
        int choice = 0;
        
        System.out.println("you want to start the program then enter 1 ");
        int i = sc.nextInt();
        if (i==1){
            for( i =0;i<=1;i++){
                      System.out.println("enter a First number ");
                      int x = sc.nextInt();
            
                      System.out.println("enter a Second number ");
                      int y = sc.nextInt();
        try
        {
             int z = x/y;
            }
            catch (Exception rr)
            {
            System.out.println("enter non numeric value ");
        }
        System.out.println("if you  want to continue then enter 1");
        int check = sc.nextInt();
        if(check==1)
        {
            i=0;
       }
       
       {
        System.out.println("thank you");
        i++;
    }
}
}
else
{
    System.out.println("Thank you");
    
}
}    }  



