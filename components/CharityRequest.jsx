import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Phone, Mail, HelpCircle } from 'lucide-react';

const CharityRequestForm = () => {
    const [files, setFiles] = useState([]);

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-primary to-primary/80 px-6 py-8 sm:py-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold">Request Assistance</h2>
                        <p className="text-white/90">We're here to help during difficult times. Fill out the form below and we'll get back to you within 24-48 hours.</p>
                    </motion.div>
                </div>

                {/* Form Section */}
                <form className="p-6 sm:p-8 space-y-6">
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                placeholder="Enter your full name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    {/* Contact and Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                placeholder="Enter your phone number"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                placeholder="City, State"
                            />
                        </div>
                    </div>

                    {/* Assistance Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Type of Assistance Needed</label>
                        <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                            <option value="">Select type of assistance</option>
                            <option value="medical">Medical Expenses</option>
                            <option value="education">Education Support</option>
                            <option value="housing">Housing/Shelter</option>
                            <option value="food">Food Assistance</option>
                            <option value="debt">Debt Relief</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Request Details */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Request Details</label>
                        <textarea
                            rows="4"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            placeholder="Please describe your situation and how we can help..."
                        ></textarea>
                    </div>

                    {/* Amount */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amount Needed (USD)</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            placeholder="Enter amount needed"
                        />
                    </div>

                    {/* Document Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Supporting Documents</label>
                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <input
                                type="file"
                                multiple
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <Upload className="mx-auto h-8 w-8 text-gray-400" />
                            <p className="mt-2 text-sm text-gray-600">Upload any supporting documents</p>
                            <p className="text-xs text-gray-500 mt-1">(Medical bills, quotations, or other relevant documents)</p>
                        </div>
                        {files.length > 0 && (
                            <div className="mt-2 text-sm text-gray-600">
                                {files.length} file(s) selected
                            </div>
                        )}
                    </div>

                    {/* Help Text */}
                    <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-700">
                        <div className="flex items-start">
                            <HelpCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                            <p>Your request will be reviewed by our team. All information provided will be kept confidential.</p>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="border-t border-gray-200 pt-6 text-sm text-gray-600">
                        <p className="mb-2">For urgent requests, you can also reach us at:</p>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center">
                                <Phone className="h-4 w-4 mr-2" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="h-4 w-4 mr-2" />
                                <span>support@example.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full bg-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:bg-primary/90 transition-colors"
                    >
                        Submit Request
                    </motion.button>
                </form>
            </div>
        </div>
    );
};

export default CharityRequestForm;