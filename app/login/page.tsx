'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/utils/supabase/client';

export default function Page() {
    const handleLogin = async () => {
        await createClient().auth.signInWithOAuth({
            provider: 'google',
            options: {
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
                redirectTo: `${window.location.origin}/api/auth/callback`
            }
        })
    }

    return (
        <div className="w-full h-dvh flex justify-center items-center">
            <Card className='w-full max-w-sm'>
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>Enter your email below to login to your account</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant='default' className='w-full' onClick={handleLogin}>
                        Continue with Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}