import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Raw objects from the user's message
const rawData = {
  // Alapin Sicilian
  Pr: "Alapin Sicilian",
  nr: 21,
  dr: ["1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Nd7 7. Nf3", "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d5 5. exd5 Qxd5 6. Nf3 Bg4 7. Nc3 Qd8 8. d5 Ne5 9. Nxe5 Bxd1 10. Bb5+ Qd7 11. Bxd7+ Kd8 12. Kxd1", "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Ng6 7. Nf3 Nf6 8. e5 dxe5 9. fxe5 Nxd5 10. Bb5+ Bd7 11. Qxd5 Qa5+ 12. Nc3", "1. e4 c5 2. c3 d6 3. d4 cxd4 4. cxd4 Nf6 5. Nc3 Nc6 6. d5 Ne5 7. f4 Ng6 8. Nf3", "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Ng6 7. Nf3 e6 8. dxe6 Bxe6 9. f5"],
  cr: {
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Nd7 7. Nf3": "Central Stranglehold",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d5 5. exd5 Qxd5 6. Nf3 Bg4 7. Nc3 Qd8 8. d5 Ne5 9. Nxe5 Bxd1 10. Bb5+ Qd7 11. Bxd7+ Kd8 12. Kxd1": "Queen Detonator",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Ng6 7. Nf3 Nf6 8. e5 dxe5 9. fxe5 Nxd5 10. Bb5+ Bd7 11. Qxd5 Qa5+ 12. Nc3": "Knight Crusher",
    "1. e4 c5 2. c3 d6 3. d4 cxd4 4. cxd4 Nf6 5. Nc3 Nc6 6. d5 Ne5 7. f4 Ng6 8. Nf3": "Center Steamroll",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Ng6 7. Nf3 e6 8. dxe6 Bxe6 9. f5": "Pawn Forkstorm",
    "1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 cxd4 5. cxd4 Nc6 6. Nf3 Bg4 7. Nc3 Qa5 8. d5 Ne5 9. Bb5+ Nd7 10. O-O": "Royal Shockwave",
    "1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Bg4 6. Qa4+ Nc6 7. Bc4 Qe4+ 8. Be3 Bxf3 9. Nd2 Qg4 10. Nxf3 Qxg2 11. Ke2 e6 12. Ba6 O-O-O 13. Qxc6+ Kb8 14. Qxb7#": "Castling Coffin",
    "1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Bg4 6. Qa4+ Nc6 7. Bc4 Qe4+ 8. Be3 Bxf3 9. Nd2 Qg4 10. Nxf3 Qxg2 11. Ke2 e6 12. Ba6 Rb8 13. Bxb7 Rxb7 14. Qxc6+ Rd7 15. Rhg1 Qh3 16. Ne5": "Rook Reaper",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d6 5. d5 Ne5 6. f4 Ng6 7. Nf3 Nf6 8. e5 dxe5 9. fxe5 Nd7 10. e6 fxe6 11. dxe6 Nf6 12. Qa4+ Nd7 13. exd7+": "Pawn Steamroller",
    "1. e4 c5 2. c3 e6 3. d4 d5 4. exd5 exd5 5. Bb5+ Nc6 6. Nf3 Bd7 7. O-O Nf6 8. Bg5 Be7 9. dxc5 Bxc5 10. Re1+ Be7 11. Bxf6 gxf6 12. Qxd5": "Shattered Fortress",
    "1. e4 c5 2. c3 g6 3. d4 cxd4 4. cxd4 Bg7 5. Nc3 d6 6. Nf3": "Fianchetto Squeeze",
    "1. e4 c5 2. c3 d6 3. d4 cxd4 4. cxd4 Nf6 5. Nc3 e6 6. Nf3 Be7 7. Bd3 O-O 8. O-O": "Harmonious Center",
    "1. e4 c5 2. c3 e6 3. d4 cxd4 4. cxd4 d5 5. e5 Nc6 6. Nf3 Bb4+ 7. Nc3": "French Squeeze",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 e6 5. d5 exd5 6. exd5 Ne5 7. Nc3": "D-Pawn Ram",
    "1. e4 c5 2. c3 e5 3. Nf3 Nc6 4. Bc4": "F7 Teaser",
    "1. e4 c5 2. c3 e6 3. d4 cxd4 4. cxd4 d5 5. e5 Nc6 6. Nf3 Nge7 7. Nc3": "Space Clamp",
    "1. e4 c5 2. c3 Nc6 3. d4 cxd4 4. cxd4 d5 5. exd5 Qxd5 6. Nf3 Bg4 7. Nc3 Bxf3 8. gxf3 Qxd4 9. Qxd4 Nxd4 10. Nb5 Nc2+ 11. Kd1 Nxa1 12. Nc7+ Kd7 13. Nxa8": "Fork Carnival",
    "1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Bg4 6. Qa4+ Nc6 7. Bc4 Qd7 8. dxc5 Bxf3 9. gxf3 e6 10. Be3": "Safe Trapline",
    "1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Bg4 6. Qa4+ Bd7 7. Qb3 Qxb3 8. axb3": "Rook Awakening",
    "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3": "Knight Net",
    "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 e6 5. d4 cxd4 6. cxd4 d6 7. Bc4 Nc6 8. O-O": "Advance Bastion"
  },
  
  // Albin Countergambit
  br: "Albin Countergambit",
  hr: 17,
  gr: ["1. d4 d5 2. c4 e5 3. Nc3 exd4 4. Qxd4 Nc6 5. Qxd5 Be6 6. Qxd8+ Rxd8 7. e3 Nb4 8. Rb1 Nc2+ 9. Ke2 Bxc4+ 10. Kf3 Bxf1", "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4 exf2+ 7. Ke2 fxg1=N+ 8. Rxg1 Bg4+ 9. Kf2 Qxd1", "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. e3 Bb4+ 6. Bd2 dxe3 7. Bxb4 exf2+ 8. Ke2 Qxd1+ 9. Kxd1 Nxb4", "1. d4 d5 2. c4 e5 3. cxd5 Qxd5 4. Nf3 e4 5. Nc3 Bb4 6. Ne5 Bxc3+ 7. bxc3 f6 8. Qa4+ b5", "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4 exf2+ 7. Kxf2 Qxd1"],
  xr: {
    "1. d4 d5 2. c4 e5 3. Nc3 exd4 4. Qxd4 Nc6 5. Qxd5 Be6 6. Qxd8+ Rxd8 7. e3 Nb4 8. Rb1 Nc2+ 9. Ke2 Bxc4+ 10. Kf3 Bxf1": "Bishop Snatch",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4 exf2+ 7. Ke2 fxg1=N+ 8. Rxg1 Bg4+ 9. Kf2 Qxd1": "Phantom Knight",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. e3 Bb4+ 6. Bd2 dxe3 7. Bxb4 exf2+ 8. Ke2 Qxd1+ 9. Kxd1 Nxb4": "Vanguard Pawn",
    "1. d4 d5 2. c4 e5 3. cxd5 Qxd5 4. Nf3 e4 5. Nc3 Bb4 6. Ne5 Bxc3+ 7. bxc3 f6 8. Qa4+ b5": "Knight Trap",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4 exf2+ 7. Kxf2 Qxd1": "King's Lure",
    "1. d4 d5 2. c4 e5 3. Nc3 exd4 4. Qxd4 Nc6 5. Qd1 d4": "Center Seizure",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4 exf2+ 7. Ke2 fxg1=N+ 8. Ke1 Qh4+ 9. g3 Qe4+ 10. Be2 Qxh1": "Rook Heist",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. fxe3 Qh4+ 7. g3 Qe4 8. Qf3 Bxd2+ 9. Nxd2 Qxe5": "Queen's Foray",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. e3 Bb4+ 6. Bd2 dxe3 7. fxe3 Bxd2+ 8. Nbxd2 Qe7 9. Be2 Nxe5": "Pawn Grab",
    "1. d4 d5 2. c4 e5 3. cxd5 Qxd5 4. Nc3 Qxd4 5. Qxd4 exd4 6. Nb5 Bb4+ 7. Bd2 Bxd2+ 8. Kxd2 Na6": "Royal Shuffle",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. fxe3 Qh4+ 7. g3 Qe4 8. Nf3 Qxe3+ 9. Be2 Bxd2+ 10. Nbxd2 Nc6": "Queen Invasion",
    "1. d4 d5 2. c4 e5 3. e3 exd4 4. exd4 Nf6 5. Nc3 Bb4 6. Nf3 O-O": "Classic Build",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. e3 Bb4+ 6. Bd2 dxe3 7. fxe3 Bxd2+ 8. Qxd2 Bg4 9. Qxd8+ Rxd8 10. Nbd2 Nge7": "E-File Hunt",
    "1. d4 d5 2. c4 e5 3. Nc3 exd4 4. Qxd4 Nc6 5. Qxd5 Be6 6. Qxd8+ Rxd8 7. Bd2 Bxc4 8. O-O-O Nb4 9. a3 Na2+ 10. Nxa2 Bxa2": "Bishop Anchor",
    "1. d4 d5 2. c4 e5 3. cxd5 Qxd5 4. e3 exd4 5. exd4 Nc6 6. Nf3 Bg4 7. Be2 Bb4+ 8. Nc3 Bxf3 9. Bxf3 Qc4 10. Bxc6+ bxc6 11. Qe2+ Qxe2+ 12. Kxe2 O-O-O 13. Be3 Ne7": "Siege Tactics",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. a3 Bg4 6. Nbd2 Qe7 7. h3 Bxf3 8. Nxf3 O-O-O": "Castle Strong",
    "1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. g3 Be6 6. Bg2 Qd7 7. O-O O-O-O 8. Nbd2 h5": "Battery Ram"
  },
  
  // Bishop's Opening
  wr: "Bishop's Opening",
  qr: 19,
  ur: ["1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4 4. dxe5 Bc5 5. Qd5 Bxf2+ 6. Kf1 O-O 7. Qxe4", "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nd6 6. O-O Nxc4 7. Re1+ Be7 8. Qxg7 Rf8 9. Bh6", "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Bc5 5. e5 Ng4 6. h3 Nxf2 7. Kxf2 d3+ 8. Kf1 dxc2 9. Qxc2", "1. e4 e5 2. Bc4 d6 3. Nf3 h6 4. d4 exd4 5. c3 dxc3 6. Bxf7+ Kxf7 7. Ne5+ Ke8 8. Qh5+ Ke7 9. Qf7#", "1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4 4. dxe5 d5 5. Bxd5 Nc5 6. Bxf7+ Ke7 7. Bg5+ Kxf7 8. Bxd8"],
  vr: {
    "1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4 4. dxe5 Bc5 5. Qd5 Bxf2+ 6. Kf1 O-O 7. Qxe4": "Queen Forklift",
    "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nd6 6. O-O Nxc4 7. Re1+ Be7 8. Qxg7 Rf8 9. Bh6": "Rook Lasso",
    "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Bc5 5. e5 Ng4 6. h3 Nxf2 7. Kxf2 d3+ 8. Kf1 dxc2 9. Qxc2": "Ghost Gambit",
    "1. e4 e5 2. Bc4 d6 3. Nf3 h6 4. d4 exd4 5. c3 dxc3 6. Bxf7+ Kxf7 7. Ne5+ Ke8 8. Qh5+ Ke7 9. Qf7#": "Trinity Strike",
    "1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4 4. dxe5 d5 5. Bxd5 Nc5 6. Bxf7+ Ke7 7. Bg5+ Kxf7 8. Bxd8": "Decoy Heist",
    "1. e4 e5 2. Bc4 Nf6 3. d4 Nc6 4. d5 Nd4 5. c3 b5 6. Bd3 Bc5 7. cxd4 Bxd4 8. Nf3": "Knight Cage",
    "1. e4 e5 2. Bc4 d6 3. Nf3 h6 4. d4 exd4 5. c3 dxc3 6. Bxf7+ Kxf7 7. Ne5+ dxe5 8. Qxd8": "Trinity Heist",
    "1. e4 e5 2. Bc4 Nf6 3. d4 d6 4. dxe5 dxe5 5. Qxd8+ Kxd8 6. Nf3 Nc6 7. Ng5 Be6 8. Bxe6 fxe6 9. Nf7+ Ke7 10. Nxh8": "Castle Crusher",
    "1. e4 e5 2. Bc4 Nc6 3. Nc3 Bc5 4. Qg4 Qf6 5. Nd5 Qxf2+ 6. Kd1 d6 7. Qxg7 Be6 8. Nxc7+ Kd7 9. Nxe6 Nge7 10. Nh3": "C7 Cyclone",
    "1. e4 e5 2. Bc4 Bc5 3. d4 Bxd4 4. Nf3 Nc6 5. Nxd4 Nxd4 6. Be3 Nc6 7. Qg4 Qf6 8. Nc3 d5 9. Qg3 dxc4 10. Nd5 Qg6 11. Nxc7+ Kd8 12. Nxa8 Qxg3 13. O-O-O+ Bd7 14. fxg3": "Fork Cascade",
    "1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4 4. dxe5 Nc6 5. Bxf7+ Kxf7 6. Qd5+ Ke8 7. Qxe4": "Decoy Fork",
    "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5 O-O 9. O-O-O d6 10. Bd3": "H7 Crush",
    "1. e4 e5 2. Bc4 Nf6 3. d4 d5 4. dxe5 dxc4 5. Qxd8+ Kxd8 6. exf6 gxf6 7. Nc3": "F-File Fracture",
    "1. e4 e5 2. Bc4 Nc6 3. Nc3 Nf6 4. d3 Bc5 5. Bg5 d6 6. Nd5 h6 7. Bxf6 gxf6 8. Ne2": "Shattered Kingside",
    "1. e4 e5 2. Bc4 Nc6 3. Nc3 Nf6 4. d3 Bc5 5. Bg5 h6 6. Bh4 g5 7. Bg3 d6 8. h4 g4 9. h5": "H-File Clamp",
    "1. e4 e5 2. Bc4 Nc6 3. Nc3 Nf6 4. d3 Bb4 5. Ne2 O-O 6. O-O": "Flexible Fortress",
    "1. e4 e5 2. Bc4 Nc6 3. Nc3 Nf6 4. d3 Bc5 5. Bg5 O-O 6. Nd5 Be7 7. Nxe7+ Qxe7 8. Ne2": "Bishop Cull",
    "1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nc6 5. e5 d5 6. Bb5 Ne4 7. Nxd4 Bd7 8. Bxc6 bxc6 9. O-O": "Queenside Shatter",
    "1. e4 e5 2. Bc4 Bc5 3. d4 exd4 4. Bxf7+ Kxf7 5. Qh5+ g6 6. Qxc5 Nc6 7. Nf3 d6 8. Qd5+ Be6 9. Ng5+ Ke7 10. Qxe6+": "Knight Blitz"
  },
  
  // Caro-Kann
  Sr: "Caro-Kann",
  Cr: 28,
  Wr: ["1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. a3 e6 6. b4 a5 7. b5 Nxe5 8. Bb2 f6 9. Bxe5 fxe5 10. Qh5+ g6 11. Qxe5 Nf6", "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. f4 Nh6 6. c3 e6 7. b4 a5 8. Bb5 Bd7 9. Bxc6 Bxc6", "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. h3 Bxf3 8. Qxf3 Nxd4 9. Qd3 Nc6", "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. h3 Bxf3 8. gxf3 Qb6", "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. f4 cxd4 6. cxd4 h5 7. Nf3 Bg4 8. Be2 e6 9. O-O Qb6"],
  Fr: {
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. a3 e6 6. b4 a5 7. b5 Nxe5 8. Bb2 f6 9. Bxe5 fxe5 10. Qh5+ g6 11. Qxe5 Nf6": "Resilient Core",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. h3 Bxf3 8. Qxf3 Nxd4 9. Qd3 Nc6": "d4 Heist",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. f4 Nh6 6. c3 e6 7. b4 a5 8. Bb5 Bd7 9. Bxc6 Bxc6": "King Hunt",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. h3 Bxf3 8. gxf3 Qb6": "Structure Break",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. f4 cxd4 6. cxd4 h5 7. Nf3 Bg4 8. Be2 e6 9. O-O Qb6": "Pawn Wedge",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. a3 e6 6. b4 a5 7. Bb2 axb4 8. axb4 Rxa1 9. Bxa1 Nxb4": "Exchange Sac",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 g6 6. Nf3 Bg7 7. cxd5 Nxd5 8. Bc4 Nxc3 9. bxc3 Qc7": "Queen's Fork",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. h3 Bxf3 9. Bxf3 Qb6 10. Be3 Qxb2 11. Nd2 Bb4": "Pawn Snatcher",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Bb5 Qa5 6. Bxc6+ bxc6 7. Bd2 Qb6": "Pin Counter",
    "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Ng3 h5 6. h4 Bg4 7. Be2 e6 8. Nf3 Bd6": "Kingside Focus",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3 Nf5 10. Be3 Be7 11. a3 O-O": "d4 Pressure",
    "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Ng3 h5 6. Nf3 h4 7. Ne2 Bg4": "h-Pawn Rush",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Be3 Nh6 6. Bxh6 gxh6 7. Nf3 Qb6": "Open Gamble",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. h3 e5 7. dxe5 Nxe5": "Center Strike",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. cxd5 Nxd5 6. Nc3 Nc6 7. Nf3 Bf5 8. Bc4 e6": "Solid Panov",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7 8. Nd2 e6 9. Ngf3 Bd6 10. Bxd6 Qxd6 11. O-O O-O": "Mainline Caro",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. Bb5 e6 6. b4 a5 7. c3 axb4 8. cxb4 Bd7 9. Bxc6 Bxc6": "File Opener",
    "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h5 10. Be3 Nd7 11. O-O-O Nf8": "Knight Anchor",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Nf3 Nf6 5. Bd3 Bg4 6. O-O Nc6 7. c3 e6 8. h3 Bh5 9. Bg5 Bd6 10. Nbd2 h6 11. Bh4 Qc7": "Pin & Battery",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. f4 Nh6 6. Nf3 Bg4 7. Be3 Nf5 8. Bf2 g5 9. fxg5 e6": "Chaos Gambit",
    "1. e4 c6 2. d4 d5 3. e5 c5 4./dxc5 Nc6 5. Nf3 Bg4 6. Bb5 Qa5+ 7. Nc3 e6": "Active Check",
    "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Nf3 Nf6 5. Bd3 Bg4 6. O-O Nc6 7. c3 e6 8. Bg5 Be7 9. Nbd2 O-O 10. Qc2 h6 11. Bh4 Rc8": "Future File",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3 Nf5 10. Be3 Be7 11. h3 Bxf3 12. Bxf3 O-O 13. Rc1 f6 14. exf6 Bxf6": "d4 Siege",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. Bb5 e6 6. Bxc6+ bxc6 7. b4 a5 8. c3 axb4 9. cxb4 Qh4 10. Bd2 Qe4+ 11. Qe2 Qxg2 12. Qf3 Qg6": "Queen Rampage",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. f4 Nh6 6. Nf3 Bg4 7. Be2 e6 8. Be3 Nf5": "Bishop Target",
    "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. Nf3 Bd6 7. Bd3 O-O 8. O-O Re8 9. h3 Nd7 10. c3 Nf8": "Knight Journey",
    "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h5 10. O-O h4 11. h3 Nd7 12. Be3 Nf8": "Kingside March",
    "1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. Bb5 e6 6. Be3 Ne7 7. c3 Nf5 8. Bd4 Bd7": "Knight Hop"
  },
  
  // Danish Gambit
  Gr: "Danish Gambit",
  zr: 15,
  jr: ["1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 O-O 8. Qxb4", "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Qe7 7. Ne2 Qxe4 8. Qb3 Bxc3+ 9. Bxc3 Qg6 10. O-O", "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 d5 7. exf6 dxc4 8. Qxd8+ Kxd8 9. fxg7 Bxg7 10. Bxg7 Rg8 11. Bf6+", "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 Nh5 7. Qxh5", "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 Bxc3+ 8. Qxc3 O-O 9. Nf3 Nc6 10. O-O Nxe4 11. Qxg7#"],
  Ur: {
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 O-O 8. Qxb4": "Bishop Gift",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Qe7 7. Ne2 Qxe4 8. Qb3 Bxc3+ 9. Bxc3 Qg6 10. O-O": "Bishop Onslaught",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 d5 7. exf6 dxc4 8. Qxd8+ Kxd8 9. fxg7 Bxg7 10. Bxg7 Rg8 11. Bf6+": "King's Gambit",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 Bxc3+ 8. Qxc3 O-O 9. Nf3 Nc6 10. O-O Nxe4 11. Qxg7#": "Greedy Mate",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 Qe7 7. Qe2 Ng8 8. Nc3 Nc6 9. Nd5 Qd8 10. Nf6+ gxf6 11. exf6+ Nge7 12. fxe7 Qxe7 13. Bxh8": "Rook Snatch",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 d5 7. exf6 Bb4+ 8. Bc3 Bxc3+ 9. Nxc3 dxc4 10. fxg7 Qxd1+ 11. Rxd1 Rg8 12. Nd5 Na6 13. Nf6+ Ke7 14. Nxg8+": "Rook Forker",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 Qe7 7. Qe2 Ng8 8. Nc3 Nc6 9. Nd5 Qd8 10. Nf6+ gxf6 11. exf6+ Be7 12. fxe7 Qxe7 13. Bxh8": "Sacrificial Fury",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 d5 7. exf6 Bb4+ 8. Bc3 Bxc3+ 9. Nxc3 dxc4 10. fxg7 Qxd1+ 11. Rxd1 Rg8 12. Nd5 Rxg7 13. Nxc7+": "Royal Skewer",
    "1. e4 e5 2. d4 Nc6 3. d5 Nce7 4. Nf3": "Easy Space",
    "1. e4 e5 2. d4 exd4 3. c3 d3 4. Bxd3": "Safe Recapture",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 Nh5 7. Qxh5": "Knight Blunder",
    "1. e4 e5 2. d4 exd4 3. c3 d5 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3": "Center Play",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 d5 6. Bxd5 Nf6 7. Bxf7+ Kxf7 8. Qxd8 Bb4+ 9. Qd2 Bxd2+ 10. Nxd2": "Tricky Endgame",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 d5 7. exf6 dxc4 8. Qxd8+ Kxd8 9. fxg7 Bb4+ 10. Nc3 Rg8 11. O-O-O+ Bd7 12. Nd5": "Pawn Promotion",
    "1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 Bxc3+ 8. Qxc3 O-O 9. Nf3 Nc6 10. O-O d6 11. Rfe1": "Central Siege"
  },
  
  // English
  pt: "English",
  ot: 17,
  rt: ["1. c4 Nf6 2. Nc3 e6 3. e4 Bb4 4. e5 Bxc3 5. bxc3 Ne4 6. Qg4 Ng5 7. h4", "1. c4 e5 2. Nc3 Nc6 3. Nf3 Bc5 4. Nxe5 Nxe5 5. d4 Nxc4 6. dxc5", "1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3 Bb4 5. Qc2 d6 6. Nd5 Nxd5 7. cxd5 Ne7 8. Qa4+ Bd7 9. Qxb4", "1. c4 d5 2. cxd5 Qxd5 3. Nc3 Qd8 4. Nf3 Nf6 5. d4 e6 6. e4 Bb4 7. Bd3", "1. c4 Nf6 2. Nc3 e6 3. e4 Bb4 4. e5 Ng8 5. Qg4"],
  tt: {
    "1. c4 Nf6 2. Nc3 e6 3. e4 Bb4 4. e5 Bxc3 5. bxc3 Ne4 6. Qg4 Ng5 7. h4": "Knight Trap",
    "1. c4 e5 2. Nc3 Nc6 3. Nf3 Bc5 4. Nxe5 Nxe5 5. d4 Nxc4 6. dxc5": "Sacrificial Fork",
    "1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3 Bb4 5. Qc2 d6 6. Nd5 Nxd5 7. cxd5 Ne7 8. Qa4+ Bd7 9. Qxb4": "Royal Heist",
    "1. c4 d5 2. cxd5 Qxd5 3. Nc3 Qd8 4. Nf3 Nf6 5. d4 e6 6. e4 Bb4 7. Bd3": "Center Punisher",
    "1. c4 Nf6 2. Nc3 e6 3. e4 Bb4 4. e5 Ng8 5. Qg4": "G-Pawn Raid",
    "1. c4 Nf6 2. Nc3 e6 3. e4 d5 4. e5 Nfd7 5. cxd5 Nxe5 6. d4 Ng6 7. dxe6 Bxe6 8. d5": "Attack and Capture",
    "1. c4 e5 2. Nc3 f5 3. d4 e4 4. Bf4 Nf6 5. e3": "Bishop Outpost",
    "1. c4 e5 2. Nc3 Bb4 3. Nd5 Bc5 4. e3 c6 5. d4 cxd5 6. dxc5": "Bishop Pair Gambit",
    "1. c4 e5 2. Nc3 Bc5 3. e3 Nf6 4. d4 exd4 5. exd4": "Bishop Chase",
    "1. c4 Nf6 2. Nc3 g6 3. g3 Bg7 4. Bg2 O-O 5. d4 d6 6. Nf3 Nbd7 7. O-O": "Mirror Game",
    "1. c4 g6 2. Nc3 Bg7 3. g3 d6 4. Bg2 Nf6 5. Nf3 O-O 6. O-O": "Great Snake",
    "1. c4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nf3 Nf6 6. d4 cxd4 7. Nxd4 O-O 8. O-O": "Symmetry Break",
    "1. c4 c6 2. Nf3 d5 3. e3 Nf6 4. Nc3 Bg4 5. Qb3 Qb6 6. Ne5": "Pin Breaker",
    "1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3 Bb4 5. Qc2 d6 6. Nd5 Bc5 7. a3 a5 8. b3": "Slow Squeeze",
    "1. c4 e5 2. Nc3 d6 3. Nf3 f5 4. g3 Nf6 5. Bg2": "Bishop Sniper",
    "1. c4 Nf6 2. Nc3 e6 3. e4 d5 4. e5 d4 5. exf6 dxc3 6. bxc3 Qxf6 7. Nf3": "Central Trade",
    "1. c4 e6 2. Nc3 d5 3. e3 Nf6 4. Nf3 Be7 5. b3 O-O 6. Bb2 c5 7. cxd5 exd5 8. d4": "Laser Bishop"
  },
  
  // Englund Gambit
  Nt: "Englund Gambit",
  at: 15,
  ft: ["1. d4 e5 2. Bf4 exf4", "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Nbd2 Qxf4 6. e3 Qb4", "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Nc3 Qxf4 6. e3 Qb4", "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Bc3 Bb4 7. Qd2 Bxc3 8. Qxc3 Qc1#", "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Qd2 Qxb2 6. Qc3 Bb4 7. Bd2 Bxc3 8. Bxc3 Qc1#"],
  Bt: {
    "1. d4 e5 2. Bf4 exf4": "Free Bishop",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Nbd2 Qxf4 6. e3 Qb4": "Bishop Snatch",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Nc3 Qxf4 6. e3 Qb4": "Bishop Heist",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Bc3 Bb4 7. Qd2 Bxc3 8. Qxc3 Qc1#": "Corner Mate",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Qd2 Qxb2 6. Qc3 Bb4 7. Bd2 Bxc3 8. Bxc3 Qc1#": "Pin Mate",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Nd5 Bxd2+ 8. Nxd2 Nb4 9. Nxc7+ Kd8 10. Nxa8 Nxc2+ 11. Qxc2 Qxc2": "Queen Snare",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Bc3 Bb4 7. Qd2 Bxc3 8. Nxc3 Qxa1+ 9. Qd1 Qxc3+": "Rook Raider",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Nc3 Qxf4 6. Nd5 Qe4 7. Nxc7+ Kd8 8. Nxa8 Nxe5 9. Nxe5 Qxe5": "Knight Trap",
    "1. d4 e5 2. d5 Nf6 3. c4 Bb4+": "Bishop Jab",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Nd5 Bxd2+ 8. Nxd2 Nb4 9. Nxb4 Qxb4": "Knight Dance",
    "1. d4 e5 2. e3 exd4 3. exd4 d5": "Solid Center",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Nxe5 Qxe5 6. e4 Bb4": "Equalizer Pin",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4 Nxf3+ 6. gxf3 d6": "Pawn Shatter",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Rb3 Qa5": "Queen's Peril",
    "1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Nd5 Ba5": "Bishop Guard"
  },
  
  // French Defense
  Rt: "French Defense",
  lt: 26,
  Kt: ["1. e4 e6 2. d4 d5 3. Nd2 c5 4. c3 cxd4 5. cxd4 dxe4 6. Nxe4 Bb4+ 7. Bd2 Qxd4 8. Qa4+ Nc6", "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Be2 cxd4 7. cxd4 Nge7 8. O-O Nf5 9. Be3 Qxb2 10. Nbd2 Be7", "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Be2 cxd4 7. cxd4 Nge7 8. O-O Nf5 9. Nc3 Nfxd4 10. Nxd4 Qxd4", "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Bd3 cxd4 7. cxd4 Bd7 8. O-O Nxd4 9. Nxd4 Qxd4 10. Nc3 a6", "1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 cxd4 5. Nxd4 Ne7 6. Nc3 Nbc6 7. Bb5 Bd7"],
  mt: {
    "1. e4 e6 2. d4 d5 3. Nd2 c5 4. c3 cxd4 5. cxd4 dxe4 6. Nxe4 Bb4+ 7. Bd2 Qxd4 8. Qa4+ Nc6": "Center Explosion",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Be2 cxd4 7. cxd4 Nge7 8. O-O Nf5 9. Be3 Qxb2 10. Nbd2 Be7": "Pawn Snatcher",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Be2 cxd4 7. cxd4 Nge7 8. O-O Nf5 9. Nc3 Nfxd4 10. Nxd4 Qxd4": "Central Takedown",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. Bd3 cxd4 7. cxd4 Bd7 8. O-O Nxd4 9. Nxd4 Qxd4 10. Nc3 a6": "Calculated Heist",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 cxd4 5. Nxd4 Ne7 6. Nc3 Nbc6 7. Bb5 Bd7": "The Unpin",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 cxd4 5. Nxd4 Ne7 6. Nc3 Nbc6 7. Nxc6 Nxc6": "Central Majority",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4 5. e5 h6 6. exf6 hxg5 7. fxg7 Rg8 8. Qh5 Qf6": "Poison Pawn",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 cxd4 5. Qxd4 Nc6 6. Bb5 Ne7": "Knight's Tempo",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. dxc5 Bxc5": "Gifted Center",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. Nf3 c5 6. Bg5 Qb6": "Center Riposte",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nc3 Nf6 5. Nf3 Bb4 6. Bd2 O-O": "Quiet Knight",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Bd3 Nc6 5. Nf3 Nb4 6. O-O Nxd3": "Bishop Swap",
    "1. e4 e6 2. d4 d5 3. Bd3 dxe4 4. Bxe4 Nf6 5. Bf3 c5 6. Ne2 Be7": "Bishop Tempo",
    "1. e4 e6 2. d4 d5 3. Nd2 c5 4. c3 cxd4 5. cxd4 dxe4 6. Nxe4 Bb4+ 7. Nc3 Nf6 8. Nf3 O-O 9. Bd3 b6 10. O-O Bb7": "Bishop's Snipe",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4 5. e5 h6 6. Bd2 Bxc3 7. bxc3 Ne4 8. Bd3 Nxd2 9. Qxd2 c5": "Bishop Wrecker",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. c4 Bb4+ 5. Nc3 Nf6 6. Nf3 O-O 7. Be2 dxc4": "Tempo Trap",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Bd3 Nc6 5. c3 Bd6": "Bishop's Path",
    "1. e4 e6 2. d4 d5 3. Nd2 c5 4. exd5 Qxd5 5. dxc5 Bxc5": "Rapid Development",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O 7. c3 Bg4": "Symmetry Pin",
    "1. e4 e6 2. d4 d5 3. Nd2 c5 4. exd5 Qxd5 5. Ngf3 cxd4 6. Bc4 Qd6 7. O-O Nf6 8. Nb3 Nc6 9. Nbxd4 Nxd4 10. Nxd4 Be7": "Queen Jaunt",
    "1. e4 e6 2. d4 d5 3. Nd2 c5 4. Ngf3 cxd4 5. Nxd4 Nc6 6. Bb5 Ne7": "The Standoff",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4 5. e5 h6 6. Bh4 g5": "Pawn Break",
    "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O 7. Bg5 Bg4": "Mirror Defense",
    "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Nc6 6. a3 c4 7. Nbd2 Na5 8. Be2 Bd7": "Queenside Strangle",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4 5. e5 h6 6. Bd2 Bxc3 7. bxc3 Ne4 8. Qg4 g6 9. Bd3 Nxd2 10. Kxd2 c5": "Castle Wrecker",
    "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Nf3 Nc6 7. Be3 cxd4 8. Nxd4 Bc5 9. Qd2 O-O": "Center Challenge"
  }
};

// Map mapping key structures to meaningful names so we can compile a clean final list
const sections = [
  { name: rawData.Pr, items: rawData.cr },
  { name: rawData.br, items: rawData.xr },
  { name: rawData.wr, items: rawData.vr },
  { name: rawData.Sr, items: rawData.Fr },
  { name: rawData.Gr, items: rawData.Ur },
  { name: rawData.pt, items: rawData.tt },
  { name: rawData.Nt, items: rawData.Bt },
  { name: rawData.Rt, items: rawData.mt }
];

let compiledRepertoire = [];

for (const section of sections) {
  const variations = [];
  
  for (const [moves, name] of Object.entries(section.items)) {
    variations.push({
      name,
      moves
    });
  }
  
  compiledRepertoire.push({
    opening: section.name,
    variations
  });
}

// Write the parsed result to a data folder
const libDir = path.join(__dirname, '..', 'lib', 'data');
if (!fs.existsSync(libDir)) {
  fs.mkdirSync(libDir, { recursive: true });
}

fs.writeFileSync(
  path.join(libDir, 'user-repertoire.json'), 
  JSON.stringify(compiledRepertoire, null, 2)
);

console.log('Successfully wrote user repertoire variations to lib/data/user-repertoire.json');
