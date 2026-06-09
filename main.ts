namespace SpriteKind {
    export const Obstacle = SpriteKind.create()
    export const CoinScore = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Shiny.y > 80) {
        Shiny.vy = -150
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Obstacle, function (sprite, otherSprite) {
    game.gameOver(false)
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    Shiny.setImage(assets.image`shorty`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.CoinScore, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.confetti, 100)
    info.changeScoreBy(10)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    Shiny.setImage(assets.image`ShortVersion`)
})
let Coins: Sprite = null
let OverPipe: Sprite = null
let Spike: Sprite = null
let WiredFence: Sprite = null
let SmallFire: Sprite = null
let ObstacleType = 0
let Shiny: Sprite = null
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`level1`)
info.setScore(0)
Shiny = sprites.create(assets.image`shorty`, SpriteKind.Player)
Shiny.setPosition(40, 70)
Shiny.ay = 275
game.onUpdate(function () {
    if (controller.up.isPressed()) {
        Shiny.vy = -50
    }
})
game.onUpdateInterval(2000, function () {
    ObstacleType = randint(1, 4)
    if (ObstacleType == 1) {
        SmallFire = sprites.create(assets.image`SmallFire`, SpriteKind.Obstacle)
        SmallFire.setPosition(160, 90)
        SmallFire.setVelocity(-70, 0)
        SmallFire.setFlag(SpriteFlag.DestroyOnWall, true)
    } else if (ObstacleType == 2) {
        WiredFence = sprites.create(assets.image`Fence`, SpriteKind.Obstacle)
        WiredFence.setPosition(160, 90)
        WiredFence.setVelocity(-70, 0)
        WiredFence.setFlag(SpriteFlag.DestroyOnWall, true)
    } else if (ObstacleType == 3) {
        Spike = sprites.create(assets.image`Spike`, SpriteKind.Obstacle)
        Spike.setPosition(160, 64)
        Spike.setVelocity(-70, 0)
        Spike.setFlag(SpriteFlag.DestroyOnWall, true)
    } else {
        OverPipe = sprites.create(assets.image`Pipe`, SpriteKind.Obstacle)
        OverPipe.setPosition(160, 64)
        OverPipe.setVelocity(-70, 0)
        OverPipe.setFlag(SpriteFlag.DestroyOnWall, true)
    }
})
game.onUpdateInterval(1000, function () {
    for (let index = 0; index < 4; index++) {
    	
    }
    Coins = sprites.create(assets.image`Coin`, SpriteKind.CoinScore)
    Coins.setPosition(160, randint(40, 80))
    Coins.setVelocity(-70, 0)
    Coins.setFlag(SpriteFlag.DestroyOnWall, true)
})
