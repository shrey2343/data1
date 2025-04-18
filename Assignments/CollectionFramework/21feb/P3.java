<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

class Product {
    int id;
    String name;
    double price;
    double rating;

    public Product(int id, String name, double price, double rating) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.rating = rating;
    }
    public String toString() {
        return "Product ID: " + id + ", Name: " + name + ", Price: " + price + ", Rating: " + rating;
    }
}

public class P3 {
    public static void main(String[] args) {
        List<Product> products = new ArrayList<>();
        products.add(new Product(1, "Laptop", 1200.0, 4.5));
        products.add(new Product(2, "Smartphone", 450.0, 4.3));
        products.add(new Product(3, "Tablet", 600.0, 3.9));
        products.add(new Product(4, "Monitor", 550.0, 4.1));
        products.add(new Product(5, "Headphones", 300.0, 4.0));
        Predicate<Product> isEligibleForDiscount = product -> product.price >= 500 && product.rating >= 4.0;

        List<Product> eligibleProducts = new ArrayList<>();
        for (Product product : products) {
            if (isEligibleForDiscount.test(product)) {
                eligibleProducts.add(product);
            }
        }
        System.out.println("Products eligible for a discount:");
        for (Product product : eligibleProducts) {
            System.out.println(product);
        }
    }
}
=======
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

class Product {
    int id;
    String name;
    double price;
    double rating;

    public Product(int id, String name, double price, double rating) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.rating = rating;
    }
    public String toString() {
        return "Product ID: " + id + ", Name: " + name + ", Price: " + price + ", Rating: " + rating;
    }
}

public class P3 {
    public static void main(String[] args) {
        List<Product> products = new ArrayList<>();
        products.add(new Product(1, "Laptop", 1200.0, 4.5));
        products.add(new Product(2, "Smartphone", 450.0, 4.3));
        products.add(new Product(3, "Tablet", 600.0, 3.9));
        products.add(new Product(4, "Monitor", 550.0, 4.1));
        products.add(new Product(5, "Headphones", 300.0, 4.0));
        Predicate<Product> isEligibleForDiscount = product -> product.price >= 500 && product.rating >= 4.0;

        List<Product> eligibleProducts = new ArrayList<>();
        for (Product product : products) {
            if (isEligibleForDiscount.test(product)) {
                eligibleProducts.add(product);
            }
        }
        System.out.println("Products eligible for a discount:");
        for (Product product : eligibleProducts) {
            System.out.println(product);
        }
    }
}
>>>>>>> Stashed changes
