package com.indeed.server.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PostDTO {

    @NotEmpty
    private String profile;

    @NotEmpty
    private String type;

    @NotEmpty
    private String description;

    @NotEmpty
    private String experience;

    @NotNull
    private String technology[];

    @NotEmpty
    private String salary;


}
