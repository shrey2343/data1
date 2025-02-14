/* QUESTION 13
The area of a right triangle is 184 cm² and one of its legs is 16 cm long. Find the length of other leg.*/
public class RightTriangleOtherLeg_13 {
    public static void main(String[] args) {
        // Given values
        double area = 184; // Area of the triangle in cm²
        double leg1 = 16; // Length of one leg in cm

        // Calculate the length of the other leg
        double leg2 = (2 * area) / leg1;

        // Output the result
        System.out.printf("Length of the other leg: %.2f cm%n", leg2);
    }
}