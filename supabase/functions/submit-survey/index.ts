// supabase/functions/submit-survey/index.ts

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  // TODO: Add your real Vercel/Netlify URL here when you deploy
  // 'https://scriptpolish.vercel.app' 
];

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') || '';
  
  let corsHeaders = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    // --- THIS IS THE FIX ---
    // We are now allowing the headers that the Supabase client sends.
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-client-info, apikey',
    'Access-Control-Allow-Origin': allowedOrigins[0]
  };

  if (allowedOrigins.includes(origin)) {
    corsHeaders['Access-Control-Allow-Origin'] = origin;
  }

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { token, useCase, frequency, wouldPay, biggestConcern } = await req.json()

    if (!token) {
      return new Response(JSON.stringify({ error: 'Survey token is required.' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 })
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Find user by token AND check if survey is already completed
    const { data: user, error: findError } = await supabaseClient
      .from('waitlist_users')
      .select('id')
      .eq('survey_token', token)
      .eq('survey_completed', false) // Only find users who have NOT submitted
      .single()
    
    if (findError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid or expired survey token.' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 })
    }

    // 2. Insert the survey response
    const { error: surveyError } = await supabaseClient
      .from('survey_responses')
      .insert({
        user_id: user.id,
        use_case: useCase,
        frequency: frequency,
        would_pay: wouldPay,
        biggest_concern: biggestConcern,
      })

    if (surveyError) throw surveyError

    // 3. Mark the user's survey as completed so the token can't be reused
    const { error: updateError } = await supabaseClient
      .from('waitlist_users')
      .update({ survey_completed: true })
      .eq('id', user.id)

    if (updateError) throw updateError

    return new Response(JSON.stringify({ success: true }), {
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