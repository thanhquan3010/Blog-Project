# Personal IT Blog Development Plan
## React, Next.js & Java Stack

---

## 1. Project Overview

**Objective:** Build a full-stack personal IT blog where users can read articles, search content, comment, and interact with IT-related posts.

**Target Features:**
- Display blog posts with markdown support
- Search and filter functionality
- User authentication and authorization
- Admin dashboard for content management
- Comment system
- Tags and categories
- SEO optimization
- Responsive design

---

## 2. Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend Layer                           │
│                  (React + Next.js)                          │
│  - UI Components  - Pages  - State Management               │
└─────────────────────────────────────────────────────────────┘
                            ↕
                    REST API / GraphQL
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                     Backend Layer                            │
│                    (Java + Spring Boot)                     │
│  - API Controllers  - Services  - Database Access          │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    Database Layer                            │
│                  (PostgreSQL/MySQL)                         │
│  - Users  - Posts  - Comments  - Categories                │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Tech Stack Details

### Frontend
- **React 18+** - UI library
- **Next.js 14+** - Framework (App Router)
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Server state management
- **Zustand or Context API** - Client state management
- **next-mdx-remote** or **remark** - Markdown rendering
- **next-auth** - Authentication (client-side)
- **Axios** - HTTP client

### Backend
- **Java 17+** - Language
- **Spring Boot 3.x** - Framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Database access
- **PostgreSQL** - Primary database
- **Redis** - Caching
- **Lombok** - Reduce boilerplate
- **MapStruct** - DTO mapping
- **Swagger/OpenAPI** - API documentation
- **Docker** - Containerization

### DevOps & Deployment
- **Docker & Docker Compose** - Local development
- **GitHub/GitLab** - Version control
- **GitHub Actions/GitLab CI** - CI/CD pipeline
- **Vercel** - Frontend hosting (optional)
- **AWS/DigitalOcean** - Backend hosting

---

## 4. Phase 1: Project Setup & Infrastructure (Week 1)

### 4.1 Backend Setup

**Step 1: Initialize Spring Boot Project**
```bash
# Using Spring Boot CLI or Spring Initializr
# Dependencies needed:
- Spring Web
- Spring Security
- Spring Data JPA
- PostgreSQL Driver
- Lombok
- Validation
- OpenAPI 3
```

**Step 2: Project Structure**
```
blog-backend/
├── src/main/java/com/blog/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   ├── dto/
│   ├── config/
│   ├── security/
│   ├── exception/
│   └── BlogApplication.java
├── src/main/resources/
│   ├── application.yaml
│   └── application-dev.yaml
├── docker-compose.yaml
└── pom.xml
```

**Step 3: Configure Database Connection**
```yaml
# application.yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/blog_db
    username: admin
    password: password
  jpa:
    hibernate:
      ddl-auto: validate
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect
```

**Step 4: Docker Compose Setup**
```yaml
# docker-compose.yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: blog_db
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
  
  redis:
    image: redis:7
    ports:
      - "6379:6379"
```

### 4.2 Frontend Setup

**Step 1: Create Next.js Project**
```bash
npx create-next-app@latest blog-frontend --typescript --tailwind
cd blog-frontend
```

**Step 2: Project Structure**
```
blog-frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (blog)/
│   │   ├── posts/
│   │   ├── post/[id]/
│   │   └── layout.tsx
│   ├── admin/
│   │   ├── dashboard/
│   │   └── posts/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Navigation.tsx
│   ├── PostCard.tsx
│   └── ...
├── lib/
│   ├── api.ts
│   ├── hooks.ts
│   └── utils.ts
├── types/
│   └── index.ts
└── package.json
```

**Step 3: Install Dependencies**
```bash
npm install axios react-query next-auth markdown-it remark next-mdx-remote zustand
npm install -D @types/node @types/react tailwindcss
```

---

## 5. Phase 2: Database Design (Week 1-2)

### 5.1 Entity Models

