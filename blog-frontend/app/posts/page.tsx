'use client';

import { useState } from 'react';
import { usePosts, useSearchPosts } from '@/lib/hooks';
import Header from '@/components/Header';
import PostCard from '@/components/PostCard';
import Loader from '@/components/Loader';
import { Post } from '@/types';

export default function PostsPage() {
  const [page, setPage] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: allPosts, isLoading: isLoadingAll } = usePosts(page, 10);
  const { data: searchResults, isLoading: isLoadingSearch } = useSearchPosts(
    searchQuery,
    page,
    10
  );

  const data = searchQuery ? searchResults : allPosts;
  const isLoading = searchQuery ? isLoadingSearch : isLoadingAll;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchKeyword);
    setPage(0);
  };

  const clearSearch = () => {
    setSearchKeyword('');
    setSearchQuery('');
    setPage(0);
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">All Posts</h1>

          {/* Search */}
          <form onSubmit={handleSearch} className="mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Search posts..."
                className="input flex-1"
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="btn btn-secondary"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          {searchQuery && (
            <p className="text-gray-600 mb-4">
              Search results for: <strong>{searchQuery}</strong>
            </p>
          )}

          {isLoading && <Loader />}

          {data && (
            <>
              <div className="space-y-6 mb-8">
                {data.content.map((post: Post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              {data.content.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    {searchQuery
                      ? 'No posts found matching your search.'
                      : 'No posts available yet.'}
                  </p>
                </div>
              )}

              {data.totalPages > 1 && (
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={data.first}
                    className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="flex items-center px-4 text-gray-700">
                    Page {page + 1} of {data.totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    disabled={data.last}
                    className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
