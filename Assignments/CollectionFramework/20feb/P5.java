<<<<<<< Updated upstream
import java.util.*;

interface WordCounter {
    int countWords(String s);
}

class P5 {
    public static void main(String[] args) {
        WordCounter wordCounter = s -> s.split("\\s+").length;
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter a string:");
        String name = sc.nextLine();
        System.out.println("Number of words: " + wordCounter.countWords(name));
        
    }
=======
import java.util.*;

interface WordCounter {
    int countWords(String s);
}

class P5 {
    public static void main(String[] args) {
        WordCounter wordCounter = s -> s.split("\\s+").length;
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter a string:");
        String name = sc.nextLine();
        System.out.println("Number of words: " + wordCounter.countWords(name));
        
    }
>>>>>>> Stashed changes
}