**User Entity**
```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    private String firstName;
    private String lastName;
    private String bio;
    
    @Enumerated(EnumType.STRING)
    private Role role; // ADMIN, USER
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

**Post Entity**
```java
@Entity
@Table(name = "posts")
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(unique = true, nullable = false)
    private String slug;
    
    @Column(columnDefinition = "TEXT")
    private String content;
    
    private String excerpt;
    
    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;
    
    @ManyToMany
    @JoinTable(
        name = "post_tags",
        joinColumns = @JoinColumn(name = "post_id"),
        inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();
    
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;
    
    private Boolean published = false;
    private Integer viewCount = 0;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

**Comment Entity**
```java
@Entity
@Table(name = "comments")
public class Comment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(columnDefinition = "TEXT")
    private String content;
    
    @ManyToOne
    @JoinColumn(name = "post_id")
    private Post post;
    
    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;
    
    private Boolean approved = false;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

**Category & Tag Entities**
```java
@Entity
@Table(name = "categories")
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String name;
    
    private String description;
    private String slug;
}

@Entity
@Table(name = "tags")
public class Tag {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String name;
    
    private String slug;
}
```

---

## 6. Phase 3: Backend Development (Week 2-4)

### 6.1 Security Configuration

**Step 1: Spring Security Config**
```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors()
            .and()
            .authorizeRequests()
                .antMatchers("/api/posts/**").permitAll()
                .antMatchers("/api/admin/**").hasRole("ADMIN")
                .antMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated()
            .and()
            .httpBasic();
        
        return http.build();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

**Step 2: JWT Configuration** (Optional but recommended)
```java
@Component
public class JwtTokenProvider {
    
    @Value("${jwt.secret}")
    private String jwtSecret;
    
    @Value("${jwt.expiration}")
    private int jwtExpirationMs;
    
    public String generateToken(String username) {
        return Jwts.builder()
            .setSubject(username)
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs))
            .signWith(SignatureAlgorithm.HS512, jwtSecret)
            .compact();
    }
}
```

### 6.2 Repository Layer

```java
@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    Optional<Post> findBySlug(String slug);
    List<Post> findByPublishedTrueOrderByCreatedAtDesc();
    List<Post> findByCategory(Category category);
    List<Post> findByTagsIn(Set<Tag> tags);
    Page<Post> findByPublishedTrue(Pageable pageable);
}

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByUsername(String username);
    boolean existsByEmail(String email);
}

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByPostId(Long postId);
}
```

### 6.3 Service Layer

```java
@Service
@Transactional
public class PostService {
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private TagRepository tagRepository;
    
    public PostDTO createPost(CreatePostRequest request) {
        Post post = new Post();
        post.setTitle(request.getTitle());
        post.setSlug(generateSlug(request.getTitle()));
        post.setContent(request.getContent());
        post.setExcerpt(request.getExcerpt());
        
        Post saved = postRepository.save(post);
        return mapToDTO(saved);
    }
    
    public PostDTO getPostBySlug(String slug) {
        Post post = postRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        post.setViewCount(post.getViewCount() + 1);
        postRepository.save(post);
        return mapToDTO(post);
    }
    
    public Page<PostDTO> getPublishedPosts(int page, int size) {
        return postRepository.findByPublishedTrue(
            PageRequest.of(page, size, Sort.Direction.DESC, "createdAt")
        ).map(this::mapToDTO);
    }
    
    public void deletePost(Long id) {
        Post post = postRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        postRepository.delete(post);
    }
    
    private String generateSlug(String title) {
        return title.toLowerCase()
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("^-+|-+$", "");
    }
    
    private PostDTO mapToDTO(Post post) {
        // Mapping logic
        return new PostDTO();
    }
}

@Service
@Transactional
public class CommentService {
    
    @Autowired
    private CommentRepository commentRepository;
    
    public CommentDTO addComment(Long postId, CreateCommentRequest request, String username) {
        User author = userRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        Post post = postRepository.findById(postId)
            .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        
        Comment comment = new Comment();
        comment.setContent(request.getContent());
        comment.setAuthor(author);
        comment.setPost(post);
        comment.setApproved(false);
        
        Comment saved = commentRepository.save(comment);
        return mapToDTO(saved);
    }
}
```

