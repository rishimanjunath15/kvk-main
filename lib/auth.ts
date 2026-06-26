<<<<<<< HEAD
import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import axios from 'axios';
import nodemailer from 'nodemailer';

const DASHBOARD_API_URL = process.env.NEXT_PUBLIC_API_URL || '';

const api = axios.create({
    timeout: 5000,
    headers: { 'Content-Type': 'application/json' },
    baseURL: DASHBOARD_API_URL
});

async function sendNewUserEmail(user: { name?: string | null; email?: string | null; image?: string | null }) {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_EMAIL,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        await transporter.sendMail({
            from: `"KVK Registration" <${process.env.GMAIL_EMAIL}>`,
            to: 'rishimanjunath15@gmail.com',
            subject: `New User Registered - ${user.name || user.email}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
                    <div style="background: linear-gradient(135deg, #ea580c, #c2410c); padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 24px;">New User Registration</h1>
                    </div>
                    <div style="padding: 24px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151; width: 120px;">Name</td>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${user.name || 'N/A'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Email</td>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${user.email || 'N/A'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Registered</td>
                                <td style="padding: 12px 8px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">${new Date().toLocaleString()}</td>
                            </tr>
                        </table>
                    </div>
                    <div style="background: #f9fafb; padding: 16px; border-radius: 0 0 8px 8px; text-align: center; font-size: 12px; color: #9ca3af;">
                        This notification was sent from the KVK website.
                    </div>
                </div>
            `,
        });
    } catch (error) {
        console.error('Error sending registration email:', error);
    }
}

=======
import { NextAuthOptions, Session, User } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { randomBytes } from 'crypto';
import axios from 'axios';

// Validate API URL
const DASHBOARD_API_URL = process.env.NEXT_PUBLIC_API_URL;
if (!DASHBOARD_API_URL) {
    throw new Error('DASHBOARD_API_URL environment variable is not set');
}

// Create axios instance with default config
const api = axios.create({
    timeout: 5000, // Reduced timeout to 5 seconds
    headers: {
        'Content-Type': 'application/json',
    },
    baseURL: DASHBOARD_API_URL
});

// Extend the Session and User types
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
            name?: string | null;
            email?: string | null;
            image?: string | null;
            role?: string | null;
        };
    }
    interface User {
        id: string;
        name?: string | null;
        email?: string | null;
        image?: string | null;
        role?: string | null;
    }
}

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code"
                }
            }
        }),
    ],
    pages: {
        signIn: '/auth',
        error: '/auth',
    },
    session: {
        strategy: 'jwt',
<<<<<<< HEAD
        maxAge: 30 * 24 * 60 * 60,
=======
        maxAge: 30 * 24 * 60 * 60, // 30 days
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
    },
    callbacks: {
        async signIn({ user, account }) {
            if (!user.email) return false;

            if (account?.provider === 'google') {
<<<<<<< HEAD
                if (DASHBOARD_API_URL) {
                    try {
                        const response = await api.get('/api/users', {
                            params: { email: user.email },
                            timeout: 3000
                        });
                        return true;
                    } catch (error: any) {
                        const isNotFound = error.response?.status === 404;
                        const isUnreachable = !error.response;

                        if (isNotFound) {
                            await sendNewUserEmail(user);
                            try {
                                await api.post('/api/users', {
                                    email: user.email,
                                    name: user.name,
                                    image: user.image,
                                    password: Math.random().toString(36).slice(2),
                                    role: 'MODERATOR'
                                }, { timeout: 3000 });
                            } catch (createError) {
                                console.error('Error creating user:', createError);
                            }
                        } else if (isUnreachable) {
                            await sendNewUserEmail(user);
                        } else {
                            console.error('Error during sign in:', error);
                        }
                    }
=======
                try {
                    // First try to get the user
                    const response = await api.get('/api/users', {
                        params: { email: user.email },
                        timeout: 3000 // 3 second timeout for this specific request
                    });
                    return true;
                } catch (error: any) {
                    // If user doesn't exist (404), create them
                    if (error.response?.status === 404) {
                        try {
                            const randomPassword = randomBytes(32).toString('hex');
                            await api.post('/api/users', {
                                email: user.email,
                                name: user.name,
                                image: user.image,
                                password: randomPassword,
                                role: 'MODERATOR'
                            }, {
                                timeout: 3000 // 3 second timeout for this specific request
                            });
                            return true;
                        } catch (createError) {
                            console.error('Error creating user:', createError);
                            return false;
                        }
                    }
                    // For other errors, log them but allow sign in
                    console.error('Error during sign in:', error);
                    return true; // Changed to true to allow sign in even if API fails
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
                }
            }
            return true;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.sub ?? '';
                session.user.role = token.role as string;
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.sub = user.id;
                token.role = user.role;
            }
            return token;
        },
    },
    debug: process.env.NODE_ENV === 'development',
};