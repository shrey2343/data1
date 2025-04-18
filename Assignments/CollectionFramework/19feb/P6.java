<<<<<<< Updated upstream
import java.util.*;
interface ConcatStrings {
    String concatenate(String s1, String s2);
}

public class P6 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

       
        System.out.print("Enter the first string: ");
        String firstString = scanner.nextLine();
        System.out.print("Enter the second string: ");
        String secondString = scanner.nextLine();
        ConcatStrings concat = (s1, s2) -> s1 + s2;
        String result = concat.concatenate(firstString, secondString);
        System.out.println("Concatenated result: " + result);
    }
}
=======
import java.util.*;
interface ConcatStrings {
    String concatenate(String s1, String s2);
}

public class P6 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

       
        System.out.print("Enter the first string: ");
        String firstString = scanner.nextLine();
        System.out.print("Enter the second string: ");
        String secondString = scanner.nextLine();
        ConcatStrings concat = (s1, s2) -> s1 + s2;
        String result = concat.concatenate(firstString, secondString);
        System.out.println("Concatenated result: " + result);
    }
}
>>>>>>> Stashed changes
