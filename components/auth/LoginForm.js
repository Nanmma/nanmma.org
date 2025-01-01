'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getAuthError } from '@/utils/errorHandler';


export default function LoginForm({ onClose, switchView }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const { login, resetPassword, googleSignIn } = useAuth();

    const validateForm = () => {
        if (!email) {
            setError('Email is required');
            return false;
        }
        if (!password && !isForgotPassword) {
            setError('Password is required');
            return false;
        }
        if (!email.includes('@')) {
            setError('Invalid email format');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) return;

        setLoading(true);
        try {
            if (isForgotPassword) {
                await resetPassword(email);
            } else {
                await login(email, password);
                onClose();
            }
        } catch (error) {
            setError(getAuthError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-primary">
                    {isForgotPassword ? 'Reset Password' : 'Welcome Back'}
                </h2>
                <p className="text-gray-500 mt-2">
                    {isForgotPassword ? 'Enter your email to reset password' : 'Login to your account'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                    />
                </div>

                {!isForgotPassword && (
                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>
                )}

                {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-white p-3 rounded-lg hover:bg-[#243B62] transition-colors disabled:opacity-50"
                >
                    {loading ? 'Loading...' : isForgotPassword ? 'Send Reset Link' : 'Login'}
                </button>

                {!isForgotPassword && (
                    <button
                        type="button"
                        onClick={() => googleSignIn().then(onClose)}
                        className="w-full bg-white border border-gray-300 text-gray-700 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Continue with Google
                    </button>
                )}

                <div className="text-center space-y-2">
                    <button
                        type="button"
                        onClick={() => setIsForgotPassword(!isForgotPassword)}
                        className="text-primary hover:underline"
                    >
                        {isForgotPassword ? 'Back to Login' : 'Forgot Password?'}
                    </button>

                    {!isForgotPassword && (
                        <p>
                            Don't have an account?{' '}
                            <button
                                type="button"
                                onClick={switchView}
                                className="text-primary hover:underline"
                            >
                                Register
                            </button>
                        </p>
                    )}
                </div>
            </form>
        </div>
    );
}