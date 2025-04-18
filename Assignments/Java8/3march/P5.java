import java.io.*;  
import java.util.Scanner;

public class P5 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter the word to search: ");
        String searchWord = scanner.nextLine();
        File file = new File("document.txt");
        
        if (!file.exists()) {
            System.out.println("The file document.txt does not exist.");
            return;
        }
        
        int wordCount = 0;
        
        try (BufferedReader reader = new BufferedReader(new FileReader(file))) {
            String line;
            while ((line = reader.readLine()) != null) {
                String[] words = line.split("\\s+");
                for (String word : words) {
                    if (word.equalsIgnoreCase(searchWord)) {
                        wordCount++;
                    }
                }
            }
            
            System.out.println("The word '" + searchWord + "' appears " + wordCount + " times in document.txt.");
        } catch (IOException e) {
            System.out.println("An error occurred while reading the file.");
            e.printStackTrace();
        } finally {
            scanner.close();
        }
    }
}
