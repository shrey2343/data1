import java.util.Scanner;

interface TitleCaseConverter{
       public String convert(String sentence);
}
public class P5 {
    public static void main(String[] args) {
        TitleCaseConverter tcc=(sentence)->{
            String[] words=sentence.split(" ");
            String result="";
            for(String word:words){
                result+=word.substring(0,1).toUpperCase()+word.substring(1).toLowerCase()+" ";
            }
            return result.trim();
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the sentence : ");
        String input=sc.nextLine();
        System.out.println(tcc.convert(input));
    }
}