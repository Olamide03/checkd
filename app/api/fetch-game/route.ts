import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url');
  if (!url) return NextResponse.json({ error: 'No URL provided' }, { status: 400 });

  try {
    let pgn = '';

    if (url.includes('lichess.org')) {
      const parts = url.replace('https://', '').replace('http://', '').split('/');
      const gameId = parts[1]?.split('?')[0]?.split('#')[0];
      
      const exportUrl = `https://lichess.org/game/export/${gameId}?clocks=false&evals=false`;
      
      const res = await fetch(exportUrl, {
        headers: { 'Accept': 'application/x-chess-pgn', 'User-Agent': 'Checkd/1.0' }
      });
      
      const text = await res.text();
      
      if (!res.ok) {
        return NextResponse.json({ 
          error: `Lichess returned ${res.status}`, 
          gameId,
          exportUrl,
          response: text.slice(0, 200)
        }, { status: 404 });
      }
      
      pgn = text;

    } else {
      return NextResponse.json({ error: 'Only lichess supported in debug mode' }, { status: 400 });
    }

    return NextResponse.json({ pgn });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}