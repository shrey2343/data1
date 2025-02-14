/*QUESTION 11
The base and height of a triangle are in the ratio 8 : 5 and its area is 320 m². Find the height and base of the triangle.*/
public class TriangleBaseHeight_11 {
    public static void main(String[] args) {
        // Given values
        double area = 320; // Area of the triangle in square meters
        double ratioBase = 8; // Ratio of base to height
        double ratioHeight = 5; // Ratio of height to base

        // Calculate x
        double x = Math.sqrt(area / (0.5 * ratioBase * ratioHeight));

        // Calculate the base and height
        double base = ratioBase * x;
        double height = ratioHeight * x;

        // Output the results
        System.out.println("Base of the triangle: " + base + " m");
        System.out.println("Height of the triangle: " + height + " m");
    }
}