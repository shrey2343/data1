                        //QUESTION 02
/*The area of a rectangle is 96 cm². If the breadth of the rectangle is 8 cm, find its length and perimeter. */
public class Rectangle_02 {
    public static void main(String[] args) {
        // Given values
        int area = 96; // Area of the rectangle in cm²
        int breadth = 8; // Breadth of the rectangle in cm

        // Calculate length
        int length = area / breadth;

        // Calculate perimeter
        int perimeter = 2 * (length + breadth);

        // Output the results
        System.out.println("Length of the rectangle: " + length + " cm");
        System.out.println("Perimeter of the rectangle: " + perimeter + " cm");
    }
}