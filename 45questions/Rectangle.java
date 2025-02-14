//-----------------------------question 01---------------
/*1.	 The perimeter of a rectangle is 230 cm. If the length of the rectangle is 70 cm, find its breadth and area.*/
public class Rectangle {
    public static void main(String[] args) {
        // Given values
        int perimeter = 230; // Perimeter of the rectangle in cm
        int length = 70;     // Length of the rectangle in cm

        // Calculate breadth
        int breadth = (perimeter / 2) - length;

        // Calculate area
        int area = length * breadth;

        // Output the results
        System.out.println("Breadth of the rectangle: " + breadth + " cm");
        System.out.println("Area of the rectangle: " + area + " cm²");
    }
}