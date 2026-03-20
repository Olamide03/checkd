import { Chess, Move } from 'chess.js';

export type MoveClassification = 'Brilliant' | 'Best' | 'Excellent' | 'Good' | 'Inaccuracy' | 'Mistake' | 'Blunder' | 'Book';

export interface AnalyzedMove {
  move: Move;
  evalCentipawns: number;
  evalMate?: number;
  classification?: MoveClassification;
  fenBefore: string;
  fenAfter: string;
}

export class Engine {
  private worker: Worker | null = null;
  private messageCallbacks: ((msg: string) => void)[] = [];
  
  // We'll use a queue to handle multiple commands if they come in fast
  private isReady = false;
  private isEvaluating = false;

  init() {
    if (this.worker) return;
    
    // Instantiate web worker
    this.worker = new Worker('/stockfish-worker.js');
    
    this.worker.onmessage = (e) => {
      const msg = e.data.payload;
      if (!msg) return;
      
      if (msg === 'readyok') {
        this.isReady = true;
      }
      
      // Notify all listeners
      this.messageCallbacks.forEach(cb => cb(msg));
    };
    
    // Start initialization
    this.worker.postMessage({ type: 'init' });
  }

  onMessage(callback: (msg: string) => void) {
    this.messageCallbacks.push(callback);
  }

  removeListener(callback: (msg: string) => void) {
    this.messageCallbacks = this.messageCallbacks.filter(cb => cb !== callback);
  }

  sendCommand(cmd: string) {
    if (this.worker) {
      this.worker.postMessage({ type: 'command', payload: cmd });
    }
  }

  quit() {
    if (this.worker) {
      this.worker.postMessage({ type: 'quit' });
      this.worker = null;
    }
  }

  /**
   * Evaluates a single FEN position and returns the final evaluation.
   * depth: how deep Stockfish should search.
   */
  async evaluatePosition(fen: string, depth = 15): Promise<{ score: number, mate: number | null }> {
    return new Promise((resolve) => {
      let finalScore = 0;
      let finalMate: number | null = null;

      const messageHandler = (msg: string) => {
        // e.g., "info depth 15 seldepth 22 multipv 1 score cp 45 nodes 12345 nps 67890 tbhits 0 time 123 pv e2e4 e7e5..."
        // e.g., "info depth 15 ... score mate 3 ..."
        if (msg.startsWith('info') && msg.includes('score')) {
          const matchCp = msg.match(/score cp (-?\d+)/);
          const matchMate = msg.match(/score mate (-?\d+)/);
          
          if (matchCp) {
            finalScore = parseInt(matchCp[1], 10);
            finalMate = null;
          } else if (matchMate) {
            finalMate = parseInt(matchMate[1], 10);
          }
        }
        
        if (msg.includes('bestmove')) {
          this.removeListener(messageHandler);
          this.isEvaluating = false;
          resolve({ score: finalScore, mate: finalMate });
        }
      };

      this.onMessage(messageHandler);
      this.isEvaluating = true;
      this.sendCommand(`position fen ${fen}`);
      this.sendCommand(`go depth ${depth}`);
    });
  }
}

/**
 * Basic classification logic based on evaluation change
 * Real chess.com logic is vastly more complex, involving probability of winning.
 * We'll use a simpler centipawn-loss heuristic.
 */
export function classifyMove(prevEval: number, newEval: number, isWhiteMove: boolean): MoveClassification {
  // If we had a mate find, or missed a mate, etc.
  // For simplicity, just look at cp difference from the perspective of the player who moved
  const evalDiff = isWhiteMove ? (newEval - prevEval) : (prevEval - newEval);
  
  if (evalDiff >= 200) return 'Brilliant';
  if (evalDiff >= -30) return 'Best';
  if (evalDiff >= -60) return 'Excellent';
  if (evalDiff >= -100) return 'Good';
  if (evalDiff >= -200) return 'Inaccuracy';
  if (evalDiff >= -300) return 'Mistake';
  return 'Blunder';
}
