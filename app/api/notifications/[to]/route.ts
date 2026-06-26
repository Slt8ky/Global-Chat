import { supabase } from "@/utils/supabase/admin";

export async function GET(request: Request, { params }: { params: Promise<{ to: string }> }) {
    const { to } = await params;
    const { data } = await supabase
        .from('notification')
        .select('*, from:users!notification_from_fkey(*), to:users!notification_to_fkey(*)')
        .eq('to', to)
    return Response.json(data)
}