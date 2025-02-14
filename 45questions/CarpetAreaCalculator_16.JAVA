/*QUESTIO0N 16
Tina wants a new carpet for her rectangular dining room. Her dining room is a 5 meters by 7 meters rectangle.
 How much carpet does she need to buy to cover her entire dining room. */
 public class CarpetAreaCalculator_16 {
    public static void main(String[] args) {
        // Given dimensions of the dining room
        double length = 7; // Length of the dining room in meters
        double width = 5;  // Width of the dining room in meters

        // Calculate the area of the dining room
        double area = length * width;

        // Output the result
        System.out.printf("Tina needs to buy %.2f m² of carpet to cover her dining room.%n", area);
    }
}