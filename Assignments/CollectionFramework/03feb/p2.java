/*WAP to store integer values in arraylist and display only those values which are even. */

import java.util.*;
import java.io.*;

class P2
{
    public static void main(String[] args) {
        
        List <Integer> Number=new ArrayList<Integer>();

        Number.add (69);
        Number.add (302);
        Number.add (76);
        Number.add (420);
        Number.add (307);

        System.out.println("Numbers are:"+Number);

        for (Integer L:Number){
            if (L%2==0){
                System.out.println("Even Numers are:"+L);
            }
            
        }
    }

}
/* */