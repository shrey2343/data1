import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class P2 {
    public static void main(String[] args) {
        File file = new File("data.txt");
        
        if (!file.exists()) {
            System.out.println("The file data.txt does not exist.");
            return;
        }
        
        try (Scanner scanner = new Scanner(file)) {
            while (scanner.hasNextLine()) {
                System.out.println(scanner.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("An error occurred while reading the file.");
            e.printStackTrace();
        }
    }
}
