<<<<<<< Updated upstream
import java.util.function.Predicate;

public class P1{

    public static void main(String[] args) {
        Predicate<String> isStrongPassword = password -> {
            if (password.length() < 8) return false;

            boolean hasUppercase = false;
            boolean hasLowercase = false;
            boolean hasDigit = false;
            boolean hasSpecialChar = false;

            for (char ch : password.toCharArray()) {
                if (Character.isUpperCase(ch)) hasUppercase = true;
                else if (Character.isLowerCase(ch)) hasLowercase = true;
                else if (Character.isDigit(ch)) hasDigit = true;
                else if (isSpecialCharacter(ch)) hasSpecialChar = true;
            }

            return hasUppercase && hasLowercase && hasDigit && hasSpecialChar;
        };

    
        testPassword("Hello@123", isStrongPassword);
        testPassword("hello123", isStrongPassword);
        testPassword("WELCOME!1", isStrongPassword);
        testPassword("StrongPass1$", isStrongPassword);
        testPassword("Weakpass", isStrongPassword);
    }

    private static boolean isSpecialCharacter(char ch) {
        String specialChars = "@#$%&*!^_+=-|<>?/";
        return specialChars.indexOf(ch) >= 0;
    }
    private static void testPassword(String password, Predicate<String> predicate) {
        if (predicate.test(password)) {
            System.out.println("Input: \"" + password + "\"\nOutput: Strong Password\n");
        } else {
            System.out.println("Input: \"" + password + "\"\nOutput: Weak Password\n");
        }
    }
}
=======
import java.util.function.Predicate;

public class P1{

    public static void main(String[] args) {
        Predicate<String> isStrongPassword = password -> {
            if (password.length() < 8) return false;

            boolean hasUppercase = false;
            boolean hasLowercase = false;
            boolean hasDigit = false;
            boolean hasSpecialChar = false;

            for (char ch : password.toCharArray()) {
                if (Character.isUpperCase(ch)) hasUppercase = true;
                else if (Character.isLowerCase(ch)) hasLowercase = true;
                else if (Character.isDigit(ch)) hasDigit = true;
                else if (isSpecialCharacter(ch)) hasSpecialChar = true;
            }

            return hasUppercase && hasLowercase && hasDigit && hasSpecialChar;
        };

    
        testPassword("Hello@123", isStrongPassword);
        testPassword("hello123", isStrongPassword);
        testPassword("WELCOME!1", isStrongPassword);
        testPassword("StrongPass1$", isStrongPassword);
        testPassword("Weakpass", isStrongPassword);
    }

    private static boolean isSpecialCharacter(char ch) {
        String specialChars = "@#$%&*!^_+=-|<>?/";
        return specialChars.indexOf(ch) >= 0;
    }
    private static void testPassword(String password, Predicate<String> predicate) {
        if (predicate.test(password)) {
            System.out.println("Input: \"" + password + "\"\nOutput: Strong Password\n");
        } else {
            System.out.println("Input: \"" + password + "\"\nOutput: Weak Password\n");
        }
    }
}
>>>>>>> Stashed changes
