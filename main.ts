function Main_Menu_Credits () {
    scene.setBackgroundColor(0)
    scene.setBackgroundImage(assets.image`menu_credits_background`)
    mainMenuCredits_ = miniMenu.createMenu(
    miniMenu.createMenuItem(""),
    miniMenu.createMenuItem(""),
    miniMenu.createMenuItem("")
    )
    mainMenuCredits_.setPosition(14, 40)
    miniMenu.setDimensions(mainMenuCredits_, 1, 1)
    miniMenu.setTitle(mainMenuCredits_, "")
    miniMenu.setFrame(mainMenuCredits_, img`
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
    miniMenu.setStyleProperty(mainMenuCredits_, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, scene.backgroundColor())
}
function Main_Menu () {
    scene.setBackgroundColor(0)
    scene.setBackgroundImage(assets.image`menu_background`)
    mainMenu_ = miniMenu.createMenu(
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
    mainMenu_.setPosition(14, 40)
    miniMenu.setDimensions(mainMenu_, 1, 1)
    miniMenu.setTitle(mainMenu_, "")
    miniMenu.setFrame(mainMenu_, img`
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
    miniMenu.setStyleProperty(mainMenu_, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, scene.backgroundColor())
    mainMenuTitle = fancyText.create("Terra Tower Defense", 0, 7, fancyText.geometric_sans_7)
    mainMenuTitle2 = fancyText.create("Terra Tower Defense", 0, 14, fancyText.geometric_sans_6)
    mainMenuTitle.setPosition(81, 16)
    mainMenuTitle2.setPosition(81, 16)
    fancyText.animateAtSpeed(mainMenuTitle, fancyText.TextSpeed.Fast, fancyText.AnimationPlayMode.InBackground)
    fancyText.setAnimationSound(mainMenuTitle, music.createSoundEffect(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear))
    fancyText.animateAtSpeed(mainMenuTitle2, fancyText.TextSpeed.Fast, fancyText.AnimationPlayMode.InBackground)
    fancyText.setAnimationSound(mainMenuTitle2, music.createSoundEffect(WaveShape.Sine, 5000, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear))
    timer.after(1600, function () {
        music.play(pianoRoll.createSong(hex`00780004080300`), music.PlaybackMode.InBackground)
        mainMenuStart = fancyText.create("Start", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
        mainMenuStart.setPosition(81, 41)
        timer.after(250, function () {
            music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
            mainMenuSettings = fancyText.create("Settings", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
            mainMenuSettings.setPosition(81, 65)
            timer.after(250, function () {
                music.play(pianoRoll.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
                mainMenuCredits = fancyText.create("Credits", 0, fancyText.twoToneColor(14, 7), fancyText.outline_two_tone_12)
                mainMenuCredits.setPosition(81, 89)
                miniMenu.onSelectionChanged(mainMenu_, function (selection, selectedIndex) {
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
                            miniMenu.setButtonEventsEnabled(mainMenu_, false)
                            pause(200)
                            miniMenu.close(mainMenu_)
                            sprites.destroy(mainMenuStart)
                            sprites.destroy(mainMenuSettings)
                            sprites.destroy(mainMenuCredits)
                            sprites.destroy(mainMenuTitle)
                            sprites.destroy(mainMenuTitle2)
                            Main_Menu_Start()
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
                            miniMenu.setButtonEventsEnabled(mainMenu_, false)
                            pause(200)
                            miniMenu.close(mainMenu_)
                            sprites.destroy(mainMenuStart)
                            sprites.destroy(mainMenuSettings)
                            sprites.destroy(mainMenuCredits)
                            sprites.destroy(mainMenuTitle)
                            sprites.destroy(mainMenuTitle2)
                            Main_Menu_Settings()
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
                            miniMenu.setButtonEventsEnabled(mainMenu_, false)
                            pause(200)
                            miniMenu.close(mainMenu_)
                            sprites.destroy(mainMenuStart)
                            sprites.destroy(mainMenuSettings)
                            sprites.destroy(mainMenuCredits)
                            sprites.destroy(mainMenuTitle)
                            sprites.destroy(mainMenuTitle2)
                            Main_Menu_Credits()
                        })
                    }
                })
            })
        })
    })
}
function Main_Menu_Settings () {
    scene.setBackgroundColor(0)
    scene.setBackgroundImage(assets.image`menu_settings_background`)
    mainMenuSettings_ = miniMenu.createMenu(
    miniMenu.createMenuItem(""),
    miniMenu.createMenuItem("")
    )
    mainMenuSettings_.setPosition(14, 40)
    miniMenu.setDimensions(mainMenuSettings_, 1, 1)
    miniMenu.setTitle(mainMenuSettings_, "")
    miniMenu.setFrame(mainMenuSettings_, img`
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
    miniMenu.setStyleProperty(mainMenuSettings_, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, scene.backgroundColor())
}
function Main_Menu_Start () {
    scene.setBackgroundColor(0)
    scene.setBackgroundImage(assets.image`menu_start_background`)
    mainMenuStart_ = miniMenu.createMenu(
    miniMenu.createMenuItem(""),
    miniMenu.createMenuItem("")
    )
    mainMenuStart_.setPosition(14, 40)
    miniMenu.setDimensions(mainMenuStart_, 1, 1)
    miniMenu.setTitle(mainMenuStart_, "")
    miniMenu.setFrame(mainMenuStart_, img`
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
    miniMenu.setStyleProperty(mainMenuStart_, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, scene.backgroundColor())
}
let mainMenuStart_: Sprite = null
let mainMenuSettings_: Sprite = null
let mainMenuCredits: fancyText.TextSprite = null
let mainMenuSettings: fancyText.TextSprite = null
let mainMenuStart: fancyText.TextSprite = null
let mainMenuTitle2: fancyText.TextSprite = null
let mainMenuTitle: fancyText.TextSprite = null
let mainMenu_: Sprite = null
let mainMenuCredits_: Sprite = null
Main_Menu()
