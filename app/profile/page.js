// app/profile/page.js
import ProtectedRoute from '@/components/ProtectedRoute';

export default function Profile() {
    return (
        <ProtectedRoute>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold mb-4">Profile</h1>
            </div>
        </ProtectedRoute>
    );
}