<<<<<<< Updated upstream
import java.util.*;

class P1{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        Map<String,String> m=new HashMap<String,String>();
        System.out.println("Enter the number of the elements you want to display: ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the country name:");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the country capital : ");
            String capital=sc.nextLine();
            System.out.println("Country Capital are : "+capital);
            for(Map.Entry<String,String> entry:m.entrySet()){
                System.out.println(entry.getKey()+" : "+entry.getValue());
            }
        }
    }
=======
import java.util.*;

class P1{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        Map<String,String> m=new HashMap<String,String>();
        System.out.println("Enter the number of the elements you want to display: ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the country name:");
            String name=sc.nextLine();
            sc.nextLine();
            System.out.println("Enter the country capital : ");
            String capital=sc.nextLine();
            System.out.println("Country Capital are : "+capital);
            for(Map.Entry<String,String> entry:m.entrySet()){
                System.out.println(entry.getKey()+" : "+entry.getValue());
            }
        }
    }
>>>>>>> Stashed changes
}