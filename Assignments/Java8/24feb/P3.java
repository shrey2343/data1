import java.util.function.*;
class P3{
    public static void main(String [] args){
        Function<Integer,Double> s = i->i*0.621;
        System.out.println(s.apply(10));
}
    }
