function Main_Menu () {
    scene.setBackgroundColor(15)
    mainMenu = miniMenu.createMenu(
    miniMenu.createMenuItem("", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `)
    )
    mainMenu.setPosition(14, 40)
    miniMenu.setDimensions(mainMenu, 160, 120)
    miniMenu.setTitle(mainMenu, "")
    miniMenu.setFrame(mainMenu, img`
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f 
        `)
    miniMenu.setStyleProperty(mainMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 16)
    mainMenuTitle = fancyText.create("Terra Tower Defense", 0, 7, fancyText.geometric_sans_7)
    mainMenuTitle2 = fancyText.create("Terra Tower Defense", 0, 14, fancyText.geometric_sans_6)
    mainMenuTitle.setPosition(81, 16)
    mainMenuTitle2.setPosition(81, 16)
    fancyText.animateAtSpeed(mainMenuTitle, fancyText.TextSpeed.Normal, fancyText.AnimationPlayMode.InBackground)
    fancyText.setAnimationSound(mainMenuTitle, music.createSoundEffect(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear))
    fancyText.animateAtSpeed(mainMenuTitle2, fancyText.TextSpeed.Normal, fancyText.AnimationPlayMode.InBackground)
    fancyText.setAnimationSound(mainMenuTitle2, music.createSoundEffect(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear))
    timer.after(2000, function () {
        mainMenuStart = fancyText.create("Start", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
        mainMenuStart.setPosition(81, 41)
        timer.after(500, function () {
            mainMenuSettings = fancyText.create("Settings", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
            mainMenuSettings.setPosition(81, 65)
            timer.after(500, function () {
                mainMenuCredits = fancyText.create("Credits", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
                mainMenuCredits.setPosition(81, 89)
            })
        })
    })
    miniMenu.onSelectionChanged(mainMenu, function (selection, selectedIndex) {
    	
    })
}
let mainMenuCredits: fancyText.TextSprite = null
let mainMenuSettings: fancyText.TextSprite = null
let mainMenuStart: fancyText.TextSprite = null
let mainMenuTitle2: fancyText.TextSprite = null
let mainMenuTitle: fancyText.TextSprite = null
let mainMenu: Sprite = null
Main_Menu()
