/* QUESTION 08
8. Find the base of a triangle whose altitude is 20 cm and area is 0.8 m².*/
public class TriangleBase_08 {
    public static void main(String[] args) {
        // Given values
        double altitude = 0.2; // Altitude of the triangle in meters
        double area = 0.8; // Area of the triangle in square meters

        // Calculate the base using the area formula
        double base = (2 * area) / altitude;

        // Output the results
        System.out.println("Base of the triangle: " + base + " m");
    }
}