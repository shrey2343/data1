import java.util.function.*;
class P4 {
public static void main (String [] args){
    Function<String,String> s = i->{
        StringBuilder sb = new StringBuilder(i);
        return sb.reverse().toString(); 
    };
    System.out.println(s.apply("shrey"));
}
}