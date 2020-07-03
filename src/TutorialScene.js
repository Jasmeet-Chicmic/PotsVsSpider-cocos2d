
var TutorialLayer = cc.Layer.extend({
    winSize : null,
    count : 0,
    goBackToMainMenu: null,
    touchBeganPoint: null,
    touchEndPoint: null,
    listener : null,
    countBack : null,
    ctor:function() {

    // Rest of file...
         this._super();
        cc.associateWithNative( this, cc.LayerColor );
    },

    onEnter : function(){
        this._super();

    },

    init:function () {
        this._super();
        var appLaunchFirst = localStorage.getItem(kkeyAppLaunch);
        if (appLaunchFirst == null){
            localStorage.setItem(kkeyAppLaunch,true);
        }

        this.winSize = cc.director.getVisibleSize();

        var backgroundImage = new cc.Sprite(res.kSpriteBackground);
        backgroundImage.setPosition(cc.p(this.winSize .width * 0.5, this.winSize .height * 0.5));
        backgroundImage.setScale(this.winSize.width / backgroundImage.getContentSize().width);
        backgroundImage.setColor(cc.color(Utility.getRedColor(),Utility.getGreenColor(),Utility.getBlueColor()));
        this.addChild(backgroundImage);

        this.count = 1;
        this.countBack = 3;
        this.tutorialImage = new cc.Sprite(res.kTutorial_1Png);
        this.tutorialImage.setScale(this.winSize.width * 0.85 / this.tutorialImage.getContentSize().width);
        this.tutorialImage .setPosition(cc.p(this.winSize .width * 0.5, this.winSize .height * 0.5));
        this.tutorialImage .setTag(999);
        this.addChild( this.tutorialImage );

        this.addTouchEvents();
        this.addkeyBoardEvents();
    },



    moveLeft : function () {
    this.count--;
    if(this.count < 0){
        this.count = 0;
    }

    if(this.count == 0){

        if(this.listener){
            cc.eventManager.removeListener(this.listener);
        }

        cc.director.runScene(new CMMainMenuScene());
        return;

    }

    var imageName = kDirGameResources +"Tutorial_" + this.count + ".png";
    var nextTexture = new cc.Sprite(imageName);
    this.tutorialImage.setTexture(nextTexture.getTexture());


},

moveRight:function() {
    this.count++;
    if(this.count > 4){
        this.count = 4;
    }

    if(this.count == 4){
        if(this.listener){
            cc.eventManager.removeListener(this.listener);
        }


        if (this.goBackToMainMenu) {
            cc.director.runScene(new CMMainMenuScene());
        } else {
            cc.director.runScene(new GameScene());
        }

        return;
    }

    var imageName = kDirGameResources + "Tutorial_" + this.count + ".png";
    var nextTexture = new cc.Sprite(imageName);
    this.tutorialImage.setTexture(nextTexture.getTexture());

},

    addTouchEvents:function(){

        var target =  this;
        this.listener  = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches:false,

            onTouchBegan:function (touch, event) {
                target.touchBeganPoint = touch.getLocationInView()
                return true;
            },

            onTouchMoved: function (touch, event) {


            },
            onTouchEnded: function (touch, event) {
                target.touchEndPoint = touch.getLocationInView();
                var  touchDiff = cc.p(target.touchEndPoint.x -  target.touchBeganPoint.x ,target.touchEndPoint.y -  target.touchBeganPoint.y);
                var  touchDiffToCheck = touchDiff;
                if (touchDiffToCheck.x <= 0) {
                    target.moveRight();
                } else {
                    target.moveLeft();
                }
            },
        },this);

        cc.eventManager.addListener(this.listener, 1);
    },

    addkeyBoardEvents : function(){
        var target = this;
        if( 'keyboard' in cc.sys.capabilities ) {
            cc.eventManager.addListener({
                    event: cc.EventListener.KEYBOARD,
                    onKeyPressed:function(key, event) {
                        switch(key) {
                            case keyArrowLeft:
                                target.moveLeft();
                                break;
                            case keyArrowRight:
                                target.moveRight();
                                break;
                            case keyArrowUp:
                                target.moveRight();
                                break;
                            case keyArrowDown:
                                target.moveLeft();
                                break;
                        }
                    },


            }, this);
        }
    },





    onExit : function(){

        this._super();
    }


});


TutorialScene  = cc.Scene.extend( {
    ctor : function(returnToMenu){

        this._super();
        var layer = new TutorialLayer();
        if (returnToMenu) {
            layer.goBackToMainMenu = true;
        } else {
            layer.goBackToMainMenu = false;
        }
        this.addChild(layer);
        layer.init();
    },



});
