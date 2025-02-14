/* QUESTION 12
Find the area of a right angled triangle whose hypotenuse is 13 cm and one of its sides containing the right angle is 12 cm. Find the length of the other side.*/
public class RightAngledTriangleArea_12 {
    public static void main(String[] args) {
        // Given values
        double hypotenuse = 13; // Length of the hypotenuse in cm
        double sideA = 12; // Length of one side in cm

        // Calculate the other side using the Pythagorean theorem
        double sideB = Math.sqrt(Math.pow(hypotenuse, 2) - Math.pow(sideA, 2));

        // Calculate the area of the triangle
        double area = 0.5 * sideA * sideB;

        // Output the results
        System.out.printf("Length of the other side: %.2f cm%n", sideB);
        System.out.printf("Area of the right-angled triangle: %.2f cm²%n", area);
    }
}