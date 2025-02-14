/* QUESTION ---09
Find the area of an equilateral triangle, the length of whose sides is 12 cm.*/
public class EquilateralTriangleArea_09 {
    public static void main(String[] args) {
        // Given value
        double side = 12; // Length of the side in cm

        // Calculate the area using the formula for equilateral triangle
        double area = (Math.sqrt(3) / 4) * Math.pow(side, 2);

        // Output the results
        System.out.printf("Area of the equilateral triangle: %.2f cm²%n", area);
    }
}