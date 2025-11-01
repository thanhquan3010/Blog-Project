'use client';

import { useState } from 'react';
import { usePosts } from '@/lib/hooks';
import Header from '@/components/Header';
import PostCard from '@/components/PostCard';
import Loader from '@/components/Loader';
import { Post } from '@/types';

export default function HomePage() {
  const [page, setPage] = useState(0);
  const { data, isLoading, error } = usePosts(page, 10);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16 animate-fade-in">
              <h1 className="text-6xl font-bold mb-6 gradient-text">
                Welcome to IT Blog
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Explore the latest articles on <span className="text-primary-400 font-semibold">software development</span>,
                <span className="text-accent-400 font-semibold"> technology trends</span>, and IT best practices.
              </p>
              <div className="flex gap-4 justify-center">
                <a href="#posts" className="btn btn-primary">
                  Explore Posts
                </a>
                <a href="/posts" className="btn btn-secondary">
                  View All
                </a>
              </div>
            </div>

            {/* Posts Section */}
            <div id="posts" className="scroll-mt-20">
              {isLoading && <Loader />}

              {error && (
                <div className="card bg-red-900/20 border-red-500/30 text-red-300">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Error loading posts. Please try again later.
                  </div>
                </div>
              )}

              {data && (
                <>
                  <div className="space-y-6 mb-8">
                    {data.content.map((post: Post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>

                  {data.content.length === 0 && (
                    <div className="text-center py-20">
                      <svg className="w-24 h-24 text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <p className="text-gray-400 text-xl mb-4">
                        No posts available yet. Check back soon!
                      </p>
                      <p className="text-gray-500">
                        Be the first to share your knowledge with the community.
                      </p>
                    </div>
                  )}

                  {data.totalPages > 1 && (
                    <div className="flex justify-center items-center gap-3 mt-12">
                      <button
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        disabled={data.first}
                        className="btn btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                      </button>
                      <span className="flex items-center px-6 py-2 bg-dark-800 rounded-lg border border-dark-700 text-gray-300 font-medium">
                        <span className="text-primary-400">{page + 1}</span>
                        <span className="mx-2">/</span>
                        <span>{data.totalPages}</span>
                      </span>
                      <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={data.last}
                        className="btn btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        Next
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
