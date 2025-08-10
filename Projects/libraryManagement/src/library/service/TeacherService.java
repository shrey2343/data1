package library.service;

import library.dao.TeacherDAO;
import library.model.Teacher;

import java.sql.SQLException;

public class TeacherService {

    private final TeacherDAO teacherDAO = new TeacherDAO();

    public void addTeacher(Teacher teacher) throws SQLException {
        teacherDAO.addTeacher(teacher);
    }
}
