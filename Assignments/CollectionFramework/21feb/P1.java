<<<<<<< Updated upstream
import java.util.function.Predicate;
import java.util.Scanner;

public class P1 {
    public static void main(String[] args) {
        Predicate<String> isValidEmail = email -> 
                email.contains("@") && email.endsWith(".com");
                Scanner scanner = new Scanner(System.in);
                System.out.print("Enter an email to validate: ");
                String email = scanner.nextLine();
               if (isValidEmail.test(email)) {
            System.out.println("The email is valid.");
        }
         else {
            System.out.println("The email is invalid.");
        }
    }
}
=======
import java.util.function.Predicate;
import java.util.Scanner;

public class P1 {
    public static void main(String[] args) {
        Predicate<String> isValidEmail = email -> 
                email.contains("@") && email.endsWith(".com");
                Scanner scanner = new Scanner(System.in);
                System.out.print("Enter an email to validate: ");
                String email = scanner.nextLine();
               if (isValidEmail.test(email)) {
            System.out.println("The email is valid.");
        }
         else {
            System.out.println("The email is invalid.");
        }
    }
}
>>>>>>> Stashed changes
