import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
import { requireUser } from '../_shared/auth.ts';

serve(async (req) => {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
    if (req.method !== 'POST') return jsonResponse({ error: 'Method not allowed' }, 405);

    const denied = await requireUser(req);
    if (denied) return denied;

    try {
        const supabaseAdmin = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
        );

        const { hint } = await req.json();
        if (typeof hint !== 'string') return jsonResponse({ error: 'hint must be a string' }, 400);
        const trimmed = hint.trim();
        if (trimmed.length < 3 || trimmed.length > 500) {
            return jsonResponse({ error: 'hint length must be between 3 and 500 chars' }, 400);
        }

        const { data, error } = await supabaseAdmin
            .from('faq_topic_hints')
            .insert([{ hint: trimmed, source: 'admin' }])
            .select()
            .single();

        if (error) throw error;
        return jsonResponse({ hint: data, message: 'Hint stored' });
    } catch (error) {
        console.error('submit-faq-hint-api:', error);
        return jsonResponse({ error: 'No se pudo guardar el tema' }, 400);
    }
});
