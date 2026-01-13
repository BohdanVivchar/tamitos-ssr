export const CONFIG = {
    width: 1920,
    height: 1080,
    colors: {
        primary: 0xFF69B4,   // Hot Pink
        secondary: 0x87CEEB, // Sky Blue
        accent: 0xFFD700,    // Gold
        text: 0xFFFFFF,
        background: 0xFFF8DC, // Cornsilk
        buttonText: 0x5D4037 // Dark Brown
    },
    fonts: {
        main: 'Fredoka'
    },
    puzzle: {
        padding: 50,
        snapThreshold: 50
    }
};

export const STYLE = {
    title: {
        fontFamily: 'Fredoka',
        fontSize: '84px',
        color: '#FFFFFF',
        stroke: '#FF69B4',
        strokeThickness: 8,
        shadow: { offsetX: 4, offsetY: 4, color: '#000000', blur: 4, fill: true }
    },
    button: {
        fontFamily: 'Fredoka',
        fontSize: '48px',
        color: '#5D4037'
    },
    text: {
        fontFamily: 'Fredoka',
        fontSize: '32px',
        color: '#FFFFFF'
    }
};
