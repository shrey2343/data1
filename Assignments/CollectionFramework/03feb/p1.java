/*WAP to store string data in arraylist and convert all the names into upper case which starts from a. */
import java.util.*;
import java.io.*;

class p1
{
    public static void main(String[] args) {
        
        List <String> Name=new ArrayList<String>();

        Name.add ("khushi");
        Name.add ("bhumi");
        Name.add ("Tushar");
        Name.add ("Anay");
        Name.add ("aayu");

        System.out.println("Names Are:"+Name);

        for (String l:Name){
            if (l.startsWith("A")){
                System.out.println(l.toUpperCase());
            }
            if (l.startsWith("a")){
                System.out.println(l.toUpperCase());
            }
        }
    }

}
/* */