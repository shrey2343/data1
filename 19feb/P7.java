import java.util.*;

interface Square{
    public int findsquare (int a);
}
class P7{
    public static void main (String args []){
        Square obj=a->a*a;
        System.out.println("Square is"+obj.findsquare(69));
    }
}