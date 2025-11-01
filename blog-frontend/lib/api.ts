import axios from 'axios';
import { CreatePostRequest, UpdatePostRequest, LoginRequest, RegisterRequest } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const postAPI = {
  getAll: (page = 0, size = 10) =>
    apiClient.get('/posts', { params: { page, size } }),

  getBySlug: (slug: string) =>
    apiClient.get(`/posts/${slug}`),

  search: (keyword: string, page = 0, size = 10) =>
    apiClient.get('/posts/search', { params: { keyword, page, size } }),

  create: (data: CreatePostRequest) =>
    apiClient.post('/posts', data),

  update: (id: number, data: UpdatePostRequest) =>
    apiClient.put(`/posts/${id}`, data),

  delete: (id: number) =>
    apiClient.delete(`/posts/${id}`),
};

export const commentAPI = {
  getPostComments: (postId: number) =>
    apiClient.get(`/comments/post/${postId}`),

  getAllPostComments: (postId: number) =>
    apiClient.get(`/comments/post/${postId}/all`),

  addComment: (postId: number, content: string) =>
    apiClient.post(`/comments/post/${postId}`, { content }),

  approveComment: (commentId: number) =>
    apiClient.patch(`/comments/${commentId}/approve`),

  deleteComment: (commentId: number) =>
    apiClient.delete(`/comments/${commentId}`),
};

export const authAPI = {
  register: (data: RegisterRequest) =>
    apiClient.post('/auth/register', data),

  login: (data: LoginRequest) =>
    apiClient.post('/auth/login', data),
};

export default apiClient;
