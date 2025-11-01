package com.blog.repository;

import com.blog.entity.Category;
import com.blog.entity.Post;
import com.blog.entity.Tag;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    Optional<Post> findBySlug(String slug);
    List<Post> findByPublishedTrueOrderByCreatedAtDesc();
    List<Post> findByCategory(Category category);

    @Query("SELECT p FROM Post p JOIN p.tags t WHERE t IN :tags AND p.published = true")
    List<Post> findByTagsIn(Set<Tag> tags);

    Page<Post> findByPublishedTrue(Pageable pageable);
    Page<Post> findByPublishedFalse(Pageable pageable);
    Page<Post> findByAuthorId(Long authorId, Pageable pageable);

    @Query("SELECT p FROM Post p WHERE p.published = true AND " +
           "(LOWER(p.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(p.content) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Post> searchPublishedPosts(String keyword, Pageable pageable);
}
