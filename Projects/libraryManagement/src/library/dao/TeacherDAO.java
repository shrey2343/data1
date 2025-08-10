package library.dao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class TeacherDAO {

    private static final String URL = "jdbc:mysql://localhost:3306/library_management";
    private static final String USER = "root";
    private static final String PASSWORD = "password";

    private Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }

    public void addTeacher(library.model.Teacher teacher) throws SQLException {
        String query = "INSERT INTO Teacher (name, subject, address) VALUES (?, ?, ?)";
        try (Connection connection = getConnection(); PreparedStatement statement = connection.prepareStatement(query)) {
            statement.setString(1, teacher.getName());
            statement.setString(2, teacher.getSubject());
            statement.setString(3, teacher.getAddress());
            statement.executeUpdate();
        }
    }
}
