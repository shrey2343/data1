                                               //QUESTION----3
public class TileCalculator {
    public static void main(String[] args) {
        // Define the dimensions of the rectangular region
        int regionLength = 520;
        int regionBreadth = 140;

        // Define the dimensions of a single tile
        int tileLength = 13;
        int tileBreadth = 7;

        // Calculate the area of the rectangular region
        int regionArea = regionLength * regionBreadth;

        // Calculate the area of a single tile
        int tileArea = tileLength * tileBreadth;

        // Calculate the number of tiles needed
        int numTiles = regionArea / tileArea;

        System.out.println("Number of tiles needed: " + numTiles);
    }
}