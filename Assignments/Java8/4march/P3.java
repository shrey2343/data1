import java.util.Scanner;
interface LeapYearFinder{
    boolean isleapyear(int year);
}
public class P3 {
    public static void main(String[] args) {
        LeapYearFinder lyf=(year)->{
            if(year%4==0){
                if(year%100==0){
                    if(year%400==0){
                        return true;
                    }
                    return false;
                }
                return true;
            }
            return false;
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the year : ");
        int year=sc.nextInt();
        if(lyf.isleapyear(year)){
            System.out.println(year+" is a leap year.");
        }
        else{
            System.out.println(year+" is not a leap year.");
        }

       // System.out.println(lyf.isleapyear(2020));
       // System.out.println(lyf.isleapyear(2021));
    }
}
