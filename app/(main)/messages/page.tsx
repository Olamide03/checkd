"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Chess } from 'chess.js';
import dynamic from 'next/dynamic';

const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard),
  { ssr: false }
);

// --- MOCK DATA ---
type Message = {
    id: string;
    text?: string;
    isGame?: boolean;
    pgn?: string;
    senderId: string;
    timestamp: Date;
};

type Contact = {
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
    lastSeen: string;
};

type Conversation = {
    contactId: string;
    messages: Message[];
};

const currentUser = { id: 'me', name: 'You' };

const MOCK_CONTACTS: Contact[] = [
    { id: 'c1', name: 'Hikaru Nakamura', avatar: 'https://images.chesscomfiles.com/uploads/v1/master_player/3b0b2be4-b0a7-11eb-ad56-3b3fb080db5e.96cb3473.250x250o.a1792440b8ea.jpeg', isOnline: true, lastSeen: 'Just now' },
    { id: 'c2', name: 'Magnus Carlsen', avatar: 'https://images.chesscomfiles.com/uploads/v1/master_player/3bed1e52-b0a7-11eb-ad56-3b3fb080db5e.96cb3473.250x250o.66e949ff5287.jpeg', isOnline: false, lastSeen: '2h ago' },
    { id: 'c3', name: 'Levy Rozman', avatar: 'https://images.chesscomfiles.com/uploads/v1/master_player/e2a87bf4-b0a7-11eb-ad56-3b3fb080db5e.f54c9cf6.250x250o.ca5702ee6155.jpeg', isOnline: true, lastSeen: '5m ago' },
    { id: 'c4', name: 'BotezLive', avatar: 'https://images.chesscomfiles.com/uploads/v1/user/10777180.2fe7cb9a.1200x1200o.b011d619a9a3.png', isOnline: false, lastSeen: 'Yesterday' },
];

const MOCK_CONVERSATIONS: Record<string, Conversation> = {
    'c1': {
        contactId: 'c1',
        messages: [
            { id: 'm1', text: 'Hey, saw your game against that GM today.', senderId: 'c1', timestamp: new Date(Date.now() - 3600000) },
            { id: 'm2', text: 'Thanks! I thought I blundered in the opening, to be honest.', senderId: 'me', timestamp: new Date(Date.now() - 3500000) },
            { id: 'm3', text: 'Nah, the engine actually likes that line. It\'s just forcing.', senderId: 'c1', timestamp: new Date(Date.now() - 3400000) },
            { id: 'm4', text: 'We should play some blitz later.', senderId: 'c1', timestamp: new Date(Date.now() - 3300000) },
            { id: 'm5', text: 'Definitely. I\'ll be free in about an hour.', senderId: 'me', timestamp: new Date(Date.now() - 3200000) },
            { id: 'm6', text: 'Awesome, send me a challenge when you\'re ready.', senderId: 'c1', timestamp: new Date() },
        ]
    },
    'c2': {
        contactId: 'c2',
        messages: [
            { id: 'm1', text: 'Are you coming to the tournament in Norway?', senderId: 'c2', timestamp: new Date(Date.now() - 86400000 * 2) },
            { id: 'm2', text: 'Unfortunately I couldn\'t get the time off work.', senderId: 'me', timestamp: new Date(Date.now() - 86400000 * 1.5) },
            { id: 'm3', text: 'Ah, that\'s a shame. Next time.', senderId: 'c2', timestamp: new Date(Date.now() - 86400000) },
        ]
    },
    'c3': {
        contactId: 'c3',
        messages: [
            { id: 'm1', text: 'Did you see the new opening course?', senderId: 'c3', timestamp: new Date(Date.now() - 600000) },
            { id: 'm2', text: 'I did! The Caro-Kann section is super helpful. I added some lines to my repertoire here on Checkd.', senderId: 'me', timestamp: new Date(Date.now() - 300000) },
        ]
    },
    'c4': {
        contactId: 'c4',
        messages: [
            { id: 'm1', text: 'Botez Gambit accepted! 😂', senderId: 'c4', timestamp: new Date(Date.now() - 86400000 * 5) },
        ]
    }
};