### 6.4 Controller Layer

```java
@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "http://localhost:3000")
public class PostController {
    
    @Autowired
    private PostService postService;
    
    @GetMapping
    public ResponseEntity<Page<PostDTO>> getAllPosts(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(postService.getPublishedPosts(page, size));
    }
    
    @GetMapping("/{slug}")
    public ResponseEntity<PostDTO> getPostBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(postService.getPostBySlug(slug));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PostDTO> createPost(@RequestBody CreatePostRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(postService.createPost(request));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deletePost(@PathVariable Long id) {
        postService.deletePost(id);
        return ResponseEntity.noContent().build();
    }
}

@RestController
@RequestMapping("/api/comments")
@CrossOrigin(origins = "http://localhost:3000")
public class CommentController {
    
    @Autowired
    private CommentService commentService;
    
    @PostMapping("/post/{postId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CommentDTO> addComment(
        @PathVariable Long postId,
        @RequestBody CreateCommentRequest request,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(commentService.addComment(postId, request, userDetails.getUsername()));
    }
    
    @GetMapping("/post/{postId}")
    public ResponseEntity<List<CommentDTO>> getPostComments(@PathVariable Long postId) {
        return ResponseEntity.ok(commentService.getPostComments(postId));
    }
}

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(authService.register(request));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
```

---

## 7. Phase 4: Frontend Development (Week 2-5)

### 7.1 API Client Setup

```typescript
// lib/api.ts
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const postAPI = {
    getAll: (page = 0, size = 10) =>
        apiClient.get('/posts', { params: { page, size } }),
    
    getBySlug: (slug: string) =>
        apiClient.get(`/posts/${slug}`),
    
    create: (data: any) =>
        apiClient.post('/posts', data),
    
    update: (id: number, data: any) =>
        apiClient.put(`/posts/${id}`, data),
    
    delete: (id: number) =>
        apiClient.delete(`/posts/${id}`),
};

export const commentAPI = {
    getPostComments: (postId: number) =>
        apiClient.get(`/comments/post/${postId}`),
    
    addComment: (postId: number, content: string) =>
        apiClient.post(`/comments/post/${postId}`, { content }),
};

export const authAPI = {
    register: (data: any) =>
        apiClient.post('/auth/register', data),
    
    login: (data: any) =>
        apiClient.post('/auth/login', data),
};
```

### 7.2 Types/Interfaces

```typescript
// types/index.ts
export interface Post {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    author: User;
    category: Category;
    tags: Tag[];
    viewCount: number;
    published: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface User {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    bio: string;
    role: 'ADMIN' | 'USER';
}

export interface Comment {
    id: number;
    content: string;
    author: User;
    postId: number;
    approved: boolean;
    createdAt: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
}

export interface Tag {
    id: number;
    name: string;
    slug: string;
}

export interface CreatePostRequest {
    title: string;
    content: string;
    excerpt: string;
    categoryId: number;
    tagIds: number[];
}
```

### 7.3 Hooks

```typescript
// lib/hooks.ts
import { useQuery, useMutation } from 'react-query';
import { postAPI, commentAPI } from './api';

export function usePosts(page = 0, size = 10) {
    return useQuery(['posts', page, size], () =>
        postAPI.getAll(page, size)
    );
}

export function usePost(slug: string) {
    return useQuery(['post', slug], () => postAPI.getBySlug(slug), {
        enabled: !!slug,
    });
}

export function useCreatePost() {
    return useMutation((data) => postAPI.create(data));
}

export function useDeletePost() {
    return useMutation((id: number) => postAPI.delete(id));
}

export function usePostComments(postId: number) {
    return useQuery(['comments', postId], () =>
        commentAPI.getPostComments(postId)
    );
}

export function useAddComment() {
    return useMutation(({ postId, content }: any) =>
        commentAPI.addComment(postId, content)
    );
}
```

