// Game configuration constants
export const CONFIG = {
    SCREEN: {
        WIDTH: 1920,
        HEIGHT: 1080
    },
    BALL: {
        SIZE: 100,
        GRAVITY: 150, // Very slow, gentle falling
        FLOAT_SPEED: -250, // Gentle upward float when clicked
        HORIZONTAL_SPEED: 80, // Slow sideways movement
        BOUNCE: 0.7, // Good bounce off walls
        AIR_RESISTANCE: 0.97 // More air resistance for slower movement
    },
    GAME: {
        GROUND_Y: 1000,
        LEVEL_TIME: 20, // Shorter time for more challenge
        INITIAL_BALLS: 2,
        BALLS_PER_LEVEL: 1
    },
    COLORS: {
        GROUND: 0xff4444,
        TIMER_LOW: 0xff0000,
        TIMER_NORMAL: 0xffffff
    }
};
