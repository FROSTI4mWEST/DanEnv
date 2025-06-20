 tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#0ea5e9',
                        secondary: '#8b5cf6',
                        dark: '#0f172a',
                        mid: '#1e293b',
                        light: '#f1f5f9',
                        neon: '#22d3ee'
                    },
                    fontFamily: {
                        orbitron: ['Orbitron', 'sans-serif'],
                        montserrat: ['Montserrat', 'sans-serif']
                    },
                    animation: {
                        'pulse-slow': 'pulse 6s infinite cubic-bezier(0.4, 0, 0.6, 1)',
                        'float': 'float 6s ease-in-out infinite',
                        'blob': 'blob 7s infinite'
                    },
                    animationDelay: {
                        '200': '200ms',
                        '400': '400ms'
                    },
                    keyframes: {
                        float: {
                            '0%, 100%': { transform: 'translateY(0)' },
                            '50%': { transform: 'translateY(-10px)' },
                        },
                        blob: {
                            '0%': { transform: 'translate(0px, 0px) scale(1)' },
                            '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                            '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                            '100%': { transform: 'translate(0px, 0px) scale(1)' }
                        }
                    }
                }
            }
        }