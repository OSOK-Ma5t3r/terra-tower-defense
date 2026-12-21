function Main_Menu () {
    scene.setBackgroundColor(0)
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
        `)
    )
    mainMenu.setPosition(14, 40)
    miniMenu.setDimensions(mainMenu, 160, 120)
    miniMenu.setTitle(mainMenu, "")
    miniMenu.setFrame(mainMenu, img`
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . 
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
    timer.after(1800, function () {
        music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
        mainMenuStart = fancyText.create("Start", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
        mainMenuStart.setPosition(81, 41)
        timer.after(400, function () {
            music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
            mainMenuSettings = fancyText.create("Settings", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
            mainMenuSettings.setPosition(81, 65)
            timer.after(400, function () {
                music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                mainMenuCredits = fancyText.create("Credits", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
                mainMenuCredits.setPosition(81, 89)
                miniMenu.onSelectionChanged(mainMenu, function (selection, selectedIndex) {
                    if (selectedIndex == 0) {
                        music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                        fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 6))
                        fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 7))
                        fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 7))
                        timer.background(function () {
                            browserEvents.Enter.pauseUntil(browserEvents.KeyEvent.Pressed)
                            music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                            fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 1))
                            fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 7))
                            fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 7))
                        })
                    } else if (selectedIndex == 1) {
                        music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                        fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 7))
                        fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 6))
                        fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 7))
                        timer.background(function () {
                            browserEvents.Enter.pauseUntil(browserEvents.KeyEvent.Pressed)
                            music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                            fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 7))
                            fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 1))
                            fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 7))
                        })
                    } else if (selectedIndex == 2) {
                        music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                        fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 7))
                        fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 7))
                        fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 6))
                        timer.background(function () {
                            browserEvents.Enter.pauseUntil(browserEvents.KeyEvent.Pressed)
                            music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                            fancyText.setColor(mainMenuStart, fancyText.twoToneColor(14, 7))
                            fancyText.setColor(mainMenuSettings, fancyText.twoToneColor(14, 7))
                            fancyText.setColor(mainMenuCredits, fancyText.twoToneColor(14, 1))
                        })
                    }
                })
            })
        })
    })
}
function Main_Menu_Start () {
	
}
let mainMenuCredits: fancyText.TextSprite = null
let mainMenuSettings: fancyText.TextSprite = null
let mainMenuStart: fancyText.TextSprite = null
let mainMenuTitle2: fancyText.TextSprite = null
let mainMenuTitle: fancyText.TextSprite = null
let mainMenu: Sprite = null
Main_Menu()
