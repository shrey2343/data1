import java.util.Objects;
class Person
{
int id;
String name;

Person(int id, String name)
{
this.id=id;
this.name=name;
}
Person(){

}
public String toString()
{
return id+":"+name;
}
public boolean equals (Person P){
    return this.id==P.id && this.name.equals(P.name);
}
public int hashCode(){
    return Objects.hash(id,name);
}
}
class Student extends Person
{
String tension;
Student(int id,String name,String tension)
{
super(id,name);
this.tension=tension;
}
public String toString()
{
return id+":"+name+":"+tension;
}
public boolean equals (Student S){
    return this.id==S.id && this.name.equals(S.name);
}
public int hashCode(){
    return Objects.hash(id,name,tension);
}
}
class Mastikhor extends Student{
    String party;
    Mastikhor(int id,String name,String tension,String party)
    {
        super (id,name,tension);
        this.party=party;

    }
    public String toString()
{
return id+":"+name+":"+tension+":"+party;
}
public boolean equals (Mastikhor M){
    return this.id==M.id && this.name.equals(M.name);
}
public int hashCode(){
    return Objects.hash(id,name,tension,party);
}
}
class Demo90
{
public static void main(String args[])
{
Mastikhor p1=new Mastikhor(101,"rashmika","assignment","blender");
Mastikhor p2=new Mastikhor(101,"rashmika","assignment","blender");
System.out.println(p1.equals(p2));
System.out.println(p1.hashCode());
System.out.println(p2.hashCode());
System.out.println(p1);
System.out.println(p2);
}
}
                   









