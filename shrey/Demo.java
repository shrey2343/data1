import java.util.*;
import java.io.*;
class Demo{
public static void main(String args){
ArrayList<Integer>l=new ArrayList <Integer>();
l.add("rashmika");
l.add("deepika");
l.add("katappa");
l.add("bahubali");
System.out.println(l);
ListIterator itr=l.listIterator();

while(itr.hasNext())
{
String i =(String) itr.next();
if (i.equals("rashmika"))
itr.remove();
else if (i.equals ("deepika"))
itr.add("shivgami");
else if (i.equals ("katappa"))
itr.set("bhallaldev");
}
System.out.println(l);
}
}