### 7.4 Components

**Header Component**
```typescript
// components/Header.tsx
'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
    const router = useRouter();
    
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        router.push('/login');
    };
    
    return (
        <header className="bg-white shadow">
            <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-blue-600">
                    IT Blog
                </Link>
                <div className="flex gap-4">
                    <Link href="/posts">Posts</Link>
                    <Link href="/admin/dashboard">Admin</Link>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </nav>
        </header>
    );
}
```

**PostCard Component**
```typescript
// components/PostCard.tsx
import Link from 'next/link';
import { Post } from '@/types';

export default function PostCard({ post }: { post: Post }) {
    return (
        <article className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-2">
                <Link href={`/posts/${post.slug}`} className="text-blue-600 hover:underline">
                    {post.title}
                </Link>
            </h2>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{post.author.firstName} {post.author.lastName}</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="mt-4 flex gap-2">
                {post.tags.map(tag => (
                    <span key={tag.id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {tag.name}
                    </span>
                ))}
            </div>
        </article>
    );
}
```

### 7.5 Pages

**Home Page**
```typescript
// app/page.tsx
'use client';
import { usePosts } from '@/lib/hooks';
import PostCard from '@/components/PostCard';

export default function HomePage() {
    const { data, isLoading, error } = usePosts();
    
    if (isLoading) return <div className="text-center py-8">Loading...</div>;
    if (error) return <div className="text-red-600">Error loading posts</div>;
    
    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Welcome to IT Blog</h1>
            <div className="grid gap-6">
                {data?.data?.content?.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </main>
    );
}
```

**Post Detail Page**
```typescript
// app/(blog)/post/[slug]/page.tsx
'use client';
import { usePost, usePostComments } from '@/lib/hooks';
import CommentSection from '@/components/CommentSection';
import ReactMarkdown from 'react-markdown';

export default function PostPage({ params }: { params: { slug: string } }) {
    const { data: post, isLoading } = usePost(params.slug);
    const { data: comments } = usePostComments(post?.data?.id);
    
    if (isLoading) return <div>Loading...</div>;
    if (!post) return <div>Post not found</div>;
    
    const postData = post.data;
    
    return (
        <article className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">{postData.title}</h1>
            <div className="text-gray-600 mb-8">
                By {postData.author.firstName} on {new Date(postData.createdAt).toLocaleDateString()}
            </div>
            
            <div className="prose max-w-none mb-8">
                <ReactMarkdown>{postData.content}</ReactMarkdown>
            </div>
            
            <div className="border-t pt-8">
                <CommentSection postId={postData.id} comments={comments?.data} />
            </div>
        </article>
    );
}
```

**Admin Dashboard**
```typescript
// app/admin/dashboard/page.tsx
'use client';
import { usePosts, useCreatePost, useDeletePost } from '@/lib/hooks';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const router = useRouter();
    const { data: posts } = usePosts();
    const { mutate: deletePost } = useDeletePost();
    
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
            
            <button
                onClick={() => router.push('/admin/posts/new')}
                className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
            >
                New Post
            </button>
            
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2">Title</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {posts?.data?.content?.map(post => (
                        <tr key={post.id} className="border-t">
                            <td className="p-2">{post.title}</td>
                            <td className="p-2">{post.published ? 'Published' : 'Draft'}</td>
                            <td className="p-2">
                                <button
                                    onClick={() => deletePost(post.id)}
                                    className="text-red-600"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
```

---

## 8. Phase 5: Integration & Testing (Week 5-6)

### 8.1 Testing Backend

