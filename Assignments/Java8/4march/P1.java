import java.util.Scanner;

interface RemoveSpaces{
    String clean(String s);
}
class P1{
    public static void main(String[] args) {
        RemoveSpaces rs=s->s.replace(" ", "");
            Scanner sc=new Scanner(System.in);
            System.out.println("Enter a String : ");
            String input=sc.nextLine();
            System.out.println("Original String : "+input);
            System.out.println("String after removing spaces : " + rs.clean(input));

        };
    }
