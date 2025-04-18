<<<<<<< Updated upstream
import java.util.function.Predicate;
import java.util.Scanner;

public class P2 {
    public static void main(String[] args) {
        
        Predicate<String> isPalindrome = str -> {
            String cleanedStr = str.replaceAll("\\s+", "").toLowerCase();
            return new StringBuilder(cleanedStr).reverse().toString().equals(cleanedStr);
        };
         Scanner scanner = new Scanner(System.in);
        System.out.print("Enter a string to check if it is a palindrome: ");
        String input = scanner.nextLine();
        if (isPalindrome.test(input)) {
            System.out.println("The string is a palindrome.");
        } else {
            System.out.println("The string is not a palindrome.");
        }
    }
}
=======
import java.util.function.Predicate;
import java.util.Scanner;

public class P2 {
    public static void main(String[] args) {
        
        Predicate<String> isPalindrome = str -> {
            String cleanedStr = str.replaceAll("\\s+", "").toLowerCase();
            return new StringBuilder(cleanedStr).reverse().toString().equals(cleanedStr);
        };
         Scanner scanner = new Scanner(System.in);
        System.out.print("Enter a string to check if it is a palindrome: ");
        String input = scanner.nextLine();
        if (isPalindrome.test(input)) {
            System.out.println("The string is a palindrome.");
        } else {
            System.out.println("The string is not a palindrome.");
        }
    }
}
>>>>>>> Stashed changes