export default function MessagesPage() {
    const [activeContactId, setActiveContactId] = useState<string | null>('c1');
    const [messageInput, setMessageInput] = useState('');
    const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);

    // Game Pigeon State
    const [isGameActive, setIsGameActive] = useState(false);
    const [gamePgn, setGamePgn] = useState('');
    const [gameTurn, setGameTurn] = useState<'w' | 'b'>('w'); // Assuming the user (me) is always White for this demo
    const [moveFrom, setMoveFrom] = useState<string | null>(null);

    // Provide default empty chat for new unhandled contacts
    const activeConversation = activeContactId ? conversations[activeContactId] || { contactId: activeContactId, messages: [] } : null;
    const activeContact = activeContactId ? MOCK_CONTACTS.find(c => c.id === activeContactId) : null;

    const startNewGame = () => {
        if (!activeContactId) return;
        const newChess = new Chess();
        setGamePgn(newChess.pgn());
        setIsGameActive(true);
        setGameTurn('w');

        // Log the game start in chat
        logMessageToChat('Started a new chess match.', 'me');
    };

    const logMessageToChat = (text: string, senderId: string) => {
        if (!activeContactId) return;
        const newMessage: Message = {
            id: `msg-${Date.now()}-${Math.random()}`,
            text,
            senderId,
            timestamp: new Date(),
        };

        setConversations(prev => ({
            ...prev,
            [activeContactId]: {
                ...prev[activeContactId],
                messages: [...(prev[activeContactId]?.messages || []), newMessage]
            }
        }));
    };

    const handleSendMessage = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!messageInput.trim() || !activeContactId) return;
        
        logMessageToChat(messageInput.trim(), 'me');
        setMessageInput('');
        
        // Auto-reply for text demo purposes
        setTimeout(() => {
            logMessageToChat("That's crazy!", activeContactId);
        }, 1500);
    };

    const handlePieceDrop = ({ sourceSquare, targetSquare, piece }: { sourceSquare: any, targetSquare: any, piece: any }) => {
        if (gameTurn !== 'w' || !targetSquare) return false; // Prevent moving if it's black's turn or invalid target
        
        const chess = new Chess();
        chess.loadPgn(gamePgn);
        
        try {
            const move = chess.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: piece && piece[1] ? piece[1].toLowerCase() : 'q'
            });

            if (move !== null) {
                // Legitimate move by user
                const newPgn = chess.pgn();
                setGamePgn(newPgn);
                setGameTurn('b');
                logMessageToChat(`Played ${move.san}`, 'me');

                // Auto-reply from opponent (random move) after 1.5s
                setTimeout(() => {
                    const oppChess = new Chess();
                    oppChess.loadPgn(newPgn);
                    if (!oppChess.isGameOver()) {
                        const moves = oppChess.moves();
                        const randomMove = moves[Math.floor(Math.random() * moves.length)];
                        const replyMoveObj = oppChess.move(randomMove);
                        setGamePgn(oppChess.pgn());
                        setGameTurn('w');
                        if (activeContactId) {
                            logMessageToChat(`Played ${replyMoveObj.san}`, activeContactId);
                        }
                    } else {
                        setIsGameActive(false);
                        logMessageToChat('Game Over!', 'server');
                    }
                }, 1500);
                
                return true;
            }
        } catch (e) {
            return false;
        }
        return false;
    };

    const onSquareClick = (square: string) => {
        if (gameTurn !== 'w') return;

        const chess = new Chess();
        chess.loadPgn(gamePgn);

        if (moveFrom) {
            const pieceOnSource = chess.get(moveFrom as any);
            const pieceStr = pieceOnSource ? pieceOnSource.color + pieceOnSource.type.toUpperCase() : undefined;
            
            const success = handlePieceDrop({
                sourceSquare: moveFrom,
                targetSquare: square,
                piece: pieceStr || 'wq'
            });

            if (!success) {
                const pieceOnTarget = chess.get(square as any);
                if (pieceOnTarget && pieceOnTarget.color === 'w') {
                    setMoveFrom(square);
                } else {
                    setMoveFrom(null);
                }
            } else {
                setMoveFrom(null);
            }
        } else {
            const piece = chess.get(square as any);
            if (piece && piece.color === 'w') {
                setMoveFrom(square);
            }
        }
    };

    return (
        <div className="flex h-screen bg-black overflow-hidden relative">
            
            {/* Left Pane: Contacts List */}
            <div className={`w-full md:w-[350px] lg:w-[400px] flex-shrink-0 border-r border-white/10 flex flex-col bg-[#0a0a0f] transition-transform duration-300 z-20 ${activeContactId ? '-translate-x-full md:translate-x-0 absolute md:relative h-full' : 'translate-x-0'}`}>
                
                {/* Header */}
                <div className="p-4 md:p-6 pb-4 flex items-center justify-between border-b border-white/5">
                    <h1 className="text-2xl font-black tracking-tighter">Messages</h1>
                    <button className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 pt-2">
                    <div className="bg-white/5 rounded-xl flex items-center px-4 py-2 border border-white/10 focus-within:border-yellow-400 focus-within:bg-black transition-colors">
                        <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input 
                            type="text" 
                            placeholder="Search messages..." 
                            className="bg-transparent border-none outline-none w-full ml-3 text-sm"
                        />
                    </div>
                </div>

                {/* Contact List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {MOCK_CONTACTS.map(contact => {
                        const latestMsg = conversations[contact.id]?.messages.slice(-1)[0];
                        const isActive = activeContactId === contact.id;

                        return (
                            <button
                                key={contact.id}
                                onClick={() => setActiveContactId(contact.id)}
                                className={`w-full p-4 flex items-center gap-4 hover:bg-white/5 transition-colors border-l-4 ${isActive ? 'border-yellow-400 bg-white/5' : 'border-transparent'}`}
                            >
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 flex-shrink-0 border border-white/10">
                                        <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                                    </div>
                                    {contact.isOnline && (
                                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0a0a0f]"></div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0 text-left">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold truncate text-[15px]">{contact.name}</h3>
                                        <span className="text-xs text-white/40 flex-shrink-0 ml-2">
                                            {latestMsg ? new Date(latestMsg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                                        </span>
                                    </div>
                                    <p className={`text-sm truncate ${latestMsg?.senderId !== 'me' && isActive ? 'text-white' : 'text-white/50'}`}>
                                        {latestMsg ? (latestMsg.senderId === 'me' ? `You: ${latestMsg.text}` : latestMsg.text) : 'Start a conversation'}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Right Pane: Active Chat */}
            <div className={`flex-1 flex flex-col bg-black h-full transition-transform duration-300 ${!activeContactId ? 'translate-x-full md:translate-x-0 hidden md:flex' : 'translate-x-0'}`}>
                
                {activeContact ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-[72px] md:h-auto p-4 md:p-6 flex items-center justify-between border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md sticky top-0 z-10">
                            <div className="flex items-center gap-4">
                                <button onClick={() => setActiveContactId(null)} className="md:hidden p-2 -ml-2 hover:bg-white/10 rounded-full text-yellow-400">
                                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <img src={activeContact.avatar} alt={activeContact.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                                <div>
                                    <h2 className="font-bold text-lg leading-tight">{activeContact.name}</h2>
                                    <p className="text-xs text-white/40">{activeContact.isOnline ? 'Online now' : `Last seen ${activeContact.lastSeen}`}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 text-white/60">
                                <button className="p-2 hover:text-white hover:bg-white/10 rounded-full transition-colors hidden sm:block">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </button>
                                <button className="p-2 hover:text-white hover:bg-white/10 rounded-full transition-colors hidden sm:block">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                </button>
                                <button className="p-2 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </button>
                            </div>
                        </div>

                        {/* Message Feed */}
                        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-1 custom-scrollbar">
                            {/* Empty state or top padding */}
                            <div className="mt-auto pt-8"></div>
                            
                            {activeConversation?.messages.map((msg, index) => {
                                const isMe = msg.senderId === 'me';
                                
                                // Logic to determine message grouping (to show/hide tails)
                                const prevMsg = activeConversation.messages[index - 1];
                                const nextMsg = activeConversation.messages[index + 1];
                                const isFirstInGroup = !prevMsg || prevMsg.senderId !== msg.senderId;
                                const isLastInGroup = !nextMsg || nextMsg.senderId !== msg.senderId;
                                
                                return (
                                    <div 
                                        key={msg.id} 
                                        className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'} ${isFirstInGroup ? 'mt-3' : 'mt-0.5'}`}
                                    >
                                        {!isMe && isLastInGroup && (
                                            <img src={activeContact.avatar} alt="Avatar" className="w-6 h-6 rounded-full self-end mr-2 mb-0.5 object-cover opacity-80" />
                                        )}
                                        {!isMe && !isLastInGroup && (
                                            <div className="w-6 h-6 mr-2"></div>
                                        )}

                                        <div 
                                            className={`max-w-[75%] md:max-w-[60%] px-4 py-2 text-[15px] leading-relaxed relative ${
                                                isMe 
                                                    ? 'bg-blue-600/90 text-white' 
                                                    : 'bg-[#26262b] text-white/90'
                                            } ${
                                                // Dynamic border radius for grouping
                                                isMe 
                                                    ? `${isFirstInGroup ? 'rounded-tl-2xl rounded-tr-xl' : 'rounded-t-xl'} ${isLastInGroup ? 'rounded-bl-2xl rounded-br-sm' : 'rounded-b-xl'}`
                                                    : `${isFirstInGroup ? 'rounded-tr-2xl rounded-tl-xl' : 'rounded-t-xl'} ${isLastInGroup ? 'rounded-br-2xl rounded-bl-sm' : 'rounded-b-xl'}`
                                            }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Active Game Board */}
                        {isGameActive && (
                            <div className="flex justify-center p-4 bg-[#0a0a0f] border-t border-white/5">
                                <div className="w-full max-w-[300px] bg-[#111116] p-3 rounded-2xl border border-white/10 shadow-2xl">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="text-sm font-bold opacity-80">{gameTurn === 'w' ? 'Your Turn' : 'Waiting for Opponent...'}</div>
                                        <button 
                                            onClick={() => setIsGameActive(false)}
                                            className="text-xs text-white/40 hover:text-white transition-colors"
                                        >
                                            Resign
                                        </button>
                                    </div>
                                    <div className="rounded-md overflow-hidden border border-white/10 relative">
                                        {gameTurn !== 'w' && (
                                            <div className="absolute inset-0 z-10 cursor-not-allowed"></div>
                                        )}
                                        <Chessboard 
                                            options={{
                                               position: gamePgn,
                                               onPieceDrop: handlePieceDrop as any,
                                               onSquareClick: onSquareClick as any,
                                               boardOrientation: "white",
                                               darkSquareStyle: { backgroundColor: '#779556' },
                                               lightSquareStyle: { backgroundColor: '#ebecd0' },
                                               squareStyles: moveFrom ? { [moveFrom]: { backgroundColor: 'rgba(255, 255, 0, 0.4)' } } : {},
                                               animationDurationInMs: 200,
                                               allowDragging: gameTurn === 'w'
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Message Input Fixed Bottom */}
                        <div className="p-4 bg-[#0a0a0f]/90 backdrop-blur-xl border-t border-white/10 pb-20 md:pb-4">
                            <form 
                                onSubmit={handleSendMessage}
                                className="flex items-end gap-2 bg-[#1a1a20] p-2 rounded-3xl border border-white/10 focus-within:border-white/30 transition-colors"
                            >
                                <button 
                                    type="button" 
                                    onClick={startNewGame}
                                    disabled={isGameActive}
                                    className={`p-2 rounded-full self-end mb-0.5 flex-shrink-0 transition-colors ${
                                        isGameActive ? 'text-white/20' : 'text-blue-400 hover:bg-blue-400/10'
                                    }`}
                                    title="Start Game"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </button>
                                
                                <textarea 
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSendMessage(e as unknown as React.FormEvent);
                                        }
                                    }}
                                    placeholder="iMessage..." 
                                    className="w-full bg-transparent border-none outline-none resize-none max-h-32 min-h-[40px] py-2 text-[15px] custom-scrollbar"
                                    rows={1}
                                />

                                {messageInput.trim() ? (
                                    <button type="submit" className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex-shrink-0 self-end mb-0.5 transition-colors">
                                        <svg className="w-5 h-5 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    </button>
                                ) : (
                                    <div className="flex gap-2 self-end mb-1 text-white/40 pr-2">
                                        <button type="button" className="p-1.5 hover:text-white transition-colors rounded-full">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </>
                ) : (
                    // Empty State Right Pane
                    <div className="flex-1 flex flex-col items-center justify-center opacity-30">
                        <svg className="w-24 h-24 mb-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <h2 className="text-2xl font-black">Your Messages</h2>
                        <p className="mt-2 text-sm text-center max-w-xs">Send private photos and messages to a friend or group.</p>
                        <button className="mt-6 bg-yellow-400 text-black px-6 py-2 rounded-full font-bold">Send Message</button>
                    </div>
                )}
            </div>

        </div>
    );
}
