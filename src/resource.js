
var res = {
    //sounds
    kSoundButtonPressed                         :       kDirSounds +   "btnTap.mp3",
    kSoundNewColor                              :       kDirSounds  +  "explodeE.mp3",
    kSoundMergeTile                             :       kDirSounds  +  "merge.mp3",
    kSoundShiftTiles                            :       kDirSounds  +  "shift.mp3",
    kSoundClapping                              :       kDirSounds  +  "clapping.wav",
    kSoundMoveEnded                             :       kDirSounds  +  "beep.mp3",

    //PLIST DATA FILES
    kChallengePlist                             :       "res/ChallengeList.plist",
    kColorListPlist                             :       "res/colourList.plist",
    kParticlePlist                              :       "res/particle.plist",
    kParticleColorPlist                         :       "res/particleColor.plist",
    kTileSplashPlist                            :       "res/tileSplash_1.plist",

    //Plist PngFiles'
    kCommonGraphicsSpritesheetPlist             :       kDirGameResources + "commonGraphics.plist",
    kCommonGraphicsSpritesheetPng               :       kDirGameResources + "commonGraphics.png",

    //GameResources
    kTutorial_1Png                              :       kDirGameResources + "Tutorial_1.png",
    kTutorial_2Png                              :       kDirGameResources + "Tutorial_2.png",
    kTutorial_3Png                              :       kDirGameResources + "Tutorial_3.png",
    kSplashPNG                                  :       kDirGameResources + "splash.png",
    kSpriteBackground                           :       kDirGameResources + "background.png",
    kGridBoundary                               :       kDirGameResources + "GridBoundary.png",
    //FONTS
    kFontArialTTF                               :       kDirFonts + "arial.ttf",
    kFontCarrosserieRegular                     :       kDirFonts + "fontCarrosserieRegular.fnt",
    kFontErieBlack                              :       kDirFonts + "fontErieBlack.fnt",
    kFontErieWhite                              :       kDirFonts + "fontErieWhite.fnt",
    kMarkerFeltTTF                              :       kDirFonts + "Marker Felt.ttf",
    kGameOverFont                               :       kDirFonts + "OpenSans-Regular.ttf",
    kGameFont                                   :       kDirFonts + "OpenSans-Semibold.ttf",


};

var g_resources = [];
for (var i in res) {
    g_resources.push(res[i]);
}
