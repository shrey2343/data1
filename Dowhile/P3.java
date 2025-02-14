import java.util.Scanner;
public class P3 {
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);
        int choice,choice1,q,amount,net=0;
        do{
            System.out.println("1.Breakfast:\n 2.Lunch:\n 3.Dinner:");
            System.out.println("Enter your choice.:"); 
             choice=sc.nextInt();
             switch (choice) {
                case 1:System.out.println("Enter the number of Breakfast plates:");
                q=sc.nextInt();
                 amount=q*40;
                 System.out.println("Your amount is:"+amount);
                 case 2:System.out.println("Enter the number of Lunch plates:");
                q=sc.nextInt();
                 amount=q*120;
                 System.out.println("Your amount is:"+amount);
                 case 3:System.out.println("Enter the number of Dinner plates:");
                q=sc.nextInt();
                 amount=q*200;
                 System.out.println("Your amount is:"+amount);

                 net = net+amount;
                }System.out.println("DO you want to order more.....if yes,then press 1");
                choice1=sc.nextInt();
            }while(choice1==1);
        }
    }
                    




                
                