import java.util.*;
import java.util.stream.*;
import java.util.function.*;
public class P97{
    public static void main(String []args){
        ArrayList<String> l = new ArrayList<String>();
        l.add("nakul");
        l.add("rohit");
        l.add("shreya");
        l.add("shrey");
        l.add("ashish");
System.out.println(l);
List<String> l2=l.stream().map(x->x.toUpperCase()).collect(Collectors.toList());
System.out.println(l2);
}
}

    
    

