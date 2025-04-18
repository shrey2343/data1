
import java.util.ArrayList;
import java.util.function.Predicate;

public class P2 {
    public static void main(String[] args) {
        ArrayList<String> passwords = new ArrayList<>();
        passwords.add("Hello@123");
        passwords.add("hello123");
        passwords.add("WELCOME!1");
        passwords.add("Test@99");
        passwords.add("Secure#2023");
        Predicate<String> hasMinLength = pwd -> pwd.length() >= 8;
        Predicate<String> hasUppercase = pwd -> pwd.matches(".*[A-Z].*");
        Predicate<String> hasLowercase = pwd -> pwd.matches(".*[a-z].*");
        Predicate<String> hasDigit = pwd -> pwd.matches(".*[0-9].*");
        Predicate<String> hasSpecialChar = pwd -> pwd.matches(".*[@#$%&*].*");
        Predicate<String> isStrongPassword = hasMinLength
                .and(hasUppercase)
                .and(hasLowercase)
                .and(hasDigit)
                .and(hasSpecialChar);
        for (String password : passwords) {
            if (isStrongPassword.test(password)) {
                System.out.println("Strong Password: " + password);
            } else {
                System.out.println("Weak Password: " + password);
            }
        }
    }
}

