/* QUESTION 15
Shelly has a rectangular garden of length 22 m and breath 15 m. 
Her friend Rachel has a square garden of side 21 m. Whose garden is bigger and by how much?*/
public class GardenAreaComparison_15 {
    public static void main(String[] args) {
        // Given values for Shelly's garden
        double shellyLength = 22; // Length of Shelly's garden in meters
        double shellyBreadth = 15; // Breadth of Shelly's garden in meters

        // Given value for Rachel's garden
        double rachelSide = 21; // Side of Rachel's square garden in meters

        // Calculate the area of Shelly's garden
        double shellyArea = shellyLength * shellyBreadth;

        // Calculate the area of Rachel's garden
        double rachelArea = Math.pow(rachelSide, 2);

        // Determine whose garden is bigger
        String biggerGarden;
        double areaDifference;
        if (shellyArea > rachelArea) {
            biggerGarden = "Shelly's";
            areaDifference = shellyArea - rachelArea;
        } else {
            biggerGarden = "Rachel's";
            areaDifference = rachelArea - shellyArea;
        }

        // Output the results
        System.out.printf("Area of Shelly's garden: %.2f m²%n", shellyArea);
        System.out.printf("Area of Rachel's garden: %.2f m²%n", rachelArea);
        System.out.printf("%s garden is bigger by %.2f m²%n", biggerGarden, areaDifference);
    }
}