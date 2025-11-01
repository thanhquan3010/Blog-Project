'use client';

import { usePost } from '@/lib/hooks';
import Header from '@/components/Header';
import CommentSection from '@/components/CommentSection';
import Loader from '@/components/Loader';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export default function PostPage({ params }: PostPageProps) {
  const { data: post, isLoading, error } = usePost(params.slug);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <article className="max-w-4xl mx-auto">
          {isLoading && <Loader />}

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-md">
              Error loading post. Please try again later.
            </div>
          )}

          {post && (
            <>
              <header className="mb-8">
                <h1 className="text-5xl font-bold mb-4 text-gray-900">
                  {post.title}
                </h1>

                <div className="flex items-center gap-3 text-gray-600 mb-4">
                  <span className="font-medium">
                    By {post.author.firstName} {post.author.lastName}
                  </span>
                  <span>•</span>
                  <time dateTime={post.createdAt}>
                    {formatDate(post.createdAt)}
                  </time>
                  <span>•</span>
                  <span>{post.viewCount} views</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {post.category && (
                    <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category.name}
                    </span>
                  )}
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </header>

              <div className="prose prose-lg max-w-none mb-12">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {post.content}
                </ReactMarkdown>
              </div>

              <div className="border-t pt-8">
                <CommentSection postId={post.id} />
              </div>
            </>
          )}
        </article>
      </main>
    </>
  );
}
