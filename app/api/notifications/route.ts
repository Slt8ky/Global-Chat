import { supabase } from "@/utils/supabase/admin";
import { NextRequest } from "next/server";

export async function POST(request: Request) {
    const { from, email } = await request.json();
    const { data: { users } } = await supabase.auth.admin.listUsers();
    const target = users.find(user => user.user_metadata.email === email)
    if (!target) return Response.json({ message: `${email} has not registered yet!` });
    if (from === target.id) return Response.json({ message: "You can't send friend request email yourself!" });
    const { data: friends } = await supabase
        .from('friend')
        .select('*')
        .or(`and(from.eq.${from},to.eq.${target.id}),and(from.eq.${target.id},to.eq.${from})`);
    if (friends && friends.length > 0) return Response.json({ message: `You already friend with ${email}!` });
    const { data: notification } = await supabase
        .from('notification')
        .select('*')
        .or(`and(from.eq.${from},to.eq.${target.id}),and(from.eq.${target.id},to.eq.${from})`);
    if (notification && notification.length > 0) return Response.json({ message: `${email} is already received your friend request!` });
    await supabase
        .from('notification')
        .insert({ from, to: target.id, subject: 'You recieved an friend request!' })
    return Response.json({ isSuccess: true, message: `Friend request has been sent to ${email}` });
}

export async function DELETE(request: NextRequest) {
    const { from, to } = Object.fromEntries(request.nextUrl.searchParams.entries());
    await supabase
        .from('notification')
        .delete()
        .eq('from', from)
        .eq('to', to)
    return Response.json({});
}