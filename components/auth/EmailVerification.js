'use client';
import { useAuth } from '@/context/AuthContext';

export default function EmailVerification() {
    const { user } = useAuth();

    if (!user || user.emailVerified) return null;

    return (
        <div className="bg-yellow-100 p-4 rounded">
            <p className="text-yellow-800">
                Please verify your email address. Check your inbox for the verification link.
            </p>
        </div>
    );
}