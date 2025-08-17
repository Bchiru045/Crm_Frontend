import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Lock, Loader2, Eye, EyeOff } from 'lucide-react';
import Lottie from 'lottie-react';
import loginAnimation from '@/assets/animations/login-animation.json';



const loginUrl=import.meta.env.VITE_BASE_URL;
export default function Login() {
    const [loading, setLoading] = useState(false);
    const [credentials, setCredentials] = useState({ userId: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`${loginUrl}/api/v1/auth/admin/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: credentials.userId, password: credentials.password })
            });
            const data = await response.json();
            setLoading(false);
            
            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.data));
                navigate('/dashboard');
            } else {
                alert(data.message || 'Login failed');
            }
        } catch (err) {
            setLoading(false);
            alert('Network error',err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-blue-100 to-green-100 p-0 md:p-8">
            <Card className="flex flex-col md:flex-row w-full max-w-4xl shadow-2xl rounded-3xl overflow-hidden bg-white/90 h-[500px]">
                {/* Animation Side */}
                <motion.div
                    className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 p-8 h-full"
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="w-full max-w-lg max-h-lg">
                        <Lottie animationData={loginAnimation} loop={true} style={{ width: '100%', height: '400px' }} />
                    </div>
                </motion.div>
                {/* Login Form Side */}
                <motion.div
                    className="flex-1 flex items-center justify-center p-8 h-full"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <CardContent className="w-full max-w-sm">
                        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-700">Admin Login</h2>
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="userId">User ID</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400" size={20} />
                                    <Input
                                        id="userId"
                                        type="text"
                                        placeholder="Enter your user ID"
                                        className="pl-10 bg-blue-50 border-blue-200 focus:border-blue-400 focus:ring-blue-200"
                                        value={credentials.userId}
                                        onChange={(e) => setCredentials({ ...credentials, userId: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400" size={20} />
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        className="pl-10 pr-10 bg-pink-50 border-pink-200 focus:border-pink-400 focus:ring-pink-200"
                                        value={credentials.password}
                                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-500 focus:outline-none"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 hover:from-blue-500 hover:to-pink-500 text-white py-2 rounded-xl shadow-lg transition-all duration-200"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="flex items-center justify-center">
                                        <Loader2 className="animate-spin mr-2" size={18} />
                                        Logging in...
                                    </div>
                                ) : (
                                    'Login'
                                )}
                            </Button>
                            <Button
                                type="button"
                                className="w-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 hover:from-green-500 hover:to-red-500 text-white py-2 rounded-xl shadow-lg transition-all duration-200 mt-4"
                                onClick={() => navigate('/staff-login')}
                            >
                                Staff Login
                            </Button>
                        </form>
                    </CardContent>
                </motion.div>
            </Card>
        </div>
    );
}