```java
// PostServiceTest.java
@SpringBootTest
class PostServiceTest {
    
    @MockBean
    private PostRepository postRepository;
    
    @Autowired
    private PostService postService;
    
    @Test
    void testCreatePost() {
        CreatePostRequest request = new CreatePostRequest();
        request.setTitle("Test Post");
        request.setContent("Test content");
        
        Post mockPost = new Post();
        when(postRepository.save(any())).thenReturn(mockPost);
        
        PostDTO result = postService.createPost(request);
        
        verify(postRepository).save(any());
        assertNotNull(result);
    }
}
```

### 8.2 Testing Frontend

```typescript
// __tests__/PostCard.test.tsx
import { render, screen } from '@testing-library/react';
import PostCard from '@/components/PostCard';

describe('PostCard', () => {
    it('renders post title', () => {
        const post = {
            id: 1,
            title: 'Test Post',
            slug: 'test-post',
            content: 'content',
            // ... other fields
        };
        
        render(<PostCard post={post} />);
        expect(screen.getByText('Test Post')).toBeInTheDocument();
    });
});
```

---

## 9. Phase 6: Deployment & DevOps (Week 6)

### 9.1 Docker Configuration

**Backend Dockerfile**
```dockerfile
FROM maven:3.8-openjdk-17 AS builder
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Frontend Dockerfile**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

### 9.2 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-java@v2
        with:
          java-version: '17'
      - run: mvn clean test
      - run: mvn clean package
      # Deploy to server

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test
      # Deploy to Vercel
```

---

## 10. Phase 7: SEO & Performance Optimization (Week 6-7)

### 10.1 SEO Implementation

```typescript
// app/(blog)/post/[slug]/layout.tsx
import { usePost } from '@/lib/hooks';
import type { Metadata } from 'next';

export async function generateMetadata({ params }): Promise<Metadata> {
    const post = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${params.slug}`);
    const data = await post.json();
    
    return {
        title: data.title,
        description: data.excerpt,
        openGraph: {
            title: data.title,
            description: data.excerpt,
            type: 'article',
        },
    };
}
```

### 10.2 Performance Optimization

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Redis caching on backend
- Database query optimization with indexes
- CDN for static assets

---

## 11. Development Timeline Summary

| Phase | Duration | Tasks |
|-------|----------|-------|
| 1 | Week 1 | Project setup, Docker, database |
| 2 | Week 1-2 | Database design & entities |
| 3 | Week 2-4 | Backend development (API endpoints) |
| 4 | Week 2-5 | Frontend development (Pages & components) |
| 5 | Week 5-6 | Integration testing |
| 6 | Week 6 | Docker, CI/CD, deployment |
| 7 | Week 6-7 | SEO, performance optimization |

**Total: 7 weeks from start to production-ready**

---

## 12. Additional Considerations

### Environment Variables

**Backend (.env)**
```
DATABASE_URL=jdbc:postgresql://localhost:5432/blog_db
DATABASE_USER=admin
DATABASE_PASSWORD=password
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXTAUTH_SECRET=your-secret-here
```

### API Documentation
Use Swagger UI for API documentation:
```
http://localhost:8080/swagger-ui.html
```

### Backup & Security
- Regular database backups
- SSL/TLS encryption
- Rate limiting
- CORS configuration
- Input validation and sanitization

### Monitoring
- Application logging with SLF4J
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Uptime monitoring

### Future Enhancements
- Email notifications
- Advanced search with Elasticsearch
- Analytics dashboard
- Social media integration
- Scheduled post publishing
- Draft auto-saving

---

## Quick Start Command Reference

```bash
# Backend
cd blog-backend
docker-compose up -d
mvn spring-boot:run

# Frontend
cd blog-frontend
npm run dev

# Access
Frontend: http://localhost:3000
Backend: http://localhost:8080
API Docs: http://localhost:8080/swagger-ui.html
```

---

This plan provides a complete roadmap for building a professional, scalable IT blog application. Each phase builds on the previous one, allowing for iterative development and testing.
