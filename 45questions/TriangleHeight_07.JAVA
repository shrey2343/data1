/* QUESTION 07
Find the height of a triangle whose base is 50 cm and whose area is 500 cm².*/
public class TriangleHeight_07 {
    public static void main(String[] args) {
        // Given values
        double base = 50; // Base of the triangle in cm
        double area = 500; // Area of the triangle in cm²

        // Calculate the height using the area formula
        double height = (2 * area) / base;

        // Output the results
        System.out.println("Height of the triangle: " + height + " cm");
    }
}