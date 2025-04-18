<<<<<<< Updated upstream
import java.util.Scanner;


interface PalindromeChecker {
    boolean isPalindrome(String str);
}

public class P5 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        
        System.out.print("Enter a string to check if it's a palindrome: ");
        String input = scanner.nextLine();

        
        PalindromeChecker checker = str -> {
            String reversed = new StringBuilder(str).reverse().toString();
            return str.equalsIgnoreCase(reversed);
        };

        
        boolean result = checker.isPalindrome(input);
        System.out.println("Is the string a palindrome: " + result);
    }
=======
import java.util.Scanner;


interface PalindromeChecker {
    boolean isPalindrome(String str);
}

public class P5 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        
        System.out.print("Enter a string to check if it's a palindrome: ");
        String input = scanner.nextLine();

        
        PalindromeChecker checker = str -> {
            String reversed = new StringBuilder(str).reverse().toString();
            return str.equalsIgnoreCase(reversed);
        };

        
        boolean result = checker.isPalindrome(input);
        System.out.println("Is the string a palindrome: " + result);
    }
>>>>>>> Stashed changes
}