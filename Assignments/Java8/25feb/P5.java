import java.util.*;
import java.util.stream.*;

class House {
    int id;
    String location;
    double rent;

    public House(int id, String location, double rent) {
        this.id = id;
        this.location = location;
        this.rent = rent;
    }

    public double getUpdatedRent() {
        return rent * 1.05; 
    }
}

public class P5 {
    public static void main(String[] args) {
        List<House> houses = Arrays.asList(
            new House(1, "Banganga", 6000),
            new House(2, "Nipania", 1600),
            new House(3, "Rajmohalla", 4000)
        );
  houses.stream()
            .map(house -> String.format("House ID: %d, Location: %s, Updated Rent: %.2f", 
                                        house.id, house.location, house.getUpdatedRent()))
            .forEach(System.out::println);
    }
}
