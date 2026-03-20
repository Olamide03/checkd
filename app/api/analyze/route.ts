import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log('API KEY EXISTS:', !!process.env.ANTHROPIC_API_KEY);
  console.log('API KEY START:', process.env.ANTHROPIC_API_KEY?.slice(0, 10));
  
  const { moves } = await req.json();

  const lines = moves.map((m: any) => {
    return `Move ${m.moveNumber} (${m.color}): ${m.san} - ${m.classification}`;
  }).join('\n');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: 'You are a chess coach. Analyse these moves and give feedback in 3 sections: Where it went wrong, One thing to work on, Opening assessment.\n\n' + lines
      }]
    })
  });

  const data = await response.json();
  return NextResponse.json({ summary: data.content[0].text });
}