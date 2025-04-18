<<<<<<< Updated upstream
import java.util.*;
import java.util.Map;
import java.util.TreeMap;
class P2{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the String : ");
        String name=sc.nextLine();
        Map<Character,Integer> fm=new TreeMap<>();

        for(char c: name.toCharArray()){
            fm.put(c,fm.getOrDefault(c,0)+1);
        }
        for(Map.Entry<Character,Integer>entry:fm.entrySet()){
            System.out.println("'"+entry.getKey()+"':"+entry.getValue());
        }
    }
=======
import java.util.*;
import java.util.Map;
import java.util.TreeMap;
class P2{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the String : ");
        String name=sc.nextLine();
        Map<Character,Integer> fm=new TreeMap<>();

        for(char c: name.toCharArray()){
            fm.put(c,fm.getOrDefault(c,0)+1);
        }
        for(Map.Entry<Character,Integer>entry:fm.entrySet()){
            System.out.println("'"+entry.getKey()+"':"+entry.getValue());
        }
    }
>>>>>>> Stashed changes
}