/* QNO 3. WAP to create product class with attributes pid, pname, pprice, plocation. create setter, getter and constructor in the class. create 5 objects and store them in arraylist...display all products using for each loop and ListIterator.
after that display only those products whose price is above 500. */

import java.util.*;
import java.io.*;
class Product{
    int pid;
    String pname;
    int pprice;
    String plocation;
      Product(int pid,String pname,int pprice,String plocation){
        this.pid=pid;
        this.pname=pname;
        this.pprice=pprice;
        this.plocation=plocation;
      }public int getpid(){
        return this.pid;
      }
      public String getpname(){
        return this.pname;
      }
      public int getpprice(){
        return this.pprice;
      }
      public String getplocation(){
        return this.plocation;
      }
      public String toString() {
		return "ID"+pid+"\nname"+pname+"\nprice"+pprice+"\nlocation"+plocation;
		
	}

}
public class P3{
  public static void main(String args[]) {
		ArrayList<Product> product=new ArrayList<>();
    Scanner sc=new Scanner(System.in);
		System.out.println("Enter the length of the data ");
		int i=sc.nextInt();
		for(int j=0;j<i;j++) {
			System.out.println("Enter the id");
			int pid=sc.nextInt();
			sc.nextLine();
			System.out.println("Enter the name");
			String pname=sc.nextLine();
			sc.nextLine();
			System.out.println("Enter the price");
			int pprice=sc.nextInt();
			sc.nextLine();
      if (pprice>0){
        System.out.println("Enter the location");
			String plocation=sc.nextLine();
			sc.nextLine();
			product.add(new Product(pid,pname,pprice,plocation));
		}
    else {
      System.out.println("Price is below 500");
    }
		for(Product p:product) {
			System.out.println(p);
			System.out.println();
		}
	}
  }
}





