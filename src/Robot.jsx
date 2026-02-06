import React, { useState, useEffect } from 'react';

const Robot = () => {
    const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            // Calculate position relative to center (% based)
            // Limit the movement range to make it look realistic (max +/- 10px)
            const x = ((clientX - innerWidth / 2) / innerWidth) * 20;
            const y = ((clientY - innerHeight / 2) / innerHeight) * 20;

            setEyePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="w-full h-full flex items-center justify-center animate-float">
            <svg viewBox="0 0 400 400" className="w-full h-full max-w-[400px]">
                <defs>
                    <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="50%" stopColor="#f0f0f0" />
                        <stop offset="100%" stopColor="#d0d0d0" />
                    </linearGradient>
                    <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#222" />
                        <stop offset="100%" stopColor="#000" />
                    </linearGradient>
                    <radialGradient id="eyeGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00ff88" />
                        <stop offset="100%" stopColor="#00cc6a" />
                    </radialGradient>
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="15" />
                        <feOffset dx="0" dy="20" result="offsetblur" />
                        <feComponentTransfer>
                            <feFuncA type="linear" slope="0.3" />
                        </feComponentTransfer>
                        <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Shadow */}
                <ellipse cx="200" cy="360" rx="80" ry="15" fill="#000000" opacity="0.1" className="animate-shadow" />

                <g className="animate-hover">
                    {/* Body */}
                    <path
                        d="M120 220 Q110 220 110 230 L110 280 Q110 300 130 300 L270 300 Q290 300 290 280 L290 230 Q290 220 280 220 Z"
                        fill="url(#bodyGradient)"
                        filter="url(#shadow)"
                    />

                    {/* Head */}
                    <rect
                        x="100"
                        y="80"
                        width="200"
                        height="160"
                        rx="40"
                        fill="url(#bodyGradient)"
                        filter="url(#shadow)"
                    />

                    {/* Face Screen */}
                    <rect
                        x="120"
                        y="100"
                        width="160"
                        height="120"
                        rx="20"
                        fill="url(#screenGradient)"
                    />

                    {/* Eyes Group with Transform */}
                    <g transform={`translate(${eyePosition.x}, ${eyePosition.y})`}>
                        <g className="animate-blink">
                            <ellipse cx="160" cy="150" rx="15" ry="20" fill="url(#eyeGradient)" />
                            <ellipse cx="240" cy="150" rx="15" ry="20" fill="url(#eyeGradient)" />

                            {/* Eye Shine */}
                            <circle cx="165" cy="145" r="5" fill="white" opacity="0.8" />
                            <circle cx="245" cy="145" r="5" fill="white" opacity="0.8" />
                        </g>
                    </g>

                    {/* Mouth */}
                    <path
                        d="M185 180 Q200 190 215 180"
                        stroke="url(#eyeGradient)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                    />

                    {/* Antenna */}
                    <line x1="200" y1="80" x2="200" y2="50" stroke="#d0d0d0" strokeWidth="8" />
                    <circle cx="200" cy="40" r="12" fill="#ff4d4d" className="animate-ping-slow" />
                </g>
            </svg>
        </div>
    );
};

export default Robot;
