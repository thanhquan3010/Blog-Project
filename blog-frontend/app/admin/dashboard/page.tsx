'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePosts, useDeletePost } from '@/lib/hooks';
import { useAuthStore } from '@/lib/store';
import Header from '@/components/Header';
import Loader from '@/components/Loader';
import { Post } from '@/types';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAdmin } = useAuthStore();
  const { data, isLoading } = usePosts(0, 20);
  const deletePostMutation = useDeletePost();

  useEffect(() => {
    if (!user || !isAdmin()) {
      router.push('/login');
    }
  }, [user, isAdmin, router]);

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePostMutation.mutateAsync(id);
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  if (!user || !isAdmin()) {
    return null;
  }

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <Link href="/admin/posts/new" className="btn btn-primary">
              New Post
            </Link>
          </div>

          {isLoading && <Loader />}

          {data && (
            <div className="card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left p-4 font-semibold">Title</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                    <th className="text-left p-4 font-semibold">Views</th>
                    <th className="text-left p-4 font-semibold">Date</th>
                    <th className="text-right p-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.content.map((post: Post) => (
                    <tr key={post.id} className="border-b border-gray-100">
                      <td className="p-4">
                        <Link
                          href={`/posts/${post.slug}`}
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          {post.title}
                        </Link>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded text-sm ${
                            post.published
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600">{post.viewCount}</td>
                      <td className="p-4 text-gray-600">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/posts/${post.id}/edit`}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(post.id)}
                            disabled={deletePostMutation.isPending}
                            className="text-red-600 hover:text-red-700 font-medium disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {data.content.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No posts yet. Create your first post!
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
