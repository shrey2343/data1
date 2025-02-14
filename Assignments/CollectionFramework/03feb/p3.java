/*WAP to store integer values in arraylist and display only those numbers which are perfect numbers. */
import java.util.ArrayList;
import java.util.Scanner;

class p3 {

    public static boolean isPerfect(int number) {
        if (number <= 1) return false;

        int sum = 1;
        for (int i = 2; i <= number / 2; i++) {
            if (number % i == 0) {
                sum += i;
            }
        }
        return sum == number;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Integer> numbers = new ArrayList<>();

        System.out.print("Enter the number of elements: ");
        int n = scanner.nextInt();
        System.out.println("Enter " + n + " integers:");
        for (int i = 0; i < n; i++) {
            numbers.add(scanner.nextInt());
        }
        System.out.println("Perfect numbers in the list are:");
        for (int num : numbers) {
            if (isPerfect(num)) {
                System.out.println(num);
            }
        }

        scanner.close();
    }
}