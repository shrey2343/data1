import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class P1 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter student names (type 'exit' to stop):");
        
        try (FileWriter writer = new FileWriter("students.txt")) {
            while (true) {
                String name = scanner.nextLine();
                if (name.equalsIgnoreCase("exit")) {
                    break;
                }
                writer.write(name + "\n");
            }
            System.out.println("Student names have been successfully written to students.txt");
        } catch (IOException e) {
            System.out.println("An error occurred while writing to the file.");
            e.printStackTrace();
        } finally {
            scanner.close();
        }
    }
}
