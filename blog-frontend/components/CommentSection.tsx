'use client';

import { useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { usePostComments, useAddComment } from '@/lib/hooks';
import { Comment } from '@/types';

interface CommentSectionProps {
  postId: number;
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const { user } = useAuthStore();
  const { data: comments, isLoading } = usePostComments(postId);
  const addCommentMutation = useAddComment();
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      await addCommentMutation.mutateAsync({ postId, content });
      setContent('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-gray-400 py-4">
        <div className="animate-spin h-5 w-5 border-2 border-primary-500 border-t-transparent rounded-full"></div>
        Loading comments...
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <h3 className="text-3xl font-bold gradient-text">
          Comments
        </h3>
        <span className="bg-dark-800 text-primary-400 px-3 py-1 rounded-full text-sm font-medium border border-dark-700">
          {comments?.length || 0}
        </span>
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-8 animate-fade-in">
          <div className="card">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your thoughts..."
              className="input min-h-[120px] resize-y"
              required
            />
            <button
              type="submit"
              disabled={addCommentMutation.isPending}
              className="btn btn-primary mt-3"
            >
              {addCommentMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Posting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Post Comment
                </span>
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="card bg-dark-850 border-primary-500/20 mb-8">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <p className="text-gray-300">
              Please <span className="text-primary-400 font-semibold">log in</span> to leave a comment.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {comments?.map((comment: Comment) => (
          <div key={comment.id} className="card animate-fade-in hover:border-dark-600">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-glow-primary">
                  {comment.author.username.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-gray-100">{comment.author.username}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <time className="text-sm text-gray-400">
                    {formatDate(comment.createdAt)}
                  </time>
                </div>
                <p className="text-gray-300 leading-relaxed break-words">{comment.content}</p>
              </div>
            </div>
          </div>
        ))}

        {comments?.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-gray-400 text-lg">
              No comments yet. Be the first to share your thoughts!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
