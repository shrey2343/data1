<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Hall implements Comparable<Hall> {
    private String name;
    private String contactNumber;
    private double costPerDay;
    private String ownerName;

    public Hall() {}

    public Hall(String name, String contactNumber, double costPerDay, String ownerName) {
        this.name = name;
        this.contactNumber = contactNumber;
        this.costPerDay = costPerDay;
        this.ownerName = ownerName;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    public double getCostPerDay() {
        return costPerDay;
    }

    public void setCostPerDay(double costPerDay) {
        this.costPerDay = costPerDay;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    @Override
    public String toString() {
        return String.format("%-15s %-15s %-10.2f %-15s", name, contactNumber, costPerDay, ownerName);
    }

    @Override
    public int compareTo(Hall hall) {
        return Double.compare(this.costPerDay, hall.costPerDay);
    }
}

public class P4 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of halls: ");
        int n = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over
        ArrayList<Hall> halls = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            System.out.println("Enter details of hall " + (i + 1));
            System.out.println("Enter hall name: ");
            String name = scanner.nextLine();
            System.out.println("Enter contact number: ");
            String contactNumber = scanner.nextLine();
            System.out.println("Enter cost per day: ");
            double costPerDay = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over
            System.out.println("Enter owner name: ");
            String ownerName = scanner.nextLine();

            Hall hall = new Hall(name, contactNumber, costPerDay, ownerName);
            halls.add(hall);
        }

        Collections.sort(halls);

        System.out.println("\nDetails of halls (sorted by cost per day):");
        System.out.println("---------------------------------------------------------");
        System.out.printf("%-15s %-15s %-10s %-15s\n", "Hall Name", "Contact Number", "Cost/Day", "Owner Name");
        System.out.println("---------------------------------------------------------");
        for (Hall hall : halls) {
            System.out.println(hall.toString());
        }
        System.out.println("---------------------------------------------------------");
    }
}
=======
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Hall implements Comparable<Hall> {
    private String name;
    private String contactNumber;
    private double costPerDay;
    private String ownerName;

    public Hall() {}

    public Hall(String name, String contactNumber, double costPerDay, String ownerName) {
        this.name = name;
        this.contactNumber = contactNumber;
        this.costPerDay = costPerDay;
        this.ownerName = ownerName;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    public double getCostPerDay() {
        return costPerDay;
    }

    public void setCostPerDay(double costPerDay) {
        this.costPerDay = costPerDay;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    @Override
    public String toString() {
        return String.format("%-15s %-15s %-10.2f %-15s", name, contactNumber, costPerDay, ownerName);
    }

    @Override
    public int compareTo(Hall hall) {
        return Double.compare(this.costPerDay, hall.costPerDay);
    }
}

public class P4 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of halls: ");
        int n = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over
        ArrayList<Hall> halls = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            System.out.println("Enter details of hall " + (i + 1));
            System.out.println("Enter hall name: ");
            String name = scanner.nextLine();
            System.out.println("Enter contact number: ");
            String contactNumber = scanner.nextLine();
            System.out.println("Enter cost per day: ");
            double costPerDay = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over
            System.out.println("Enter owner name: ");
            String ownerName = scanner.nextLine();

            Hall hall = new Hall(name, contactNumber, costPerDay, ownerName);
            halls.add(hall);
        }

        Collections.sort(halls);

        System.out.println("\nDetails of halls (sorted by cost per day):");
        System.out.println("---------------------------------------------------------");
        System.out.printf("%-15s %-15s %-10s %-15s\n", "Hall Name", "Contact Number", "Cost/Day", "Owner Name");
        System.out.println("---------------------------------------------------------");
        for (Hall hall : halls) {
            System.out.println(hall.toString());
        }
        System.out.println("---------------------------------------------------------");
    }
}
>>>>>>> Stashed changes
