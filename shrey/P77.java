import java.sql.Connection;
import java.sql.*;
public class P77{
public static void main(String[] args) throws SQLException {
	 String url = "jdbc:mysql://localhost:3306/beans";
			      Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/beans", "root", "Shrey@2343");
			      System.out.println("Connection hogya ");
			      Statement st=con.createStatement();
			      System.out.println("statement object created");
			      st.executeUpdate ("create table jdbcl(id int,name varchar(20),salary int)");
			      System.out.println("table bhi create hogyi");
			      
}
}