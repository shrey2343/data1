import java.util.Scanner;

interface CharacterCounter{
   public String count(String str,char c);
}
public class P6 {
    public static void main(String[] args) {
        CharacterCounter cc=(str,c)->{
            int count=0;
            for(int i=0;i<str.length();i++){
                if(str.charAt(i)==c){
                    count++;
                }
            }
        return String.valueOf(count);
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter a string : ");
        String str=sc.nextLine();
        System.out.println("Enter a character : ");
        char c=sc.next().charAt(0);
        System.out.println("The character "+c+" occurs "+cc.count(str,c)+" times in the string.");
    
    }
}