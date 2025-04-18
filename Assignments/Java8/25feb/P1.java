import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class P1{
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(-77, 75, -1, 532, -15, 0, 29, 58);

        List<Integer> positiveNumbers = numbers.stream()
                .filter(n -> n > 0)
                .collect(Collectors.toList());

        System.out.println("Positive Numbers: " + positiveNumbers);
    }
}