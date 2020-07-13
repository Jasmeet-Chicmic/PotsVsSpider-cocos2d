var res = {
    Splash_png                          :           "res/Background/splash.png",
    gameBlur_night                      :           "res/Background/gameBlur_night.png",
    gameBlur_day                        :           "res/Background/gameBlur_day.png",
    GameResource_plist                  :           "res/Plist/GameResource.plist",
    GameResource_png                    :           "res/Plist/GameResource.png",
    // PotResource_plist                   :           "res/Plist/GamePots.plist",
    // PotResource_png                     :           "res/Plist/GamePots.png",
    // SpiderBlast_Plist                   :           "res/Plist/SpiderBlast.plist",
    // SpiderBlast_Png                     :           "res/Plist/SpiderBlast.png",
    //
    // SpiderWalkAnimation_Plist           :           "res/Plist/SpiderWalkAnimation.plist",
    // SpiderWalkAnimation_Png             :           "res/Plist/SpiderWalkAnimation.png",

    NoOfSpiders                         :           "res/Plist/NoOfSpiders.plist",
    tutorial_1                          :           "res/Background/tut_1.png",
    tutorial_2                          :           "res/Background/tut_2.png",
    wall_night                          :           "res/Background/wall_night.png",
    wall                                :           "res/Background/wall.png",
    bg_night                            :           "res/Background/bg_night.png",
    bg                                  :           "res/Background/bg.png",

    pvs_Bonus_Sound                     :           "res/Sounds/pvs_Bonus.mp3",
    pvs_button_Sound                    :           "res/Sounds/pvs_button.mp3",
    pvs_GameMusic_Sound                 :           "res/Sounds/pvs_GameMusic.mp3",
    pvs_miss_Sound                      :           "res/Sounds/pvs_miss.mp3",
    pvs_potpurchase_Sound               :           "res/Sounds/pvs_potpurchase.mp3",
    pvs_spide_pot_collision_Sound       :           "res/Sounds/pvs_spide_pot_collision.mp3",
    pvs_tapPot_Sound                    :           "res/Sounds/pvs_tapPot.mp3",

};

var g_resources = [];
for (var i in res) {
    g_resources.push(res[i]);
}
