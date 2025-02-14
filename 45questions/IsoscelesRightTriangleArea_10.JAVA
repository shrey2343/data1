/* QUESTION 10
Find the area of an isosceles right angled triangle of equal sides 15 cm each.*/
public class IsoscelesRightTriangleArea_10 {
    public static void main(String[] args) {
        // Given value
        double side = 15; // Length of the side in cm

        // Calculate the area using the formula for right-angled triangle
        double area = 0.5 * Math.pow(side, 2);

        // Output the results
        System.out.printf("Area of the isosceles right-angled triangle: %.1f cm²%n", area);
    }
}
