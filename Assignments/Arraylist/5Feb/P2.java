/* QNo 2:

You are tasked with developing a simple inventory management system for a library that keeps track of book titles using a LinkedList. The program should allow the user to input a specified number of book titles and then display the list of books in the inventory.
Input format :
The first line of the input contains the number of books.
The subsequent lines each contain the title of a book.
Output format :
Displays the final list of books
Refer to the sample output
Sample test cases :
Input 1 :
2
The Great Gatsby
Moby Dick
Output 1 :
Books in the inventory:
The Great Gatsby
Moby Dick
Input 2 :
5
The Alchemist
Sapiens: A Brief History of Humankind
Educated
Becoming
The Book Thief
Output 2 :
Books in the inventory:
The Alchemist
Sapiens: A Brief History of Humankind
Educated
Becoming
The Book Thief
*/ import java.util.Scanner;
import java.util.*;
import java.io.*;

class Library{
    String BName;
    Library(String BName){
        this.BName=BName;
        
    }
public String toString(){
    return "Book Name:"+BName+"\n";
}
}
class P2{

    public static void main(String args[]){
        LinkedList<Library> l =new LinkedList <Library>();
        Scanner sc =new Scanner(System.in);
        System.out.println("Enter the quantity of books");
        int i=sc.nextInt();
        sc.nextLine();
        for(int j=0;j<i;j++){
            System.out.println("Enter the Book Name");
            String BName=sc.nextLine();
            l.add(new Library(BName));
        }
        for(Library L1:l){
            System.out.println(L1);
        }
        System.out.println("Books in inventory:"+"\n"+l);

    }
}