'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useRegister } from '@/lib/hooks';
import { useAuthStore } from '@/lib/store';
import Header from '@/components/Header';

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const registerMutation = useRegister();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear field error when user types
    if (fieldErrors[e.target.name]) {
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[e.target.name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});

    try {
      const response = await registerMutation.mutateAsync(formData);
      setAuth(response.data.user, response.data.token);
      router.push('/');
    } catch (err: any) {
      console.log('Full error:', err);
      console.log('Error response:', err.response);
      console.log('Error data:', err.response?.data);
      console.log('Error message:', err.response?.data?.message);

      // Check if it's a validation error (field-specific errors)
      // Validation errors return a flat object like: { username: "error", email: "error" }
      // Business errors return: { timestamp, status, error, message, path }
      if (err.response?.data && typeof err.response.data === 'object') {
        // If has 'message' field, it's a business logic error (ErrorResponse)
        if (err.response.data.message) {
          setError(err.response.data.message);
        }
        // If has 'timestamp' or 'status', it's an ErrorResponse structure
        else if (err.response.data.timestamp || err.response.data.status) {
          setError('Registration failed. Please check your input.');
        }
        // Otherwise, it's validation errors (field-level)
        else {
          setFieldErrors(err.response.data);
        }
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="card">
            <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>

            {error && (
              <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                  Username *
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`input ${fieldErrors.username ? 'border-red-500' : ''}`}
                  required
                />
                {fieldErrors.username && (
                  <p className="text-red-600 text-sm mt-1">{fieldErrors.username}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input ${fieldErrors.email ? 'border-red-500' : ''}`}
                  required
                />
                {fieldErrors.email && (
                  <p className="text-red-600 text-sm mt-1">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input ${fieldErrors.password ? 'border-red-500' : ''}`}
                  minLength={6}
                  required
                />
                {fieldErrors.password && (
                  <p className="text-red-600 text-sm mt-1">{fieldErrors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="input"
                />
              </div>

              <button
                type="submit"
                disabled={registerMutation.isPending}
                className="btn btn-primary w-full"
              >
                {registerMutation.isPending ? 'Registering...' : 'Register'}
              </button>
            </form>

            <p className="mt-6 text-center text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
