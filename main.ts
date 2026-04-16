namespace SpriteKind {
    export const background = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.confetti, 1000)
    info.changeScoreBy(1)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . 2 . . . . . . . 
        . . . . . . . 2 7 2 . . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . 2 7 5 7 2 . . . . . 
        . . . . . . . 2 7 2 . . . . . . 
        . . . . . . . . 2 . . . . . . . 
        `, STARSHIP, 0, -200)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.fire, 1000)
    info.changeLifeBy(-1)
})
let projectile: Sprite = null
let STARSHIP: Sprite = null
let Answer = game.askForString("What is your name?")
let q1 = sprites.create(img`
    ffffffffffffffffffffffffffffffff
    f1fffff1f1fffff111ff11111fffffff
    f1fffff1f1ffff11f11fff1fffffffff
    f1ff1ff1f1111f1fff1fff1fffffffff
    f11f1f11f1ff1f11111fff1fffffffff
    ff11111ff1ff1f1fff1fff1fffffffff
    ffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff
    ffffffffff1ff111ffffffffffffffff
    ffffffffffff11ffffffffffffffffff
    ffffffffff1ff11fffffffffffffffff
    ffffffffff1fff11ffffffffffffffff
    ffffffffff1fff11ffffffffffffffff
    ffffffffff1f111fffffffffffffffff
    fffffffffffffffffffffff11fffffff
    fffffffffffffffffffffff11fffffff
    ffffffffffffffffffffff111fffffff
    ffff1fffffffffffffffff1f1fffffff
    fff111fffffffffffffff1ff1fffffff
    ff11f1ffff11ffff11fff1ff1fffffff
    ff1ff1ffffff1f11ffffffff1fffffff
    ffff11ffffff111fffffffff1fffffff
    ffff1ffffffff11fffffffff1fffffff
    ffff1fffffff1ff1ffffffff1fffffff
    ffff1fffffff1fff1fffffff1fffffff
    ffff1ffffff1fffff11fffff1fffffff
    ffff1fffff11ffffff1fffff1fffffff
    ffff1fffffffffffffffffff1fffffff
    ffff1ffffffffffffffffff11fffffff
    ff1111111fffffffffffff11111fffff
    ffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff
    `, SpriteKind.Player)
q1.setPosition(73, 16)
let q1_1 = sprites.create(img`
    f f f f f f f f f f f f f f f f 
    f f f f f f 1 1 f f f f f f f f 
    f f f f f 1 1 1 f f f f f f f f 
    f f f f 1 1 f 1 f f f f f f f f 
    f f f f 1 f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f 1 1 1 f f f f f f f 
    f f f f 1 1 1 1 1 1 1 f f f f f 
    f f f f f f f f f f f f f f f f 
    f f f f f f f f f f f f f f f f 
    `, SpriteKind.Food)
q1_1.setPosition(19, 43)
let q1_2 = sprites.create(img`
    f f f f f f f f f f f f f f f f 
    f f f f f f f f f f f f f f f f 
    f f f f f 1 1 1 1 f f f f f f f 
    f f f f 1 1 f f 1 f f f f f f f 
    f f f f 1 f f f 1 f f f f f f f 
    f f f f f f f 1 1 f f f f f f f 
    f f f f f f f 1 f f f f f f f f 
    f f f f f f 1 1 f f f f f f f f 
    f f f f f f 1 f f f f f f f f f 
    f f f f f 1 1 f f f f f f f f f 
    f f f f 1 1 f f f 1 1 f f f f f 
    f f f f 1 1 1 1 1 1 1 f f f f f 
    f f f f f f f f f f f f f f f f 
    f f f f f f f f f f f f f f f f 
    f f f f f f f f f f f f f f f f 
    f f f f f f f f f f f f f f f f 
    `, SpriteKind.Enemy)
q1_2.setPosition(112, 44)
if (true) {
	
} else {
	
}
scene.setBackgroundImage(assets.image`SPACE`)
STARSHIP = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . a . . . . . . . . 
    . . . . . . a 9 a . . . . . . . 
    . . . . . a 9 8 9 a . . . . . . 
    . . 8 . . a 9 8 9 a . . 8 . . . 
    . 8 2 8 . a 9 8 9 a . 8 2 8 . . 
    . 8 2 8 a 1 9 9 9 1 a 8 2 8 . . 
    . 8 2 a 1 6 6 6 6 6 1 a 2 8 . . 
    . 8 a 1 6 a a 7 a a 6 1 a 8 . . 
    . a 1 6 6 6 6 6 6 6 6 6 1 a . . 
    a 1 1 1 1 1 1 1 1 1 1 1 1 1 a . 
    . a a a a a 2 2 2 a a a a a . . 
    . . . . . . 5 5 5 . . . . . . . 
    . . . . . . 4 4 4 . . . . . . . 
    . . . . . . . 4 . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
STARSHIP.setPosition(70, 91)
controller.moveSprite(STARSHIP, 200, 200)
STARSHIP.setStayInScreen(true)
info.setLife(5)
