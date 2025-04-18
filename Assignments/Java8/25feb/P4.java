import java.util.*;
import java.util.stream.*;

class Product {
    int id;
    String name;
    double price;

    public Product(int id, String name, double price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    
    public String toString() {
        return String.valueOf(price);
    }
}

public class P4 {
    public static void main(String[] args) {
        List<Product> products = Arrays.asList(
            new Product(1, "Product A", 1000.0),
            new Product(2, "Product B", 2000.0),
            new Product(3, "Product C", 3000.0)
        );

        List<Double> updatedPrices = products.stream()
            .map(p -> p.getPrice() * 1.15) 
            .collect(Collectors.toList());

        System.out.println("Updated Prices:-- " + updatedPrices);
    }
}
