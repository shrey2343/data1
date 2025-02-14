/*Modify an ArrayList
Objective: Develop a program to perform operations on an ArrayList.
Tasks:
Add 5 integers to an ArrayList.
Replace the second element with a new integer.
Remove the third element.
Display the updated ArrayList.
 */

import java.util.*;
import java.io.*;

class p4
{
    public static void main(String[] args) {
        
        List <Integer> Number=new ArrayList<Integer>();

        Number.add (143);
        Number.add (302);
        Number.add (760);
        Number.add (420);
        Number.add (307);

        System.out.println("List of Numbers before editing"+Number);


        Number.remove(1);
        System.out.println("List of Numbers after removing second element"+Number);

        Number.remove(2);
        System.out.println("List of Numbers after removing third element"+Number);
            }
            
        }