package com.cms.entity;
import lombok.Data;
import javax.persistence.*;

@Entity
@Data
public class Country {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String name;
}