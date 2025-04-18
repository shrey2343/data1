<<<<<<< Updated upstream
import java.util.*;
import java.util.Scanner;
import java.util.ArrayList;
import java.util.Collections;
class Hall implements Comparable<Hall>{
    public String name;
    public int contact;
    public int costPerDay;
    public String ownerName;

    public Hall(String name, int contact,int costPerDay, String ownerName){
        this.name = name;
        this.contact = contact;
        this.costPerDay = costPerDay;
        this.ownerName = ownerName;
    }
    public String getname(){
        return name;
    }
    public int getcontact(){
        return contact;
    }
    public int getcostPerDay(){
        return costPerDay;
    }
    public String getownerName(){
        return ownerName;
    }
    public String toString(){
        return "Name : "+name+" Contact : "+contact+" Cost Per Day : "+costPerDay+" Owner Name : "+ownerName;
    }
    public int compareTo(Hall h){
        return Integer.compare(contact, costPerDay);
    }
}

class P5{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of halls : ");
        int n=sc.nextInt();
        sc.nextLine();

        ArrayList<Hall> hall=new ArrayList<>();

        for(int i=0;i<n;i++){
            System.out.println("Enter the hall "+(i+1)+" details : ");
            System.out.println("Enter the name : ");
            String name=sc.nextLine();
            System.out.println("Enter the contact : ");
            int contact=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the cost per day : ");
            int costPerDay=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the owner name : ");
            String ownerName=sc.nextLine();
            Hall h=new Hall(name, contact, costPerDay, ownerName);
            hall.add(h);
        }
        Collections.sort(hall);
        System.out.println("Halls sorted by cost per day");
        for(Hall h : hall){
            System.out.println(h);
        }    
    }
=======
import java.util.*;
import java.util.Scanner;
import java.util.ArrayList;
import java.util.Collections;
class Hall implements Comparable<Hall>{
    public String name;
    public int contact;
    public int costPerDay;
    public String ownerName;

    public Hall(String name, int contact,int costPerDay, String ownerName){
        this.name = name;
        this.contact = contact;
        this.costPerDay = costPerDay;
        this.ownerName = ownerName;
    }
    public String getname(){
        return name;
    }
    public int getcontact(){
        return contact;
    }
    public int getcostPerDay(){
        return costPerDay;
    }
    public String getownerName(){
        return ownerName;
    }
    public String toString(){
        return "Name : "+name+" Contact : "+contact+" Cost Per Day : "+costPerDay+" Owner Name : "+ownerName;
    }
    public int compareTo(Hall h){
        return Integer.compare(contact, costPerDay);
    }
}

class P5{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of halls : ");
        int n=sc.nextInt();
        sc.nextLine();

        ArrayList<Hall> hall=new ArrayList<>();

        for(int i=0;i<n;i++){
            System.out.println("Enter the hall "+(i+1)+" details : ");
            System.out.println("Enter the name : ");
            String name=sc.nextLine();
            System.out.println("Enter the contact : ");
            int contact=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the cost per day : ");
            int costPerDay=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the owner name : ");
            String ownerName=sc.nextLine();
            Hall h=new Hall(name, contact, costPerDay, ownerName);
            hall.add(h);
        }
        Collections.sort(hall);
        System.out.println("Halls sorted by cost per day");
        for(Hall h : hall){
            System.out.println(h);
        }    
    }
>>>>>>> Stashed changes
}