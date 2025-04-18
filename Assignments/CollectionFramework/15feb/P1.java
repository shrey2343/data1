<<<<<<< Updated upstream
import java.util.*;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;
import Player.PlayerName;

import java.io.*;
class Player implements Comparable<Player>{
    int pid;
    String pname;
    int matchesPlayed;
    double avgScore;

    Player(int pid,String pname,int matchesPlayed,double avgScore){
        this.pid=pid;
        this.pname=pname;
        this.matchesPlayed=matchesPlayed;
        this.avgScore=avgScore;
    }

    public int getpid(){
        return pid;
    }
    public String getPname() {
        return pname;
    }
    public int getmatchesPlayed(){
        return matchesPlayed;
    }
    public double getavgScore(){
        return avgScore;
    }
    public int compareTo(Player p){
        if(this.avgScore>p.avgScore){
            return +1;
        }
        else if(this.avgScore<p.avgScore){
            return -1;
        }
        else{
            return 0;
        }
    }
    public String toString(){
        return "Person name = "+pname+" pid = "+pid+" MatchesPlayed = "+matchesPlayed+" AvgScaore = "+avgScore;
    }
    class Match implements Comparator<Player>
    {
        public int compare(Player p1,Player p2){
            if(p1.matchesPlayed>p2.matchesPlayed){
                return -1;
            }
            else if(p1.matchesPlayed<p2.matchesPlayed){
                return +1;
            }
            else{
                return 0;
            }
        }
    }
    class PlayerName implements Comparator<Player>{
        public int compare(Player p1,Player p2){
            return p1.name.compareTo(p2.name);
        }
    }
}
class P1{
    public static void main(String[] args) {
        TreeSet<Player> t=new TreeSet<Player>();
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of the player you want to add : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the player id : ");
            int pid=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the player name : ");
            String pname=sc.nextLine();
            System.out.println("Enter the matches played by the player : ");
            int matchesPlayed=sc.nextInt();
            System.out.println("Enter the average Score of the player : ");
            double avgScore=sc.nextDouble();
            t.add(new Player (pid,pname,matchesPlayed,avgScore));

        }
        System.out.println("Before sorting ");
        System.out.println(t);

        System.out.println("After sorting by average score ");
        Collections.sort(t);
        System.out.println(t);

        System.out.println("After sorting Comparator playerMatches Descending ");
        Collections.sort(t,new Match());
        System.out.println(t);

        System.out.println("After sorting Comparator Player name ");
        Collections.sort(t,new PlayerName());
        System.out.println(t);
    }
}
=======
import java.util.*;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;
import Player.PlayerName;

import java.io.*;
class Player implements Comparable<Player>{
    int pid;
    String pname;
    int matchesPlayed;
    double avgScore;

    Player(int pid,String pname,int matchesPlayed,double avgScore){
        this.pid=pid;
        this.pname=pname;
        this.matchesPlayed=matchesPlayed;
        this.avgScore=avgScore;
    }

    public int getpid(){
        return pid;
    }
    public String getPname() {
        return pname;
    }
    public int getmatchesPlayed(){
        return matchesPlayed;
    }
    public double getavgScore(){
        return avgScore;
    }
    public int compareTo(Player p){
        if(this.avgScore>p.avgScore){
            return +1;
        }
        else if(this.avgScore<p.avgScore){
            return -1;
        }
        else{
            return 0;
        }
    }
    public String toString(){
        return "Person name = "+pname+" pid = "+pid+" MatchesPlayed = "+matchesPlayed+" AvgScaore = "+avgScore;
    }
    class Match implements Comparator<Player>
    {
        public int compare(Player p1,Player p2){
            if(p1.matchesPlayed>p2.matchesPlayed){
                return -1;
            }
            else if(p1.matchesPlayed<p2.matchesPlayed){
                return +1;
            }
            else{
                return 0;
            }
        }
    }
    class PlayerName implements Comparator<Player>{
        public int compare(Player p1,Player p2){
            return p1.name.compareTo(p2.name);
        }
    }
}
class P1{
    public static void main(String[] args) {
        TreeSet<Player> t=new TreeSet<Player>();
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the number of the player you want to add : ");
        int n=sc.nextInt();
        for(int i=0;i<n;i++){
            System.out.println("Enter the player id : ");
            int pid=sc.nextInt();
            sc.nextLine();
            System.out.println("Enter the player name : ");
            String pname=sc.nextLine();
            System.out.println("Enter the matches played by the player : ");
            int matchesPlayed=sc.nextInt();
            System.out.println("Enter the average Score of the player : ");
            double avgScore=sc.nextDouble();
            t.add(new Player (pid,pname,matchesPlayed,avgScore));

        }
        System.out.println("Before sorting ");
        System.out.println(t);

        System.out.println("After sorting by average score ");
        Collections.sort(t);
        System.out.println(t);

        System.out.println("After sorting Comparator playerMatches Descending ");
        Collections.sort(t,new Match());
        System.out.println(t);

        System.out.println("After sorting Comparator Player name ");
        Collections.sort(t,new PlayerName());
        System.out.println(t);
    }
}
>>>>>>> Stashed changes
