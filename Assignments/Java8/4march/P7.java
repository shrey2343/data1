import java.util.Scanner;

interface WordReverser{
    String reverseWords(String s);
}
public class P7 {
    public static void main(String[] args) {
        WordReverser wr=(s)->{
            String[] words=s.split(" ");
            String result="";
            for(String word:words){
                result+=new StringBuilder(word).reverse().toString()+" ";
            }
            return result.trim();
        };
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter a sentence : ");
        String input=sc.nextLine();
        System.out.println("The sentence before reversing the words : "+ input);
        //input=wr.reverseWords(input);

        System.out.println("The sentence after reversing the words : "+ wr.reverseWords(input));

    }
}