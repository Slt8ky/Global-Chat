import { supabase } from '@/utils/supabase/admin';
import { NextRequest } from 'next/server'

export async function POST(request: Request) {
    const { from, to, content } = await request.json();
    const { data } = await supabase
        .from('message')
        .insert([{ from, to, content }])
        .select('*, from:users!message_from_fkey(*), to:users!message_to_fkey(*)')
    return Response.json(data);
}

export async function GET(request: NextRequest) {
    const url = request.nextUrl;
    const { from, to } = Object.fromEntries(url.searchParams.entries());
    const { data } = await supabase
        .from('message')
        .select('*, from:users!message_from_fkey(*), to:users!message_to_fkey(*)')
        .or(`and(from.eq.${from},to.eq.${to}),and(from.eq.${to},to.eq.${from})`)
    return Response.json(data);
}