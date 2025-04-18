import java.io.*;

public class P4 {
    public static void main(String[] args) {
        File file = new File("input.txt");
        
        if (!file.exists()) {
            System.out.println("The file input.txt does not exist.");
            return;
        }
        
        int wordCount = 0;
        int charCount = 0;
        
        try (BufferedReader reader = new BufferedReader(new FileReader(file))) {
            String line;
            while ((line = reader.readLine()) != null) {
                charCount += line.length();
                wordCount += line.split("\\s+").length;
            }
            
            System.out.println("Total Words: " + wordCount);
            System.out.println("Total Characters: " + charCount);
        } catch (IOException e) {
            System.out.println("An error occurred while reading the file.");
            e.printStackTrace();
        }
    }
}
