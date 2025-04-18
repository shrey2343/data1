import java.util.*;
import java.util.Comparator;

class MyComparator implements Comparator <String>{
public int compare(String s1,String s2){
return -s1.compareTo(s2);

}
}
class Demo101{
public static void main (String args[]){
 Queue <String> q=new PriorityQueue<String>(15,MyComparator());
System.out.println(q.peek());
System.out.println(q.element());

q.offer("A");
q.offer("Z");
q.offer("L");
q.offer("W");
System.out.println(q);
}
}






