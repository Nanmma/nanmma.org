'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '@/config/firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    sendEmailVerification,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';
import { toast } from 'react-hot-toast';
import { getAuthError } from '@/utils/errorHandler';
import { useRouter } from 'next/navigation';
const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();
    const router = useRouter(); // Add this


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email, password) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            toast.success('Logged in successfully!');
            await router.push('/'); // Add await here
            return result;
        } catch (error) {
            toast.error(getAuthError(error));
            throw error;
        }
    };

    const signup = async (email, password) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            await sendEmailVerification(result.user);
            toast.success('Registration successful! Please verify your email.');
            return result;
        } catch (error) {
            toast.error(getAuthError(error));
            throw error;
        }
    };

    const resetPassword = async (email) => {
        try {
            await sendPasswordResetEmail(auth, email);
            toast.success('Password reset email sent!');
        } catch (error) {
            toast.error(getAuthError(error));
            throw error;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            toast.success('Logged out successfully!');
        } catch (error) {
            toast.error(error.message);
            throw error;
        }
    };

    const googleSignIn = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            toast.success('Logged in with Google!');
            return result;
        } catch (error) {
            toast.error(error.message);
            throw error;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                signup,
                login,
                logout,
                resetPassword,
                googleSignIn,
                loading
            }}
        >
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);