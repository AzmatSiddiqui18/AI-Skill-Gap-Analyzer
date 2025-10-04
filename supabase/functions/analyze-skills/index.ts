import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { currentSkills, targetRole } = await req.json();
    console.log('Analyzing skills for role:', targetRole);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are an expert career development advisor and skills analyst. Your task is to analyze a person's current skills and provide a detailed roadmap to their target job role.

Analyze the gaps comprehensively and provide:
1. Required skills for the target role
2. Skills they already have (from their current skills)
3. Missing skills they need to acquire
4. A step-by-step learning roadmap with specific resources and timeframes

Be practical, specific, and encouraging in your analysis.`;

    const userPrompt = `Target Role: ${targetRole}

Current Skills: ${currentSkills}

Please provide a comprehensive skill gap analysis and learning roadmap.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        tools: [
          {
            type: 'function',
            function: {
              name: 'provide_skill_analysis',
              description: 'Provide a structured skill gap analysis and learning roadmap',
              parameters: {
                type: 'object',
                properties: {
                  requiredSkills: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'List of skills required for the target role'
                  },
                  existingSkills: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Skills the user already has'
                  },
                  missingSkills: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        skill: { type: 'string' },
                        priority: { type: 'string', enum: ['high', 'medium', 'low'] },
                        estimatedTime: { type: 'string' }
                      },
                      required: ['skill', 'priority', 'estimatedTime']
                    },
                    description: 'Skills the user needs to learn with priority and time estimates'
                  },
                  roadmap: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        phase: { type: 'string' },
                        duration: { type: 'string' },
                        skills: { type: 'array', items: { type: 'string' } },
                        resources: { type: 'array', items: { type: 'string' } },
                        description: { type: 'string' }
                      },
                      required: ['phase', 'duration', 'skills', 'resources', 'description']
                    },
                    description: 'Step-by-step learning roadmap with phases'
                  },
                  summary: {
                    type: 'string',
                    description: 'Brief encouraging summary of the analysis'
                  }
                },
                required: ['requiredSkills', 'existingSkills', 'missingSkills', 'roadmap', 'summary']
              }
            }
          }
        ],
        tool_choice: { type: 'function', function: { name: 'provide_skill_analysis' } }
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'Payment required. Please add credits to your Lovable AI workspace.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error('AI gateway error');
    }

    const data = await response.json();
    console.log('AI response received');

    const toolCall = data.choices[0]?.message?.tool_calls?.[0];
    if (!toolCall) {
      throw new Error('No tool call in response');
    }

    const analysis = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in analyze-skills function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
