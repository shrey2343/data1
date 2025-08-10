package library.service;

import library.dao.StudentDAO;
import library.model.Student;

import java.sql.SQLException;
import java.util.List;

public class StudentService {

    private final StudentDAO studentDAO = new StudentDAO();

    public void addStudent(Student student) throws SQLException {
        studentDAO.addStudent(student);
    }

    public Student getStudent(int id) throws SQLException {
        return studentDAO.getStudent(id);
    }

    public List<Student> getAllStudents() throws SQLException {
        return studentDAO.getAllStudents();
    }
}
