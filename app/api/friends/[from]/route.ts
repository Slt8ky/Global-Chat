import { supabase } from "@/utils/supabase/admin";

export async function GET(request: Request, { params }: { params: Promise<{ from: string }> }) {
    const { from } = await params;
    const { data } = await supabase
        .from('friend')
        .select('*, from:users!friend_from_fkey(*), to:users!friend_to_fkey(*)')
        .eq('from', from)
    return Response.json(data)
}