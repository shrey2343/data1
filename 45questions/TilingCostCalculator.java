                                                            //QUESTION----4

public class TilingCostCalculator {
    public static void main(String[] args) {
        // Define the dimensions of the rectangular plot
        double plotLength = 300; // in meters
        double plotBreadth = 150; // in meters

        // Define the rate of tiling
        double rate = 6; // in dollars per hundred square meters

        // Calculate the area of the rectangular plot
        double plotArea = plotLength * plotBreadth;

        // Calculate the cost of tiling
        double cost = plotArea * rate / 100;

        System.out.println("Cost of tiling: $" + cost);
    }
}