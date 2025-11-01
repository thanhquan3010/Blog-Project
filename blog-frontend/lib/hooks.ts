import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postAPI, commentAPI, authAPI } from './api';
import { CreatePostRequest, UpdatePostRequest, LoginRequest, RegisterRequest } from '@/types';

// Post hooks
export function usePosts(page = 0, size = 10) {
  return useQuery({
    queryKey: ['posts', page, size],
    queryFn: async () => {
      const response = await postAPI.getAll(page, size);
      return response.data;
    },
  });
}

export function usePost(slug: string) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: async () => {
      const response = await postAPI.getBySlug(slug);
      return response.data;
    },
    enabled: !!slug,
  });
}

export function useSearchPosts(keyword: string, page = 0, size = 10) {
  return useQuery({
    queryKey: ['posts', 'search', keyword, page, size],
    queryFn: async () => {
      const response = await postAPI.search(keyword, page, size);
      return response.data;
    },
    enabled: !!keyword,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePostRequest) => postAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdatePostRequest }) =>
      postAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post'] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => postAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

// Comment hooks
export function usePostComments(postId: number) {
  return useQuery({
    queryKey: ['comments', postId],
    queryFn: async () => {
      const response = await commentAPI.getPostComments(postId);
      return response.data;
    },
    enabled: !!postId,
  });
}

export function useAddComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, content }: { postId: number; content: string }) =>
      commentAPI.addComment(postId, content),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['comments', variables.postId] });
    },
  });
}

export function useApproveComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId: number) => commentAPI.approveComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId: number) => commentAPI.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });
}

// Auth hooks
export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterRequest) => authAPI.register(data),
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginRequest) => authAPI.login(data),
  });
}
