'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';

export default function Header() {
  const router = useRouter();
  const { user, clearAuth, isAdmin } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    router.push('/login');
  };

  return (
    <header className="glass-effect border-b border-dark-700/50 sticky top-0 z-50 backdrop-blur-xl shadow-dark-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold gradient-text hover:scale-105 transition-transform">
            ⚡ IT Blog
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/posts"
              className="text-gray-300 hover:text-primary-400 transition-all duration-200 font-medium relative group"
            >
              <span>Posts</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300"></span>
            </Link>

            {user ? (
              <>
                {isAdmin() && (
                  <Link
                    href="/admin/dashboard"
                    className="text-gray-300 hover:text-accent-400 transition-all duration-200 font-medium relative group"
                  >
                    <span>Admin</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-accent group-hover:w-full transition-all duration-300"></span>
                  </Link>
                )}
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-dark-700">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold shadow-glow-primary">
                      {(user.firstName || user.username).charAt(0).toUpperCase()}
                    </div>
                    <span className="text-gray-300 font-medium">
                      {user.firstName || user.username}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn btn-secondary"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-3">
                <Link href="/login" className="btn btn-secondary">
                  Login
                </Link>
                <Link href="/register" className="btn btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
