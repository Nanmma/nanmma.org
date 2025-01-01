'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

export default function AuthModal({ isOpen, onClose, defaultView = 'login' }) {
    const [view, setView] = useState(defaultView);

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center">
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

                <AnimatePresence mode="wait">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={modalVariants}
                        className="relative bg-white p-8 rounded-lg shadow-xl w-full max-w-md mx-4"
                    >
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                        >
                            &times;
                        </button>

                        {view === 'login' ? (
                            <LoginForm
                                onClose={onClose}
                                switchView={() => setView('register')}
                            />
                        ) : (
                            <RegisterForm
                                onClose={onClose}
                                switchView={() => setView('login')}
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
