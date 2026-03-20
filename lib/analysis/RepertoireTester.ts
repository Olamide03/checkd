import { Chess, Move } from 'chess.js';

export type StudyState = {
  fen: string;
  isComplete: boolean;
  movesPlayed: number;
  totalMoves: number;
  currentError: string | null;
};

export class RepertoireTester {
  private targetGame: Chess;
  private targetHistory: Move[];
  
  private userGame: Chess;
  private currentMoveIndex: number = 0;

  constructor(pgnString: string) {
    this.targetGame = new Chess();
    this.targetGame.loadPgn(pgnString);
    this.targetHistory = this.targetGame.history({ verbose: true });
    
    this.userGame = new Chess();
    this.currentMoveIndex = 0;
  }

  // Get current state for UI rendering
  public getState(): StudyState {
    return {
      fen: this.userGame.fen(),
      isComplete: this.currentMoveIndex >= this.targetHistory.length,
      movesPlayed: this.currentMoveIndex,
      totalMoves: this.targetHistory.length,
      currentError: null
    };
  }

  // User attempts a move
  public attemptMove(sourceSquare: string, targetSquare: string): StudyState {
    if (this.currentMoveIndex >= this.targetHistory.length) {
      return this.getState(); // Already done
    }

    const expectedMove = this.targetHistory[this.currentMoveIndex];

    try {
      // Create a temporary clone to test the move's legality in chess rules
      const testGame = new Chess(this.userGame.fen());
      const moveAttempt = testGame.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q' // Auto promote to queen for simplicity in tests
      });

      if (!moveAttempt) {
         return {
            ...this.getState(),
            currentError: "Illegal move. Try again."
         };
      }

      // Check if the legal move matches the REPERTOIRE's expected move
      if (moveAttempt.san === expectedMove.san) {
        // Success!
        this.userGame.move(moveAttempt);
        this.currentMoveIndex++;

        // If not done, immediately play the opponent's response!
        if (this.currentMoveIndex < this.targetHistory.length) {
          const opponentMove = this.targetHistory[this.currentMoveIndex];
          this.userGame.move(opponentMove);
          this.currentMoveIndex++;
        }

        return this.getState();
      } else {
         // Valid chess move, but WRONG repertoire move
         return {
            ...this.getState(),
            currentError: `Inaccuracy! You played ${moveAttempt.san}, but the correct repertoire move is ${expectedMove.san}.`
         };
      }
    } catch (e) {
      return {
         ...this.getState(),
         currentError: "Invalid move."
      };
    }
  }

  // Reset the session
  public reset(): StudyState {
    this.userGame = new Chess();
    this.currentMoveIndex = 0;
    return this.getState();
  }
}
