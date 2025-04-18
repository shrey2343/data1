<<<<<<< Updated upstream
import java.util.*;

 class Product implements Comparable<Product>{
    int pid;
    String pname;
    double price;
    int quantity;

    public Product(int pid, String pname, double price,int quantity) {
        this.pid = pid;
        this.pname = pname;
        this.price = price;
        this.quantity=quantity;
    }

    @Override
    public int compareTo(Product other) {
        return Integer.compare(this.pid, other.pid);
    }

    @Override
    public String toString() {
        return "Product [pid=" + pid + ", pname=" + pname + ", price=" + price + "]";
    }
 }
 class QuantityComparator implements Comparator<Product> {
    @Override
    public int compare(Product product1, Product product2) {
        return Integer.compare(product2.getquantity(), product1.getquantity());
    }
}

class ProductNameComparator implements Comparator<Product> {
    @Override
    public int compare(Product product1, Product product2) {
        return product1.getpname().compareTo(product2.getpname());
    }
}

 class P2{
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);
        List<Product> p=new ArrayList<Product>();
        System.out.println("Enter the number of the product you want to add : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the product id : ");
            int pid=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the product name : ");
            String pname=sc.nextLine();
            System.out.println("Enter the product price ");
            double price=sc.nextDouble();
            sc.nextLine();
            System.out.println("Enter the product quantity : ");
            int quantity=sc.nextInt();
            p.add(new Product(pid, pname, price, quantity));
        }

        System.out.println("Default Sorting (by Price):");
        Collections.sort(p);
        printProducts(p);

        System.out.println("\nSorting by Quantity (in descending order):");
        Collections.sort(products, new quantityComparator());
        printProducts(p);

        System.out.println("\nSorting by Product Name (in alphabetical order):");
        Collections.sort(products, new pnameComparator());
        printProducts(p);
    }

    public static void printProducts(List<Product> p) {
        for (Product Product : p) {
            System.out.println(Product.toString());
        }

    }
=======
import java.util.*;

 class Product implements Comparable<Product>{
    int pid;
    String pname;
    double price;
    int quantity;

    public Product(int pid, String pname, double price,int quantity) {
        this.pid = pid;
        this.pname = pname;
        this.price = price;
        this.quantity=quantity;
    }

    @Override
    public int compareTo(Product other) {
        return Integer.compare(this.pid, other.pid);
    }

    @Override
    public String toString() {
        return "Product [pid=" + pid + ", pname=" + pname + ", price=" + price + "]";
    }
 }
 class QuantityComparator implements Comparator<Product> {
    @Override
    public int compare(Product product1, Product product2) {
        return Integer.compare(product2.getquantity(), product1.getquantity());
    }
}

class ProductNameComparator implements Comparator<Product> {
    @Override
    public int compare(Product product1, Product product2) {
        return product1.getpname().compareTo(product2.getpname());
    }
}

 class P2{
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);
        List<Product> p=new ArrayList<Product>();
        System.out.println("Enter the number of the product you want to add : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the product id : ");
            int pid=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the product name : ");
            String pname=sc.nextLine();
            System.out.println("Enter the product price ");
            double price=sc.nextDouble();
            sc.nextLine();
            System.out.println("Enter the product quantity : ");
            int quantity=sc.nextInt();
            p.add(new Product(pid, pname, price, quantity));
        }

        System.out.println("Default Sorting (by Price):");
        Collections.sort(p);
        printProducts(p);

        System.out.println("\nSorting by Quantity (in descending order):");
        Collections.sort(products, new quantityComparator());
        printProducts(p);

        System.out.println("\nSorting by Product Name (in alphabetical order):");
        Collections.sort(products, new pnameComparator());
        printProducts(p);
    }

    public static void printProducts(List<Product> p) {
        for (Product Product : p) {
            System.out.println(Product.toString());
        }

    }
>>>>>>> Stashed changes
 }