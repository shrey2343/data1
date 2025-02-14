//----------------------QUESTION 06
/* Find the area of a triangle, sides of which are 10 cm and 9 cm and the perimeter 36 cm.*/
public class TriangleArea_06 {
    public static void main(String[] args) {
        // Given values
        int a = 10; // Side a in cm
        int b = 9;  // Side b in cm
        int perimeter = 36; // Perimeter in cm

        // Calculate the third side
        int c = perimeter - (a + b);

        // Calculate the semi-perimeter
        double s = (double) perimeter / 2;

        // Calculate the area using Heron's formula
        double area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

        // Output the results
        System.out.println("Area of the triangle: " + area + " cm²");
    }
}