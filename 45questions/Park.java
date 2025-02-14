                                   //QUESTION--05
/*If it costs 1600 rs. to fence a rectangular park of length 20 m at the rate of 25 rs. per m²,
 find the breadth of the park and its perimeter. Also, find the area of the field.*/
 public class Park {
    public static void main(String[] args) {
        // Given values
        int totalCost = 1600; // Total cost in Rs.
        int ratePerMeter = 25; // Rate of fencing in Rs. per meter
        int length = 20; // Length of the park in meters

        // Calculate total length of fencing
        int totalLength = totalCost / ratePerMeter;

        // Calculate breadth
        int breadth = (totalLength / 2) - length;

        // Calculate perimeter
        int perimeter = totalLength;

        // Calculate area
        int area = length * breadth;

        // Output the results
        System.out.println("Breadth of the park: " + breadth + " m");
        System.out.println("Perimeter of the park: " + perimeter + " m");
        System.out.println("Area of the park: " + area + " m²");
    }
}
