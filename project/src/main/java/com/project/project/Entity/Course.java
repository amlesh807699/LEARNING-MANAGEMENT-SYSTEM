package com.project.project.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String thumbnail;
    private String title;
    private String description;
    private String category;
    private Double price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnore
    private Teacher teacher;

    @OneToMany(mappedBy = "course", fetch = FetchType.LAZY ,cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Enrollment> enrollments;

    @OneToMany(mappedBy = "course", fetch = FetchType.LAZY ,cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Lesson> lessons;
}
