import React, { useState } from 'react';
import { Users, Trophy, RotateCcw, Eye, EyeOff } from 'lucide-react';

const HangmanGame = () => {
  const [gameState, setGameState] = useState('setup');
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [secretWord, setSecretWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const [inputWord, setInputWord] = useState('');

  const maxWrongGuesses = 6;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const startGame = () => {
    if (player1Name && player2Name) {
      setGameState('setup-word');
    }
  };

  const setWord = () => {
    const cleanWord = inputWord.toUpperCase().replace(/[^A-Z]/g, '');
    if (cleanWord.length > 0) {
      setSecretWord(cleanWord);
      setGuessedLetters([]);
      setWrongGuesses(0);
      setGameState('playing');
      setInputWord('');
      setShowSecret(false);
    }
  };

  const guessLetter = (letter) => {
    if (guessedLetters.includes(letter)) return;
    
    const newGuessed = [...guessedLetters, letter];
    setGuessedLetters(newGuessed);

    if (!secretWord.includes(letter)) {
      const newWrong = wrongGuesses + 1;
      setWrongGuesses(newWrong);
      
      if (newWrong >= maxWrongGuesses) {
        const wordMaker = currentPlayer;
        updateScore(wordMaker);
        setGameState('result');
      }
    } else {
      const allGuessed = secretWord.split('').every(l => newGuessed.includes(l));
      if (allGuessed) {
        const guesser = currentPlayer === 1 ? 2 : 1;
        updateScore(guesser);
        setGameState('result');
      }
    }
  };

  const updateScore = (winner) => {
    if (winner === 1) {
      setScores(prev => ({ ...prev, player1: prev.player1 + 1 }));
    } else {
      setScores(prev => ({ ...prev, player2: prev.player2 + 1 }));
    }
  };

  const nextRound = () => {
    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    setGameState('setup-word');
    setSecretWord('');
    setGuessedLetters([]);
    setWrongGuesses(0);
    setInputWord('');
  };

  const resetGame = () => {
    setGameState('setup');
    setCurrentPlayer(1);
    setPlayer1Name('');
    setPlayer2Name('');
    setSecretWord('');
    setGuessedLetters([]);
    setWrongGuesses(0);
    setScores({ player1: 0, player2: 0 });
  };

  const getDisplayWord = () => {
    return secretWord.split('').map(letter => 
      guessedLetters.includes(letter) ? letter : '_'
    ).join(' ');
  };

  const drawHangman = () => {
    const parts = [
      // Super cute head with hat and face
      <g key="head">
        {/* Hat */}
        <ellipse cx="140" cy="55" rx="22" ry="8" fill="#ef4444" />
        <rect x="125" y="50" width="30" height="10" fill="#ef4444" rx="5" />
        <circle cx="147" cy="50" r="3" fill="#fbbf24" />
        {/* Head */}
        <circle cx="140" cy="75" r="20" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
        {/* Big sparkly eyes */}
        <circle cx="132" cy="70" r="4" fill="#1f2937" />
        <circle cx="148" cy="70" r="4" fill="#1f2937" />
        <circle cx="133" cy="68" r="1.5" fill="white" />
        <circle cx="149" cy="68" r="1.5" fill="white" />
        {/* Rosy cheeks */}
        <circle cx="125" cy="78" r="3" fill="#fca5a5" opacity="0.6" />
        <circle cx="155" cy="78" r="3" fill="#fca5a5" opacity="0.6" />
        {/* Happy smile */}
        <path d="M 132 82 Q 140 88 148 82" stroke="#ef4444" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>,
      // Cute body with buttons
      <g key="body">
        <ellipse cx="140" cy="120" rx="15" ry="28" fill="#60a5fa" stroke="#3b82f6" strokeWidth="2" />
        <circle cx="140" cy="110" r="2" fill="#fbbf24" />
        <circle cx="140" cy="120" r="2" fill="#fbbf24" />
        <circle cx="140" cy="130" r="2" fill="#fbbf24" />
      </g>,
      // Left arm with mittens
      <g key="leftarm">
        <path d="M 125 110 Q 110 105 105 120" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="105" cy="120" r="4" fill="#ef4444" />
      </g>,
      // Right arm with mittens
      <g key="rightarm">
        <path d="M 155 110 Q 170 105 175 120" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="175" cy="120" r="4" fill="#ef4444" />
      </g>,
      // Left leg with boots
      <g key="leftleg">
        <path d="M 130 145 Q 125 160 120 170" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="118" cy="172" rx="6" ry="3" fill="#7c2d12" />
      </g>,
      // Right leg with boots
      <g key="rightleg">
        <path d="M 150 145 Q 155 160 160 170" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="162" cy="172" rx="6" ry="3" fill="#7c2d12" />
      </g>
    ];
    return parts.slice(0, wrongGuesses);
  };

  const ScribbleBackground = () => (
    <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.1 }}>
      <defs>
        <pattern id="scribble" patternUnits="userSpaceOnUse" width="200" height="200">
          {/* Crayon scribbles */}
          <path d="M20,30 Q40,10 60,30 T100,30" stroke="#ff6b6b" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M10,60 Q30,40 50,60 T90,60" stroke="#4ecdc4" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M30,90 Q50,70 70,90 T110,90" stroke="#45b7d1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M5,120 Q25,100 45,120 T85,120" stroke="#96ceb4" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M40,150 Q60,130 80,150 T120,150" stroke="#feca57" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M15,180 Q35,160 55,180 T95,180" stroke="#ff9ff3" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          
          {/* Stars and hearts */}
          <path d="M150,20 L152,28 L160,28 L154,33 L156,41 L150,36 L144,41 L146,33 L140,28 L148,28 Z" fill="#ff6b6b" opacity="0.7" />
          <path d="M170,60 C170,55 175,50 180,55 C185,50 190,55 190,60 C190,65 180,75 180,75 C180,75 170,65 170,60 Z" fill="#ff9ff3" opacity="0.7" />
          <circle cx="160" cy="100" r="4" fill="#4ecdc4" opacity="0.7" />
          <path d="M140,140 L142,148 L150,148 L144,153 L146,161 L140,156 L134,161 L136,153 L130,148 L138,148 Z" fill="#feca57" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scribble)" />
    </svg>
  );

  if (gameState === 'setup') {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundImage: 'url(/bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        position: 'relative'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '32px',
          maxWidth: '400px',
          width: '100%',
          transform: 'scale(1)',
          transition: 'transform 0.3s',
          position: 'relative',
          zIndex: 1,
          border: '3px solid #93c5fd'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
            <Users size={48} color="#9333ea" />
          </div>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '32px',
            background: 'linear-gradient(to right, #f59e0b, #ef4444, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            fontFamily: 'Comic Sans MS, cursive'
          }}>
            🎪 Hangman Game 🎪
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Player 1
              </label>
              <input
                type="text"
                value={player1Name}
                onChange={(e) => setPlayer1Name(e.target.value)}
                placeholder="Masukkan nama..."
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #d1d5db',
                  borderRadius: '12px',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Player 2
              </label>
              <input
                type="text"
                value={player2Name}
                onChange={(e) => setPlayer2Name(e.target.value)}
                placeholder="Masukkan nama..."
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #d1d5db',
                  borderRadius: '12px',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            <button
              onClick={startGame}
              disabled={!player1Name || !player2Name}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #60a5fa, #34d399)',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: player1Name && player2Name ? 'pointer' : 'not-allowed',
                opacity: player1Name && player2Name ? 1 : 0.5,
                transition: 'all 0.2s',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            >
              Mulai Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'setup-word') {
    const setter = currentPlayer === 1 ? player1Name : player2Name;
    const guesser = currentPlayer === 1 ? player2Name : player1Name;
    
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff, #ecfdf5, #fef3c7, #fce7f3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        position: 'relative'
      }}>
        <ScribbleBackground />
        <div style={{
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '32px',
          maxWidth: '400px',
          width: '100%',
          position: 'relative',
          zIndex: 1,
          border: '3px solid #93c5fd'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(to right, #2563eb, #9333ea)',
              color: 'white',
              padding: '8px 24px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '16px'
            }}>
              Giliran: {setter}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
              Buat Kata Rahasia
            </h2>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              {guesser} akan menebak kata kamu
            </p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <input
                type={showSecret ? "text" : "password"}
                value={inputWord}
                onChange={(e) => setInputWord(e.target.value.toUpperCase())}
                placeholder="MASUKKAN KATA (tanpa spasi)"
                style={{
                  width: '100%',
                  padding: '12px 48px 12px 16px',
                  border: '2px solid #d1d5db',
                  borderRadius: '12px',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
                onKeyPress={(e) => e.key === 'Enter' && setWord()}
              />
              <button
                onClick={() => setShowSecret(!showSecret)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#6b7280',
                  cursor: 'pointer'
                }}
              >
                {showSecret ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            <div style={{
              background: '#fefce8',
              border: '2px solid #fde047',
              borderRadius: '12px',
              padding: '12px'
            }}>
              <p style={{ fontSize: '12px', color: '#a16207', fontWeight: '500', margin: 0 }}>
                ⚠️ Aturan: Hanya huruf A-Z, tidak boleh ada spasi atau angka
              </p>
            </div>

            <button
              onClick={setWord}
              disabled={inputWord.length === 0}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #60a5fa, #34d399)',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: inputWord.length > 0 ? 'pointer' : 'not-allowed',
                opacity: inputWord.length > 0 ? 1 : 0.5,
                transition: 'all 0.2s',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            >
              Mulai Tebak-tebakan
            </button>
          </div>

          <div style={{
            marginTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(to right, #f3e8ff, #fce7f3)',
            borderRadius: '12px',
            padding: '16px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#7c3aed', margin: 0 }}>
                {player1Name}: {scores.player1}
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#ec4899', margin: 0 }}>
                {player2Name}: {scores.player2}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    const guesser = currentPlayer === 1 ? player2Name : player1Name;
    
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff, #ecfdf5, #fef3c7, #fce7f3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        position: 'relative'
      }}>
        <ScribbleBackground />
        <div style={{
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '32px',
          maxWidth: '600px',
          width: '100%',
          position: 'relative',
          zIndex: 1,
          border: '3px solid #93c5fd'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(to right, #059669, #2563eb)',
              color: 'white',
              padding: '8px 24px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '16px'
            }}>
              Giliran: {guesser}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
              Tebak Kata Rahasia!
            </h2>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <svg width="280" height="200" style={{
              border: '3px solid #fbbf24',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #fef3c7, #dbeafe)',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              {/* Cute gallows with decorations */}
              <line x1="10" y1="180" x2="100" y2="180" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
              <line x1="30" y1="180" x2="30" y2="20" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
              <line x1="30" y1="20" x2="140" y2="20" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
              <line x1="140" y1="20" x2="140" y2="50" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
              
              {/* Cute flowers on gallows */}
              <g>
                <circle cx="20" cy="170" r="3" fill="#ff6b6b" />
                <circle cx="18" cy="168" r="1.5" fill="#fbbf24" />
                <circle cx="22" cy="168" r="1.5" fill="#fbbf24" />
                <circle cx="18" cy="172" r="1.5" fill="#fbbf24" />
                <circle cx="22" cy="172" r="1.5" fill="#fbbf24" />
                <circle cx="20" cy="170" r="1" fill="#fbbf24" />
              </g>
              <g>
                <circle cx="40" cy="175" r="2" fill="#4ecdc4" />
                <circle cx="38" cy="173" r="1" fill="#fbbf24" />
                <circle cx="42" cy="173" r="1" fill="#fbbf24" />
                <circle cx="38" cy="177" r="1" fill="#fbbf24" />
                <circle cx="42" cy="177" r="1" fill="#fbbf24" />
              </g>
              <g>
                <circle cx="60" cy="172" r="2.5" fill="#feca57" />
                <circle cx="58" cy="170" r="1.2" fill="#ff6b6b" />
                <circle cx="62" cy="170" r="1.2" fill="#ff6b6b" />
                <circle cx="58" cy="174" r="1.2" fill="#ff6b6b" />
                <circle cx="62" cy="174" r="1.2" fill="#ff6b6b" />
              </g>
              
              {/* Cute clouds with faces */}
              <g>
                <ellipse cx="200" cy="40" rx="15" ry="8" fill="#e5e7eb" opacity="0.8" />
                <ellipse cx="210" cy="35" rx="12" ry="6" fill="#e5e7eb" opacity="0.8" />
                <ellipse cx="220" cy="40" rx="10" ry="5" fill="#e5e7eb" opacity="0.8" />
                <circle cx="205" cy="38" r="1" fill="#1f2937" />
                <circle cx="215" cy="38" r="1" fill="#1f2937" />
                <path d="M 208 42 Q 210 44 212 42" stroke="#ef4444" strokeWidth="1" fill="none" />
              </g>
              
              <g>
                <ellipse cx="240" cy="60" rx="12" ry="7" fill="#e5e7eb" opacity="0.8" />
                <ellipse cx="250" cy="55" rx="10" ry="5" fill="#e5e7eb" opacity="0.8" />
                <circle cx="242" cy="58" r="1" fill="#1f2937" />
                <circle cx="248" cy="58" r="1" fill="#1f2937" />
                <path d="M 243 62 Q 245 64 247 62" stroke="#ef4444" strokeWidth="1" fill="none" />
              </g>
              
              {drawHangman()}
            </svg>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              fontSize: '36px',
              fontFamily: 'monospace',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '16px',
              letterSpacing: '8px'
            }}>
              {getDisplayWord()}
            </div>
            <p style={{ color: '#dc2626', fontWeight: '600', margin: 0 }}>
              Kesalahan: {wrongGuesses}/{maxWrongGuesses}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '8px',
            marginBottom: '24px'
          }}>
            {alphabet.map(letter => (
              <button
                key={letter}
                onClick={() => guessLetter(letter)}
                disabled={guessedLetters.includes(letter)}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  border: 'none',
                  cursor: guessedLetters.includes(letter) ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  background: guessedLetters.includes(letter)
                    ? secretWord.includes(letter)
                      ? '#10b981'
                      : '#ef4444'
                    : '#e5e7eb',
                  color: guessedLetters.includes(letter) ? 'white' : '#1f2937'
                }}
              >
                {letter}
              </button>
            ))}
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(to right, #d1fae5, #dbeafe)',
            borderRadius: '12px',
            padding: '16px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#059669', margin: 0 }}>
                {player1Name}: {scores.player1}
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#2563eb', margin: 0 }}>
                {player2Name}: {scores.player2}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    const isGameWon = secretWord.split('').every(letter => guessedLetters.includes(letter));
    const winner = isGameWon ? (currentPlayer === 1 ? player2Name : player1Name) : (currentPlayer === 1 ? player1Name : player2Name);
    
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff, #ecfdf5, #fef3c7, #fce7f3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        position: 'relative'
      }}>
        <ScribbleBackground />
        <div style={{
          background: 'white',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '32px',
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          border: '3px solid #93c5fd'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
            <Trophy size={64} color="#eab308" />
          </div>
          
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '16px' }}>
            {isGameWon ? '🎉 Selamat!' : '💀 Game Over!'}
          </h2>
          
          <p style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
            {winner} Menang!
          </p>
          
          <div style={{
            background: '#f3f4f6',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Kata rahasia:</p>
            <p style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1f2937',
              letterSpacing: '4px',
              margin: 0
            }}>
              {secretWord}
            </p>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(to right, #fef3c7, #fed7aa)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#d97706', margin: 0 }}>
                {player1Name}: {scores.player1}
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', margin: '0 0 4px 0' }}>Skor</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#ea580c', margin: 0 }}>
                {player2Name}: {scores.player2}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={nextRound}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #059669, #2563eb)',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontSize: '16px'
              }}
            >
              Main Lagi
            </button>
            <button
              onClick={resetGame}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #4b5563, #374151)',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <RotateCcw size={20} />
              Reset Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default HangmanGame;