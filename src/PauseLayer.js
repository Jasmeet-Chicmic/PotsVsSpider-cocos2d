/**
 * Created by vinod on 09/05/16.
 */
var PauseLayer = cc.Layer.extend({
    gameLayer  : null,
    hudLayer : null,
    
    init : function (gameLayer, hudLayer, pauseButtonPosition) {
        this._super();

        this.gameLayer = gameLayer;
        this.hudLayer  = hudLayer;

        var resumeBtn = new cc.MenuItemSprite(
            new cc.Sprite("#resumeBtn.png"),
            new cc.Sprite("#resumeBtn.png"),
            this.menuCallback, this);
        resumeBtn.setTag(kTagResume);
        resumeBtn.setAnchorPoint(cc.p(1, 1));
        resumeBtn.setPosition(pauseButtonPosition);
        resumeBtn.setScale(0.7);

        var resumeBtnMenu = new cc.Menu(resumeBtn);
        resumeBtnMenu.setPosition(cc.p(0, 0));
        // resumeBtnMenu.setPosition(cc.p(cc.winSize.width * 0.94, cc.winSize.height * 0.05));
        this.addChild(resumeBtnMenu,1000);


        return true;
    },
    onEnter : function () {
        this._super();
    },

    setTimeScale : function() {
           cc.director.getScheduler().setTimeScale(kTimeScaleForPause)
    },


    menuCallback : function(sender){
        cc.audioEngine.playEffect(res.pvs_button_Sound);
        var tag = sender.getTag();
        switch (tag) {
            case kTagMenu:
                cc.director.runScene(new MainMenuScene());
                break;

            case kTagRestart:{
                cc.director.getScheduler().setTimeScale(1.0);
                cc.director.getScheduler().resumeTarget(this.gameLayer);
                cc.director.runScene(new GameScene());
            }
            break;

            case kTagResume:

                this.hudLayer.removePauseLayer();
                break;

        }
    },
    
    onExit : function () {
        this._super();
    }

})