import java.util.ArrayList;
import java.util.List;
import java.util.stream.*;

class Collector {
    public static void main(String[] args) {
        ArrayList<String> l = new ArrayList<String>();
        l.add("abc");
        l.add("rashmika");
        l.add("rizwan");
        l.add("xyz");

        System.out.println("Original List: " + l);

        List<String> l2 = l.stream()
                           .filter(x -> x.startsWith("r"))
                           .collect(Collectors.toList());

        System.out.println("Filtered List (starts with 'r'): " + l2);
    }
}