import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <article className="card hover:shadow-dark-xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all duration-300 group animate-fade-in">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-xl"></div>

      <h2 className="text-2xl font-bold mb-3">
        <Link
          href={`/posts/${post.slug}`}
          className="text-gray-100 hover:text-transparent bg-clip-text hover:bg-gradient-to-r hover:from-primary-400 hover:to-accent-400 transition-all duration-200"
        >
          {post.title}
        </Link>
      </h2>

      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
        <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold">
          {post.author.firstName?.charAt(0) || post.author.username.charAt(0)}
        </div>
        <span className="text-gray-300 font-medium">
          {post.author.firstName} {post.author.lastName}
        </span>
        <span>•</span>
        <time dateTime={post.createdAt} className="hover:text-primary-400 transition-colors">
          {formatDate(post.createdAt)}
        </time>
        <span>•</span>
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          {post.viewCount}
        </span>
      </div>

      <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>

      <div className="flex flex-wrap gap-2 items-center">
        {post.category && (
          <span className="inline-flex items-center gap-1 bg-gradient-primary px-3 py-1 rounded-full text-sm font-medium text-white shadow-glow-primary">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
            </svg>
            {post.category.name}
          </span>
        )}
        {post.tags && post.tags.length > 0 && post.tags.map((tag) => (
          <span
            key={tag.id}
            className="bg-dark-800 text-primary-400 border border-dark-700 px-3 py-1 rounded-lg text-sm font-medium hover:border-primary-500 hover:text-primary-300 transition-all duration-200 cursor-pointer"
          >
            #{tag.name}
          </span>
        ))}
      </div>
    </article>
  );
}
