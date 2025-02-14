import java.util.Scanner;

class IllegalArgumentException extends RuntimeException{
	IllegalArgumentException(String str){
		super(str);
	}
}
class Qustion{
	
	void validateGrade(String name, int grade) {
		try {
			if(grade <0 || grade>100) {
				throw new IllegalArgumentException("Invalid grade");
			}else {
				System.out.println();
			}
			
		}catch(IllegalArgumentException rr) {
			System.out.println(rr);
		}

		catch(Exception rr) {
			System.out.println(rr);
		}
	}}
public class Exception10{
	public static void main(String[] args) {
		Scanner scanner = new Scanner(System.in);
		Qustion q1 = new Qustion();
		try {
			System.out.print("give the value name and grade--------------------");
			q1.validateGrade(scanner.nextLine(), scanner.nextInt());
			System.out.println("done");
		} catch (Exception e) {
			System.out.println(e);
		}
	}
}