// supabase/functions/join-waitlist/index.ts

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  // 'https://scriptpolish.vercel.app' 
];

function isValidEmail(email: string): boolean {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// --- THIS IS THE NEW, CORRECT IP PARSER ---
function getClientIp(headers: Headers): string {
  const xForwardedFor = headers.get('x-forwarded-for');
  const realIp = headers.get('x-real-ip');

  if (xForwardedFor) {
    // The first IP in the list is the client's.
    // We split by comma and take the first one.
    return xForwardedFor.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp.trim();
  }

  return 'unknown_ip';
}
// ------------------------------------------

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') || '';
  
  let corsHeaders = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-client-info, apikey',
    'Access-Control-Allow-Origin': allowedOrigins[0] 
  };

  if (allowedOrigins.includes(origin)) {
    corsHeaders['Access-Control-Allow-Origin'] = origin;
  }

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { email: rawEmail, website: honeypot, utm_source, utm_medium, utm_campaign } = await req.json()

    if (honeypot) {
      console.log('Bot detected in honeypot')
      return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 })
    }

    const email = rawEmail?.toLowerCase().trim()
    if (!isValidEmail(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email format.' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 })
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SERVICE_ROLE_KEY') ?? ''
    )

    // --- RATE LIMITING (NOW USING THE NEW FUNCTION) ---
    const ip = getClientIp(req.headers); // <-- Using the new parser
    console.log(`DEBUG: Parsed Client IP: ${ip}`); // Keep this for one last test

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()

    const { count, error: rateLimitError } = await supabaseClient
      .from('waitlist_users')
      .select('*', { count: 'exact', head: true })
      .eq('ip_address', ip)
      .gte('created_at', oneHourAgo)
    
    console.log(`DEBUG: Found ${count} signups from this IP in the last hour.`);

    if (rateLimitError) throw rateLimitError
    if (count && count >= 5) { // Limit is 5
      console.warn(`DEBUG: Rate limit EXCEEDED for IP: ${ip}`);
      return new Response(JSON.stringify({ error: 'Too many signups from this IP. Please try again later.' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 429 })
    }
    // --- END RATE LIMITING ---


    const { data: existingUser, error: findError } = await supabaseClient
      .from('waitlist_users')
      .select('id, survey_token')
      .eq('email', email)
      .single()

    if (findError && findError.code !== 'PGRST116') {
      throw findError
    }
    
    if (existingUser) {
      return new Response(JSON.stringify({ token: existingUser.survey_token }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    const userAgent = req.headers.get('user-agent') ?? 'unknown'
    const { data: newUser, error: insertError } = await supabaseClient
      .from('waitlist_users')
      .insert({
        email,
        ip_address: ip, // Save the *correct* IP
        user_agent: userAgent,
        utm_source,
        utm_medium,
        utm_campaign,
      })
      .select('survey_token')
      .single()
    
    if (insertError) throw insertError

    return new Response(JSON.stringify({ token: newUser.survey_token }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (err) {
    return new Response(String(err?.message ?? err), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})