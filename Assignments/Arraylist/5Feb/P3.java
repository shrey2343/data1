import java.util.LinkedList;
import java.util.Scanner;

class Book{
	int bookId;
	String title;
	String author;
	String issuedofstudent;
	public int getBookId() {
		return bookId;
	}
	public void setBookId(int bookId) {
		this.bookId = bookId;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getAuthor() {
		return author;
	}
	public void setAuthor(String author) {
		this.author = author;
	}
	public String getIssuedofstudent() {
		return issuedofstudent;
	}
	public void setIssuedofstudent(String issuedofstudent) {
		this.issuedofstudent = issuedofstudent;
	}
	public Book(int bookId, String title, String author, String issuedofstudent) {
		this.bookId = bookId;
		this.title = title;
		this.author = author;
		this.issuedofstudent = issuedofstudent;
	}
	@Override
	public String toString() {
		return "Book [BookId()=" + getBookId() + ",Title()=" + getTitle() + ", Author()=" + getAuthor()
        + ", Issuedofstudent=" + getIssuedofstudent() + "]";
	}
}
public class P3 {
	public static void main(String[] args) {
		Scanner sc=new Scanner(System.in);
		LinkedList<Book> b=new LinkedList<Book>();
		System.out.println("enter the Size of list");
		int size=sc.nextInt();
		for(int i=0;i<size;i++) {
			System.out.println("enter the BookId");
			int a=sc.nextInt();
			System.out.println("enter the title");
			String B=sc.next();
			System.out.println("enter the author");
			String c=sc.next();
			System.out.println("enter the issuedofstudent");
			String d=sc.next();
			b.add(new Book(a, B, c, d));
		}
		System.out.println("Find if a particular bookId is currently issued");
		System.out.println("enter the name of issued student");
		String name=sc.next();
		for(int j=0;j<b.size();j++) {
			if(b.get(j).getIssuedofstudent().equals(name)) {
				System.out.println("currently issued");
			}else {
				System.out.println("not Issued");
			}
		}
		System.out.println("Display all issued books");
		for(Book boo:b) {
			System.out.println(boo);
		}
		
		}
}