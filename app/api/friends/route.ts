import { supabase } from "@/utils/supabase/admin";
import { NextRequest } from "next/server";

export async function POST(request: Request) {
    const { from, to } = await request.json();
    await supabase
        .from('friend')
        .insert({ from, to })
    await supabase
        .from('friend')
        .insert({ from: to, to: from })
    return Response.json(null);
}

export async function DELETE(request: NextRequest) {
    const { from, to } = Object.fromEntries(request.nextUrl.searchParams.entries());
    const data = await supabase
        .from('friend')
        .delete()
        .or(`and(from.eq.${from},to.eq.${to}),and(from.eq.${to},to.eq.${from})`)
    return Response.json(null);
}