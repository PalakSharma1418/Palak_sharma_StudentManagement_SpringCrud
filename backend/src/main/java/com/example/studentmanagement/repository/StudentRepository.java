package com.example.studentmanagement.repository;

import com.example.studentmanagement.model.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class StudentRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // CREATE
    public int save(Student student) {
        String sql = "INSERT INTO students(name, email, course) VALUES (?, ?, ?)";
        return jdbcTemplate.update(
                sql,
                student.getName(),
                student.getEmail(),
                student.getCourse()
        );
    }

    // READ ALL
    public List<Student> findAll() {
        String sql = "SELECT * FROM students";

        return jdbcTemplate.query(sql, (rs, rowNum) ->
                new Student(
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("email"),
                        rs.getString("course")
                ));
    }

    // READ BY ID
    public Student findById(int id) {
        String sql = "SELECT * FROM students WHERE id=?";

        return jdbcTemplate.queryForObject(
                sql,
                new Object[]{id},
                (rs, rowNum) ->
                        new Student(
                                rs.getInt("id"),
                                rs.getString("name"),
                                rs.getString("email"),
                                rs.getString("course")
                        )
        );
    }

    // UPDATE
    public int update(int id, Student student) {
        String sql = "UPDATE students SET name=?, email=?, course=? WHERE id=?";

        return jdbcTemplate.update(
                sql,
                student.getName(),
                student.getEmail(),
                student.getCourse(),
                id
        );
    }

    // DELETE
    public int delete(int id) {
        String sql = "DELETE FROM students WHERE id=?";
        return jdbcTemplate.update(sql, id);
    }
}