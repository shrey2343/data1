import java.util.*;
import java.io.*;
class Demo3
{
public static void main (String args[])
{
LinkedList<String>l =new LinkedList <String>();
l.add("abc");
l.add("xyz");
l.add("www");
System.out.println (l);
l.addFirst("rashmika");
System.out.println (l);
l.addLast("rashmika");
System.out.println (l);
l.removeFirst ("rashmika");
System.out.println (l);
l.removeLast ("rashmika");
System.out.println (l);
System.out.println (l.getFirst());
System.out.println (l.getLast());

}
}