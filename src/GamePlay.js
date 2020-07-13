/**
 * Created by vinod on 06/05/16.
 */


var b2Vec2 = Box2D.Common.Math.b2Vec2;
var b2AABB = Box2D.Collision.b2AABB;
var b2BodyDef = Box2D.Dynamics.b2BodyDef;
var b2Body = Box2D.Dynamics.b2Body;
var b2FixtureDef = Box2D.Dynamics.b2FixtureDef;
var b2EdgeShape = Box2D.Collision.Shapes.b2EdgeShape;
var b2Fixture = Box2D.Dynamics.b2Fixture;
var b2World = Box2D.Dynamics.b2World;
var b2PolygonShape = Box2D.Collision.Shapes.b2PolygonShape;
var b2DebugDraw = Box2D.Dynamics.b2DebugDraw;
var b2CircleShape = Box2D.Collision.Shapes.b2CircleShape;
var b2ContactListener = Box2D.Dynamics.b2ContactListener;
var b2WorldManifold = Box2D.Collision.b2WorldManifold;


var     gameLayerRef;
var GameLayer = cc.Layer.extend({

    Ispot : null,
    Ispot1 : null,
    Ispot2 : null,
    Ispot3 : null,
    Ispot4 : null,
    Ispot5 : null,
    IsTapSoundPause : null,
    IsSpiderRemovedWithPot : null,
    IsSpiderRescheduled : null,
    isGameOver : false,
    score : null,
    countSpider : null,
    spiderKilled : null,
    countPotMovementDown : null,
    CurrentPositionOfCharacter : null,
    maxCountSpider : null,
    bgWall   : null,
    heightOfPots : null,
    spiderArray : null,
    virtualSpiderArray : null,
    fallingPots : null,
    potsDictionary : [],
    Speed : null,
    windowDictionary : null,
    windowShedDictionary : null,
    holeDictionary : null,
    winSize : null,
    holeBackDictionary : null,
    hudLayer : null,
    IsTapSoundPause : false,
    world : null,
    pattern1Unlocked : false,
    pattern4Unlocked : false,
    pattern3Unlocked : false,
    pattern2Unlocked : false,
    deltaTime : null,
    touchLocationBegan : null,


    init : function () {
        this._super();
        this.winSize = cc.winSize;

        if (CMUtility.getSoundValue) {
            cc.audioEngine.resumeMusic();
        }
        jioGamesSDK.cacheAd(kJioAdsInterestialID, kGamePackage);
        this.potsDictionary = new Array();
        this.windowDictionary = new Array();
        this.windowShedDictionary = new Array();
        this.holeDictionary = new Array();
        this.holeBackDictionary = new Array();

        this.Ispot =false;
        this.Ispot1 = false;
        this.Ispot2 = false;
        this.Ispot3 = false;
        this.Ispot4 = false;
        this.Ispot5 = false;
        this.IsTapSoundPause = false;
        this.IsSpiderRemovedWithPot = false;
        this.IsSpiderRescheduled = false;
        this.isGameOver = false;
        this.score =0;
        this.countSpider =0;
        this.spiderKilled = 0;
        this.countPotMovementDown = 1;
        this.CurrentPositionOfCharacter = 0;


        if(CMUtility.getGameMode()){
            this.maxCountSpider = 5;    // for easy mode
        }else{
            this.maxCountSpider = 0;    // for hard mode
        }

        var bg;
        if(CMUtility.getNightModeOn()){
            bg = new cc.Sprite(res.bg_night);
            bg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5));
            this.addChild(bg);
        }else{
            bg = new cc.Sprite(res.bg);
            bg.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.5));
            this.addChild(bg);
        }
        // if (cc.sys.isMobile)
        bg.setScale(this.getContentSize().height / bg.getContentSize().height);
        // else
        //     bg.setScale(this.getContentSize().width / bg.getContentSize().width);


        if(CMUtility.getNightModeOn()){
            this.bgWall = new cc.Sprite(res.wall_night);
        }else{
            this.bgWall = new cc.Sprite(res.wall);
        }
        this.bgWall.setPosition(cc.p(this.winSize.width * 0.5, this.winSize.height * 0.4));

        if (cc.sys.isMobile)
            this.bgWall.setScale(this.getContentSize().height * 0.8 / this.bgWall.getContentSize().height);
        else
            this.bgWall.setScale(this.getContentSize().width / this.bgWall.getContentSize().width);
        this.addChild(this.bgWall);

        this.heightOfPots = this.bgWall.getPositionY() + this.bgWall.getContentSize().height * 0.485 * this.bgWall.getScale();
        this.spiderArray = new Array();
        this.virtualSpiderArray = new Array();

        this.fallingPots = new Array();

        //logic for adding Pots
        var equalFactor = this.winSize.width / kNoOfPots;
        for (var index = 0 ; index < kNoOfPots ; index++) {
            var potName;
            var currentPotValue = parseInt(localStorage.getItem(kKeyCurrentPot)) || 0;

            if(currentPotValue == 0){
                potName = "pot_"+1+".png";
            }else{
                potName = "pot_"+currentPotValue+".png";
            }

            var potSprite = new cc.Sprite("#"+potName);
            potSprite.setAnchorPoint(cc.p(0.5,0));
            potSprite.setPosition(cc.p(equalFactor - (equalFactor / 2) + (index * equalFactor), this.heightOfPots));
            this.potsDictionary[index] = potSprite;
        }

        for (var index = 0 ; index < kNoOfPots ; index++) {
            var potSprite = this.potsDictionary[index];
            this.addChild(potSprite,10);
        }
        var potSpriteDummy = this.potsDictionary[0];
        this.Speed = potSpriteDummy.getPositionY() / 2;

        for (var index = 0 ; index < kNoOfPots ; index++) {

            var potSprite = this.potsDictionary[index];
            var window;
            var windowShed;
            if(CMUtility.getNightModeOn()){
                window = new cc.Sprite("#night_Window.png");
                windowShed = new cc.Sprite("#night_Window_Shed.png");
            }else{
                window = new cc.Sprite("#day_Window.png");
                windowShed = new cc.Sprite("#day_Window_Shed.png");
            }
            window.setAnchorPoint(cc.p(0.5, 1));
            window.setPosition(cc.p(potSprite.getPositionX(), potSprite.getPositionY() - potSprite.getContentSize().height * 0.1));
            this.windowDictionary[index] = window;
            this.addChild(window,9);

            windowShed.setAnchorPoint(cc.p(0.5, 1));
            windowShed.setPosition(cc.p(potSprite.getPositionX(), potSprite.getPositionY()));
            this.windowShedDictionary[index] = windowShed;
            this.addChild(windowShed,100);
        }

        var roadSprite = new cc.Sprite("#road.png");
        roadSprite.setScale(this.winSize.width / roadSprite.getContentSize().width);
        roadSprite.setPosition(cc.p(this.winSize.width * 0.5, 0));
        roadSprite.setAnchorPoint(cc.p(0.5, 0));
        this.addChild(roadSprite,9);

        var hole_Cap1 = new cc.Sprite("#hole_Cap.png");
        hole_Cap1.setPosition(cc.p(this.winSize.width * 0.27, this.winSize.height * 0.02));
        this.addChild(hole_Cap1,9);

        var hole_Cap2 = new cc.Sprite("#hole_Cap.png");
        hole_Cap2.setPosition(cc.p(this.winSize.width * 0.75, this.winSize.height * 0.02));
        this.addChild(hole_Cap2,9);

        var equalFactorFrontHoles = this.winSize.width / kNoOfHoles;

        for (var index = 0 ; index < kNoOfHoles ; index++) {
            var holeSprite = new cc.Sprite("#Front_Hole.png");
            holeSprite.setPosition(cc.p(equalFactorFrontHoles - (equalFactorFrontHoles / 1.5) + (index * equalFactorFrontHoles), holeSprite.getContentSize().height * 0.3));
            this.holeDictionary[index] = holeSprite;
        }

        for (var  index = 0 ; index < kNoOfHoles ; index++) {
            var holeSprite = this.holeDictionary[index];
            this.addChild(holeSprite,11);
        }

        var equalFactorBackHoles = this.winSize.width / kNoOfHoles;
        for (var index = 0 ; index < kNoOfHoles ; index++) {
            var holeBackSprite = new cc.Sprite("#Front_Back_Hole.png");
            holeBackSprite.setPosition(cc.p(equalFactorBackHoles - (equalFactorBackHoles / 1.5) + (index * equalFactorBackHoles), holeBackSprite.getContentSize().height * 0.3));
            this.holeBackDictionary[index] = holeBackSprite;
        }

        for (var index = 0 ; index < kNoOfHoles ; index++) {
            var holeBackSprite = this.holeBackDictionary[index];
            this.addChild(holeBackSprite,9);
        }

        this.initPhysics();
        // this.box2dDebugDraw(this.world);
        //
        // // var canvas = document.getElementById('box2d');
        // var canvas = document.getElementById('gameCanvas');
        //
        // canvas_width_m = canvas.offsetWidth / 32;
        // canvas_height_m = canvas.offsetHeight / 32;
        //
        // this.createBox(canvas_width_m/2, 0.5, canvas_width_m/2, 0.5, b2Body.b2_staticBody);
        //
        // this.createBox(canvas_width_m/2, 0.5, canvas_width_m/2, canvas_height_m - 0.5, b2Body.b2_staticBody);
        // this.createBox(0.5, canvas_height_m, 0.5, canvas_height_m/2, b2Body.b2_staticBody);
        // this.createBox(0.5, canvas_height_m, canvas_width_m-0.5,canvas_height_m/2 ,b2Body.b2_staticBody);
        //

        gameLayerRef = this;
        this.addHudLayer();
        this.addContactListenerClass();
        this.addTouchEvents();

        //
        var platFormBody = new DE_Obstacle();
        platFormBody.create(this, cc.p(this.winSize.width * 0.0, - this.winSize.height * 0.1), kTagPlatForm, 0);

        this.scheduleSpider(1);
        this.scheduleUpdate();
        return true;
    },
    scheduleSpider : function (interval) {
        this.schedule(this.addSpiderRandomly, interval, Math.DURATION_INFINITY, 0, "addSpiderRandomly");
    },

    addSpiderRandomly : function () {
        if(!this.isGameOver)
            this.addSpider();
    },

    addSpider : function () {
        var randomHole;
        randomHole = CMUtility.randomIntBetween(0, kNoOfHoles);
        var randomType;

        if(this.pattern4Unlocked){
            randomType = CMUtility.randomIntBetween(1, 5);
        }else if(this.pattern3Unlocked){
            randomType = CMUtility.randomIntBetween(1, 4);
        }else if(this.pattern2Unlocked){
            randomType = CMUtility.randomIntBetween(1, 3);
        }else{
            randomType = 1;
        }

        var holeSprite = this.holeDictionary[randomHole];
        var spider = new DE_Obstacle();
        spider.create(this,cc.p(holeSprite.getPositionX(), holeSprite.getPositionY()), kTagSpider, randomType);

        var ud = spider.body.GetUserData();
        var spiderToSelect = CMUtility.randomIntBetween(1,8);
        ud.setTag(randomType);

        var virtualSpider = new cc.Sprite("#up_"+randomType+"_1.png");
        virtualSpider.setPosition(cc.p(holeSprite.getPositionX(), holeSprite.getPositionY()));
        this.addChild(virtualSpider);

        var dataArray = [];
        dataArray[0] = randomType;
        dataArray[1] = spider;
        dataArray[2] = virtualSpider;
        // randomType,spider,virtualSpider
        this.runUpAnimation(null,dataArray);


        this.spiderArray.push(spider);
        this.virtualSpiderArray.push(virtualSpider);
        virtualSpider.setVisible(false);

        var samplePot = this.potsDictionary[0];
        var samplePotLast = this.potsDictionary[kNoOfPots-1];
        var initialDelay = 0.4;
        var kNormalDelay;

        kNormalDelay = samplePot.getPositionY() / this.Speed;

        var kZigZagDelay = kNormalDelay / 6;
        var DelayInMovngOutFromHole = 0.5;
        var laneMoveDelay = 2;

        var random = CMUtility.randomIntBetween(0, kNoOfPots);
        var potSprite = this.potsDictionary[random];
        virtualSpider.runAction(new cc.Sequence(new cc.MoveTo(initialDelay, cc.p(virtualSpider.getPositionX(), virtualSpider.getContentSize().height * 0.6))));

        dataArray[0] = randomType;
        dataArray[1] = spider;
        dataArray[2] = virtualSpider;
        virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(initialDelay), new cc.CallFunc(this.runSideAnimation,this, dataArray)));

        var distance = cc.pLength(cc.pSub(cc.p(virtualSpider.getPositionX(), virtualSpider.getContentSize().height * 0.6), cc.p(potSprite.getPositionX(), virtualSpider.getContentSize().height * 1.5)));

        if(distance > (this.winSize.width * 0.5)){
            DelayInMovngOutFromHole = 1;
        }
        else if(distance < (this.winSize.width * 0.5) && distance > (this.winSize.width * 0.45)){
            DelayInMovngOutFromHole = 0.9;
        }
        else if(distance < (this.winSize.width * 0.45) && distance > (this.winSize.width * 0.4)){
            DelayInMovngOutFromHole = 0.8;
        }
        else if(distance < (this.winSize.width * 0.4) && distance > (this.winSize.width * 0.35)){
            DelayInMovngOutFromHole = 0.7;
        }
        else if(distance < (this.winSize.width * 0.35) && distance > (this.winSize.width * 0.3)){
            DelayInMovngOutFromHole = 0.6;
        }
        else if(distance < (this.winSize.width * 0.3) && distance > (this.winSize.width * 0.25)){
            DelayInMovngOutFromHole = 0.5;
        }
        else if(distance < (this.winSize.width * 0.25) && distance > (this.winSize.width * 0.2)){
            DelayInMovngOutFromHole = 0.4;
        }
        else if(distance <  (this.winSize.width * 0.2) && distance > (this.winSize.width * 0.15)){
            DelayInMovngOutFromHole = 0.3;
        }
        else if(distance < (this.winSize.width * 0.15) && distance > (this.winSize.width * 0.1)){
            DelayInMovngOutFromHole = 0.2;
        }
        else if(distance < (this.winSize.width * 0.1) && distance > (this.winSize.width * 0.05)){
            DelayInMovngOutFromHole = 0.1;
        }else{
            DelayInMovngOutFromHole = 0.0;
        }


        var isFlipped;

        var randomHoleTemp = CMUtility.randomIntBetween(0,2);

        var DelayInMovngOutFromHoleTemp = 0.5;

        if (randomType == 3) {

            var potSpriteTemp;

            if(randomHoleTemp == 0){
                potSpriteTemp = this.potsDictionary[0];
            }else{
                potSpriteTemp = this.potsDictionary[kNoOfPots - 1];
            }



            var distance = cc.pLength(cc.pSub(cc.p(virtualSpider.getPositionX(), virtualSpider.getContentSize().height * 0.6), cc.p(potSpriteTemp.getPositionX(), virtualSpider.getContentSize().height * 1.5)));

            if(distance > (this.winSize.width * 0.5)){
                DelayInMovngOutFromHole = 1;
            }
            else if(distance < (this.winSize.width * 0.5) && distance > (this.winSize.width * 0.45)){
                DelayInMovngOutFromHole = 0.9;
            }
            else if(distance < (this.winSize.width * 0.45) && distance > (this.winSize.width * 0.4)){
                DelayInMovngOutFromHole = 0.8;
            }
            else if(distance < (this.winSize.width * 0.4) && distance > (this.winSize.width * 0.35)){
                DelayInMovngOutFromHole = 0.7;
            }
            else if(distance < (this.winSize.width * 0.35) && distance > (this.winSize.width * 0.3)){
                DelayInMovngOutFromHole = 0.6;
            }
            else if(distance < (this.winSize.width * 0.3) && distance > (this.winSize.width * 0.25)){
                DelayInMovngOutFromHole = 0.5;
            }
            else if(distance < (this.winSize.width * 0.25) && distance > (this.winSize.width * 0.2)){
                DelayInMovngOutFromHole = 0.4;
            }
            else if(distance <  (this.winSize.width * 0.2) && distance > (this.winSize.width * 0.15)){
                DelayInMovngOutFromHole = 0.3;
            }
            else if(distance < (this.winSize.width * 0.15) && distance > (this.winSize.width * 0.1)){
                DelayInMovngOutFromHole = 0.2;
            }
            else if(distance < (this.winSize.width * 0.1) && distance > (this.winSize.width * 0.05)){
                DelayInMovngOutFromHole = 0.1;
            }else{
                DelayInMovngOutFromHole = 0.0;
            }

            if(potSpriteTemp.getPositionX() > virtualSpider.getPositionX()){
                isFlipped = false;
            }else{
                isFlipped = true;
            }
            dataArray[0] = ud;
            dataArray[1] = isFlipped;
            virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(initialDelay), new cc.CallFunc(this.spiderFlipped, this, dataArray), new cc.MoveTo(DelayInMovngOutFromHoleTemp, cc.p(potSpriteTemp.getPositionX(), virtualSpider.getContentSize().height * 0.6))));
        }else{
            if(potSprite.getPositionX() > virtualSpider.getPositionX()){
                isFlipped = false;
            }else{
                isFlipped = true;
            }
            dataArray[0] = ud;
            dataArray[1] = isFlipped;

            virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(initialDelay), new cc.CallFunc(this.spiderFlipped, this, dataArray), new cc.MoveTo(DelayInMovngOutFromHole,cc.p(potSprite.getPositionX(),virtualSpider.getContentSize().height *0.6))));
        }

        if (randomType==3) {
            dataArray[0] = randomType;
            dataArray[1] = spider;
            dataArray[2] = virtualSpider;
            virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(initialDelay + DelayInMovngOutFromHoleTemp), new cc.CallFunc(this.runUpAnimation, this, dataArray)));
        }else{
            dataArray[0] = randomType;
            dataArray[1] = spider;
            dataArray[2] = virtualSpider;
            virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(initialDelay + DelayInMovngOutFromHole), new cc.CallFunc(this.runUpAnimation, this, dataArray)));
        }

        var DelayBeforeActualMovement = DelayInMovngOutFromHole + initialDelay;

        if (randomType == 3) {
            DelayBeforeActualMovement = DelayInMovngOutFromHoleTemp + initialDelay;
        }

        var zigZagMovement = 1;
        if (random == kNoOfPots - 1) {
            zigZagMovement = -1;
        }

        if (randomType==2) {
            kNormalDelay = kNormalDelay * 3;
        }

        if (randomType==3) {
            kZigZagDelay = kZigZagDelay * 3;
        }

        if (randomType == 4) {
            randomType = CMUtility.randomIntBetween(1, 4);
        }

        switch (randomType) {
            case 1:{

                virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(DelayBeforeActualMovement), new cc.MoveBy(kNormalDelay,cc.p(0,samplePot.getPositionY()))));
            }break;

            case 2:{

                virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(DelayBeforeActualMovement),
                    new cc.MoveBy(kZigZagDelay,cc.p(virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6)),
                    new cc.MoveBy(kZigZagDelay,cc.p(-virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6)),
                    new cc.MoveBy(kZigZagDelay,cc.p(virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6)),
                    new cc.MoveBy(kZigZagDelay,cc.p(-virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6)),
                    new cc.MoveBy(kZigZagDelay,cc.p(virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6)),
                    new cc.MoveBy(kZigZagDelay,cc.p(-virtualSpider.getContentSize().width * zigZagMovement, samplePot.getPositionY()/6))));

                ud.runAction(new cc.Sequence(new cc.DelayTime(DelayBeforeActualMovement), new cc.RotateTo(0,10), new cc.DelayTime(kZigZagDelay),
                    new cc.RotateTo(0,-10),new cc.DelayTime(kZigZagDelay),
                    new cc.RotateTo(0,10), new cc.DelayTime(kZigZagDelay),
                    new cc.RotateTo(0,-10), new cc.DelayTime(kZigZagDelay),
                    new cc.RotateTo(0,10), new cc.DelayTime(kZigZagDelay),
                    new cc.RotateTo, new cc.DelayTime(kZigZagDelay)));

            }

                break;

            case 3:{
                var potSpriteTemp;
                if(randomHoleTemp != 0){
                    potSpriteTemp = this.potsDictionary[0];
                }else{
                    potSpriteTemp = this.potsDictionary[kNoOfPots - 1];
                }

                var postionFactor = potSpriteTemp.getContentSize().height * 0.5;
                var angle = CMUtility.angleBetween(virtualSpider.getPosition(),potSprite.getPosition());
                virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(DelayBeforeActualMovement), new cc.RotateTo(0,angle), new cc.MoveTo(kNormalDelay,cc.p(potSpriteTemp.getPositionX(), potSpriteTemp.getPositionY() - postionFactor))));


            }  break;

            default:{
                virtualSpider.runAction(new cc.Sequence(new cc.DelayTime(DelayBeforeActualMovement), new cc.MoveBy(kNormalDelay,cc.p(0, samplePot.getPositionY()))));

            }
                break;
        }
    },

    initPhysics : function () {
        var gravity = new b2Vec2(0, -50);
        this.world = new b2World(gravity);
    },
    box2dDebugDraw : function (w) {
        // if(w !== null) {
        //     var debugDraw = new b2DebugDraw();
        //     //debugDraw.SetSprite(cc._renderContext);
        //     debugDraw.SetSprite(document.getElementById("gameCanvas").getContext("2d"));
        //     debugDraw.SetDrawScale(32); // Set draw scale
        //     debugDraw.SetFillAlpha(0.3);
        //     debugDraw.SetLineThickness(1.0);
        //     debugDraw.SetFlags(b2DebugDraw.e_shapeBit | b2DebugDraw.e_jointBit);
        //
        //     // set debug draw to the world
        //     w.SetDebugDraw(debugDraw);
        // }
    },

    runUpAnimation : function(sender, dataArray){
        var frame = dataArray[0];
        var spider = dataArray[1];


        var spiderFrameArray = [];
        spiderFrameArray = CMUtility.getFrameArray("up_"+frame+"_", 1, 4);
        var animation = new cc.Animation(spiderFrameArray, 0.01);
        var animate = new cc.Animate(animation);
        var repeat = new cc.RepeatForever(animate);
        repeat.setTag(1234);

        cc.log("Body data is"+ spider+ "body"  +spider.body);


        var ud = spider.body.GetUserData();
        if (ud.readyForDeletion) {
            return;
        }else {
            ud.stopAllActions();
            ud.runAction(repeat)
        }
    },
    createBox : function (w, h, x, y, type){
        // Create the fixture definition
        var fixDef = new b2FixtureDef;

        fixDef.density = 1.0;	// Set the density
        fixDef.friction = 1.0;	// Set the friction
        fixDef.restitution = 0.1;	// Set the restitution - bounciness

        // Define the shape of the fixture
        fixDef.shape = new b2PolygonShape;
        fixDef.shape.SetAsBox(
            w // input should be half the width
            , h // input should be half the height
        );

        // Create the body definition
        var bodyDef = new b2BodyDef;
        bodyDef.type = type;

        // Set the position of the body
        bodyDef.position.x = x;
        bodyDef.position.y = y;

        // Damping reduces the velocity of bodies in the world,
        // like simulating moving through air.
        // This is important to make the chain eventually stop
        // moving.
        bodyDef.linearDamping = 0.1;
        bodyDef.angularDamping = 0.2;

        // Create the body in the box2d world
        var b = this.world.CreateBody(bodyDef);
        b.CreateFixture(fixDef);


        return b;
    },

    spiderFlipped : function(sender, dataArray) {
        // var userData = dataArray[0];
        // var isFlipped = dataArray[1];
        // cc.log("userData Value"+userData);
        // userData.setFlippedX(isFlipped);
    },


    runSideAnimation : function (sender, dataArray) {

        var frame = dataArray[0];
        var spider = dataArray[1];


        var spiderFrameArray = [];
        spiderFrameArray = CMUtility.getFrameArray("side_"+frame+"_", 1, 4);
        var animation = new cc.Animation(spiderFrameArray, 0.01);
        var animate = new cc.Animate(animation);
        var repeat = new cc.RepeatForever(animate);
        repeat.setTag(1234);

        var ud = spider.body.GetUserData();
        if (ud.readyForDeletion) {
            return;
        }else {
            ud.stopAllActions();
            ud.runAction(repeat)
        }
    },

    update : function (dt) {

        this.deltaTime = dt;
        var velocityIterations = 8;
        var positionIterations = 8;

        this.world.Step( 1/60, velocityIterations, positionIterations);

        for(var body = this.world.GetBodyList(); body; body = body.GetNext()) {
            if (body.GetUserData() !=  null) {
                var sprite = body.GetUserData();
                sprite.setPosition(cc.p(body.GetPosition().x * 32, body.GetPosition().y * 32));
                // body.SetTransform(new b2Vec2(0, 0),  cc.degreesToRadians(sprite.getRotation()))
                body.SetPositionAndAngle(new b2Vec2(body.GetPosition().x,body.GetPosition().y), cc.degreesToRadians(sprite.getRotation()));
                // body.ApplyForce(b2Vec2(0, 1000), b2Vec2(0,0));

                if (sprite.readyForDeletion == true) {
                    this.world.DestroyBody(body);
                    sprite.removeFromParent(true);
                }

            }
        }


        //Move And Flow
        for(var index = 0; index < this.spiderArray.length ; index ++){
            var spider = this.spiderArray[index];
            var virtualSpider = this.virtualSpiderArray[index];



            spider.body.SetPositionAndAngle(new b2Vec2(virtualSpider.getPositionX() / PTM_RATIO, virtualSpider.getPositionY() / PTM_RATIO), cc.degreesToRadians(0));

            // spider.body.SetTransform(new b2Vec2(virtualSpider.getPositionX() / PTM_RATIO, virtualSpider.getPositionY() / PTM_RATIO), 0);
        }

        if(!this.pattern1Unlocked && this.score >= 0){
            this.pattern1Unlocked = true;
        }

        if(!this.pattern2Unlocked && this.score >=10){
            this.pattern2Unlocked = true;
        }

        if(!this.pattern3Unlocked && this.score >= 20){
            this.pattern3Unlocked = true;
        }
        if(!this.pattern4Unlocked && this.score >= 30){
            this.pattern4Unlocked = true;
        }


        for (var index = 0 ; index < kNoOfPots ; index++) {
            var potSprite = this.potsDictionary[index];

            for(var newIndex = 0; newIndex < this.spiderArray.length; newIndex ++){
                var spider = this.spiderArray[newIndex];
                var virtualSpider = this.virtualSpiderArray[newIndex];

                var potRect = cc.rect(potSprite.getPositionX()- potSprite.getContentSize().width / 2, potSprite.getPositionY() - potSprite.getContentSize().height * 0.72, potSprite.getContentSize().width, potSprite.getContentSize().height * 1);

                if(cc.rectIntersectsRect(virtualSpider.getBoundingBox(), potRect)){
                    if (this.maxCountSpider != 0)
                        this.countSpider++;

                    this.removeSpider(spider);
                }
            }
        }
        this.world.ClearForces();
        this.world.DrawDebugData();
    },


    removeSpider : function (spider) {

        for(var index = 0 ; index < this.spiderArray.length ; index ++){
            var spiderInArray = this.spiderArray[index];
            var virtualSpider = this.virtualSpiderArray[index];

            if (spider == spiderInArray){

                var ud = spiderInArray.body.GetUserData();
                virtualSpider.stopAllActions();
                this.virtualSpiderArray.splice(index,1);
                virtualSpider.removeFromParent(true);

                this.spiderArray.splice(index,1);

                ud.readyForDeletion = true;

                if(this.isGameOver)
                    return;


                if (!this.IsSpiderRemovedWithPot && this.countSpider == this.maxCountSpider) {
                    cc.log("countSpider" + this.countSpider + "maxCountSpider"+this.maxCountSpider);
                    this.countPotMovementDown++;
                    this.countSpider = 0;
                    for (var index = 0 ; index < kNoOfPots ; index++) {
                        var potSprite = this.potsDictionary[index];
                        var window = this.windowDictionary[index];
                        var windowShed = this.windowShedDictionary[index];
                        potSprite.setPosition(cc.p(potSprite.getPositionX(), potSprite.getPositionY() - potSprite.getContentSize().height * 0.5));
                        this.heightOfPots = potSprite.getPositionY();
                        window.setPosition(cc.p(potSprite.getPositionX(), potSprite.getPositionY() - potSprite.getContentSize().height * 0.1));
                        windowShed.setPosition(cc.p(potSprite.getPositionX(), potSprite.getPositionY()));
                    }
                    var potSprite = this.potsDictionary[0];
                    this.bgWall.setPosition(cc.p(this.bgWall.getPositionX(), this.bgWall.getPositionY() - potSprite.getContentSize().height*0.5));

                    if (this.countPotMovementDown == kNoOfDownMovement) {
                        CMUtility.setScore(this.score);
                        if (!CMUtility.getGameMode()) {
                            if (CMUtility.getBestScore() == 0 || this.score >= CMUtility.getBestScore()) {
                                CMUtility.setBestScore(this.score);
                            }
                        }else{
                            if (CMUtility.getBestScoreEasy() == 0 || this.score >= CMUtility.getBestScoreEasy()) {
                                CMUtility.setBestScoreEasy(this.score);
                                // Utility::submitScore(Utility::isAndroid ?kLeaderBoardEasyIDAndroid:kLeaderBoardEasyID, Utility::getBestScoreEasy());
                            }
                        }
                        this.IsTapSoundPause = true;
                        this.hudLayer.addGameOverLayer();
                    }
                }else{
                    this.IsSpiderRemovedWithPot = false;
                }
            }
        }

    },

    removeBonusLabel : function(obj,bonusText){
        bonusText.removeFromParent(true);
    },

    potContactWithSpider : function(body, ud) {

       var potDummyChildUd = ud.getChildByTag(555);
        if (potDummyChildUd) {
            this.score = this.score +1;
            cc.audioEngine.playEffect(res.pvs_Bonus_Sound);
            var bonusText = new cc.LabelTTF("+1", kTagTrebuchetFont, 35);
            bonusText.setPosition(cc.p(ud.getPositionX(),ud.getPositionY()));
            this.addChild(bonusText);
            bonusText.setLocalZOrder(100);
            bonusText.runAction(new cc.Spawn(new cc.MoveBy(1.5, cc.p(0,bonusText.getContentSize().height * 3)), new cc.FadeOut(1.5)));
            this.runAction(new cc.Sequence(new cc.DelayTime(1.5), new cc.CallFunc(this.removeBonusLabel,this,bonusText)));
        }

        //Code Safe


        var potDummyChild = new cc.Sprite("#up_1_1.png");
        potDummyChild.setPosition(cc.p(ud.getContentSize().width * 0.5, ud.getContentSize().height * 0.28));
        ud.addChild(potDummyChild);
        potDummyChild.setVisible(false);
        potDummyChild.setTag(555);


       for(var index = 0 ; index < this.spiderArray.length; index ++) {

            var spiderInArray = this.spiderArray[index];
            if(body == spiderInArray.body) {

                this.IsSpiderRemovedWithPot = true;
                var udSpider = body.GetUserData();
                var tagSpider = udSpider.getTag();
                this.spiderKilled++;
                cc.audioEngine.playEffect(res.pvs_spide_pot_collision_Sound,0);
                CMUtility.setSpiderKilled(1);

                switch (tagSpider) {
                    case 1:
                        this.score = this.score+1;
                        break;
                    case 2:
                        this.score = this.score+2;

                        break;
                    case 3:
                        this.score = this.score+3;

                        break;
                    case 4:
                        this.score = this.score+4;
                        break;

                    default:
                        break;
                }

                var animationSprite = new cc.Sprite("#SpiderKilled_"+tagSpider+"_1.png");
                animationSprite.setPosition(udSpider.getPosition());
                this.addChild(animationSprite);
                var spiderKillingFrame = [];
                var imageName = "SpiderKilled_"+tagSpider+"_";
                spiderKillingFrame = CMUtility.getFrameArray(imageName, 1, 8);
                var spiderKillingAnimation = new cc.Animation(spiderKillingFrame, 0.05);
                animationSprite.runAction(new cc.Animate(spiderKillingAnimation));
                animationSprite.runAction(new cc.Sequence(new cc.DelayTime(8 * 0.05), new cc.CallFunc(this.removeAnimationSpiderSprite, this, animationSprite)));

                this.addAchivementKillingSpider();
                this.hudLayer.scoreLabel.setString(""+this.score);
                this.removeSpider(spiderInArray);
            }
        }

    },

    addAchivementKillingSpider : function(){
        // CMUtility.setSpiderCount(CMUtility.getSpiderCount() +1);
        // CMUtility.setCurrentSpiderCount(CMUtility.getCurrentSpiderCount() + 1);
        //
        //
        // if (CMUtility.getSpiderCount() >= 5000) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_5000SpidersAndroid : kAcheivementKill_5000Spiders)),StringUtils::format("Kill 5000 Spiders"));
        // }
        // if (CMUtility.getSpiderCount() >= 1000) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_1000SpidersAndroid : kAcheivementKill_1000Spiders)),StringUtils::format("Kill 1000 Spiders"));
        // }
        // if (CMUtility.getSpiderCount() >= 500) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_500SpidersAndroid : kAcheivementKill_500Spiders)),StringUtils::format("Kill 500 Spiders"));
        // }
        // if (CMUtility.getSpiderCount() >= 100) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_100SpidersAndroid : kAcheivementKill_100Spiders)),StringUtils::format("Kill 50 Spiders"));
        // }
        //
        // if (CMUtility.getSpiderCount() >= 300) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_300SpiderInGameAndroid : kAcheivementKill_300SpiderInGame)),StringUtils::format("Kill 200 Spiders in one Game"));
        // }
        // if (CMUtility.getSpiderCount() >= 200) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_200SpiderInGameAndroid : kAcheivementKill_150SpiderInGame)),StringUtils::format("Kill 150 Spiders in one Game"));
        // }
        // if (CMUtility.getSpiderCount() >= 150) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_150SpiderInGameAndroid : kAcheivementKill_150SpiderInGame)),StringUtils::format("Kill 100 Spiders in one Game"));
        // }
        // if (CMUtility.getSpiderCount() >= 100) {
        //     Utility::unlockAchievement(StringUtils::format("%s",((Utility::isAndroid)?kAcheivementKill_100SpiderInGameAndroid : kAcheivementKill_100SpiderInGame)),StringUtils::format("Kill 50 Spiders in one Game"));
        // }

    },

    setVisiblePot : function(gameLayerRef,sprite) {
        sprite.setVisible(true);
    },

    removeAnimationSpiderSprite : function(obj,spriteSpider){
        spriteSpider.removeFromParent(true);
    },


    addContactListenerClass : function () {

        var listener = new b2ContactListener;
        listener.BeginContact = function(contact) {
            var worldManifold = new b2WorldManifold;
            contact.GetWorldManifold(worldManifold);

            //CONTACT WITH SPIDER
            if ((contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsCharacter &&
                contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsSpider ) ||
                (contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsCharacter &&
                contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsSpider)){

                if(contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsSpider){
                    var fixture = new b2Fixture;
                    fixture = contact.GetFixtureA();
                    var body = fixture.GetBody();

                    var fixtureCharacter = new b2Fixture;
                    fixtureCharacter = contact.GetFixtureB();

                    var bodyCharacter = fixtureCharacter.GetBody();

                    var ud = bodyCharacter.GetUserData();

                    gameLayerRef.potContactWithSpider(body, ud);

                }else if(contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsSpider){

                    var fixture = new b2Fixture;
                    fixture = contact.GetFixtureB();

                    var body = fixture.GetBody();

                    var fixtureCharacter = new b2Fixture;
                    fixtureCharacter = contact.GetFixtureA();

                    var bodyCharacter = fixtureCharacter.GetBody();

                    var ud = bodyCharacter.GetUserData();
                    gameLayerRef.potContactWithSpider(body, ud);
                }
            }

            // CONTACT WITH PLATFORM
           if ((contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsCharacter && contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsPlatForm ) || (contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsCharacter && contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsPlatForm)){
                // SoundManager::playSoundLoop(kSoundPotFalling, kSoundVolume, false);
                for (var index = 0 ; index < kNoOfPots ; index++) {
                    var potSprite = gameLayerRef.potsDictionary[index];
                    gameLayerRef.runAction(new cc.Sequence(new cc.DelayTime(0.0), new cc.CallFunc(gameLayerRef.setVisiblePot, gameLayerRef, potSprite)));
                }
                if(contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsCharacter || contact.GetFixtureA().GetFilterData().categoryBits == kCategoryBitsCharacter){
                    var fixture = new b2Fixture;

                    if(contact.GetFixtureB().GetFilterData().categoryBits == kCategoryBitsCharacter) {
                        fixture = contact.GetFixtureB();
                    }else {
                        fixture = contact.GetFixtureA();
                    }
                    var body = fixture.GetBody();

                    var ud = body.GetUserData();

                    cc.audioEngine.playEffect(res.pvs_miss_Sound, 0);

                    for (var index = 0 ; index < kNoOfPots ; index++) {

                        var potSprite = gameLayerRef.potsDictionary[index];

                        if (ud.getPositionX() == potSprite.getPositionX()) {
                            switch (index) {
                                case 0:
                                    if (gameLayerRef.Ispot1) {
                                        gameLayerRef.Ispot1 = false;
                                    }
                                    break;
                                case 1:
                                    if (gameLayerRef.Ispot2) {
                                        gameLayerRef.Ispot2 = false;
                                    }
                                    break;
                                case 2:
                                    if (gameLayerRef.Ispot3) {
                                        gameLayerRef.Ispot3 = false;
                                    }
                                    break;
                                case 3:
                                    if (gameLayerRef.Ispot4) {
                                        gameLayerRef.Ispot4 = false;
                                    }

                                    break;
                                case 4:
                                    if (gameLayerRef.Ispot5) {
                                        gameLayerRef.Ispot5=false;
                                    }
                                    break;
                            }
                        }

                    }
                    var index = gameLayerRef.fallingPots.indexOf(ud);
                    gameLayerRef.fallingPots.splice(index,1);

                    // delete gameLayerRef.fallingPots[ud];
                    ud.readyForDeletion = true;
                    var potDummyChild = ud.getChildByTag(555);
                    if (!potDummyChild) {
                        gameLayerRef.score--;
                        var bonusText = new cc.LabelTTF("-1", kTagTrebuchetFont, 35);
                         var id =  cc.audioEngine.playEffect(res.pvs_Bonus_Sound);
                        bonusText.setPosition(cc.p(ud.getPositionX(),ud.getPositionY()));
                        gameLayerRef.addChild(bonusText);
                        bonusText.setLocalZOrder(100);
                        bonusText.runAction(new cc.Spawn(new cc.MoveBy(1.5, cc.p(0,bonusText.getContentSize().height * 3)), new cc.FadeOut(1.5)));
                        gameLayerRef.runAction(new cc.Sequence(new cc.DelayTime(1.5), new cc.CallFunc(gameLayerRef.removeBonusLabel, gameLayerRef,bonusText)));
                        if (gameLayerRef.score < 0) {
                            gameLayerRef.score = 0;
                            bonusText.setVisible(false);
                            cc.audioEngine.stopEffect(id);
                        }
                        gameLayerRef.hudLayer.scoreLabel.setString(""+gameLayerRef.score);
                    }

                }

            }
        }
        listener.EndContact = function(contact) {

        }
        listener.PostSolve = function(contact, impulse) {

        }

        listener.PreSolve = function(contact, oldManifold) {

        }
        this.world.SetContactListener(listener);
    },

    addHudLayer : function () {
        this.hudLayer = new HUDLayer();
        this.hudLayer.initWithGameLayer(this);
        this.addChild(this.hudLayer,1000);
    },

    addTouchEvents : function () {
        this.listener = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,

            //onTouchBegan event callback function
            onTouchBegan:function (touch, event) {

                var target =  event.getCurrentTarget();
                target.touchLocationBegan = touch.getLocation();
                var id;
                if (!target.IsTapSoundPause) {
                    cc.audioEngine.stopEffect(id);
                    id = cc.audioEngine.playEffect(res.pvs_tapPot_Sound);
                }else{
                    cc.audioEngine.stopEffect(id);
                }

                if(target.hudLayer.gamePaused){
                    return false;
                }

                for (var index = 0 ; index < kNoOfPots ; index++) {
                    var potSprite = target.potsDictionary[index];
                    if (cc.rectContainsPoint(potSprite.getBoundingBox(), target.touchLocationBegan)) {
                        switch (index) {
                            case 0:
                                if (target.Ispot1) {
                                    return false;
                                }
                                target.Ispot1 = true;
                                break;
                            case 1:
                                if (target.Ispot2) {
                                    return false;
                                }
                                target.Ispot2 = true;
                                break;
                            case 2:
                                if (target.Ispot3) {
                                    return false;
                                }
                                target.Ispot3 = true;
                                break;
                            case 3:
                                if (target.Ispot4) {
                                    return false;
                                }
                                target.Ispot4 = true;
                                break;
                            case 4:
                                if (target.Ispot5) {
                                    return false;
                                }
                                target.Ispot5 = true;
                                break;
                        }
                        potSprite.setVisible(false);
                        var pot = new DE_Obstacle();
                        pot.create(target, potSprite.getPosition(), kTagCharacter,0);
                        target.Ispot = true;
                        var ud = pot.body.GetUserData();
                        target.fallingPots.push(ud);

                    }
                }

                for (var index = 0 ; index < kNoOfPots ; index++) {
                    var potSprite       =   target.potsDictionary[index];
                    var  equalFactor    =   target.winSize.width / kNoOfPots;
                    var newpotRect      =   cc.rect(potSprite.getPositionX() - equalFactor / 2, potSprite.getPositionY() - target.winSize.height, equalFactor, target.winSize.height);
                    if (cc.rectContainsPoint(newpotRect, target.touchLocationBegan)) {
                        switch (index) {
                            case 0:
                                if (target.Ispot1) {
                                    return false;
                                }
                                target.Ispot1 = true;
                                break;
                            case 1:
                                if (target.Ispot2) {
                                    return false;
                                }
                                target.Ispot2 = true;
                                break;
                            case 2:
                                if (target.Ispot3) {
                                    return false;
                                }
                                target.Ispot3 = true;
                                break;
                            case 3:
                                if (target.Ispot4) {
                                    return false;
                                }
                                target.Ispot4 = true;
                                break;
                            case 4:
                                if (target.Ispot5) {
                                    return false;
                                }
                                target.Ispot5 = true;
                                break;
                        }
                        potSprite.setVisible(false);
                        var pot = new DE_Obstacle();
                        pot.create(target, potSprite.getPosition(), kTagCharacter, 0);
                        target.Ispot = true;
                        var ud = pot.body.GetUserData();
                        target.fallingPots.push(ud);
                    }

                }

                return true;
            },

            onTouchMoved: function (touch, event) {

            },
            onTouchEnded: function (touch, event) {

            },
        },this);

        this.listener.setSwallowTouches(true);
        cc.eventManager.addListener(this.listener, this);
    },
    onEnter : function () {
        this._super();
    },

    onExit : function () {
        this.unschedule(this.addSpiderRandomly);
        this.unscheduleUpdate();
        cc.eventManager.removeListener(this.listener);
        this.removeAllChildren(true);
        this.world = null;
        this._super();
    }
})

var GameScene = cc.Scene.extend( {
    onEnter : function () {
        this._super();
        var layer = new GameLayer();
        layer.init();
        this.addChild(layer);
    }
})
