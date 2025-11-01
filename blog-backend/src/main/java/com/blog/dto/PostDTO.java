package com.blog.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PostDTO {
    private Long id;
    private String title;
    private String slug;
    private String content;
    private String excerpt;
    private UserDTO author;
    private CategoryDTO category;
    private Set<TagDTO> tags;
    private Integer viewCount;
    private Boolean published;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
