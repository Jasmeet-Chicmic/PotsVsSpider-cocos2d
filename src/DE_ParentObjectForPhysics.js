/**
 * Created by vinod on 09/05/16.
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
var b2MassData = Box2D.Collision.Shapes.b2MassData;
var b2CircleShape = Box2D.Collision.Shapes.b2CircleShape;


var DE_ParentObjectForPhysics = cc.Node.extend({

    gameLayer : null,
    position : null,
    bodyShape : null,
    bodyType : null,
    userData : null,
    bodyDef : null,
    body : null,
    fixtureDef : null,


    create : function (gameLayer, position, bodyShape, bodyType, userDataName, type, tag) {

        this.gameLayer = gameLayer;
        this.position = position;
        this.bodyShape = bodyShape;
        this.bodyType = bodyType;
        this.bodyDef = new b2BodyDef;
        this.fixtureDef = new b2FixtureDef;
        // this.body = new b2Body;
        udName = userDataName;

        this.userData = UserData.create(udName);  //UserData.create();
        //this.userData.initWithUserData(udName);

        this.userData.type = type;
        this.userData.setPosition(position);
        this.userData.tag = tag;

        if(tag == kTagSpider){
            gameLayer.addChild(this.userData,10);
        }else if(tag==kTagCharacter){
            gameLayer.addChild(this.userData,100);
        }else{
            gameLayer.addChild(this.userData);
        }

        switch (bodyType) {
            case BodyType.kBodyTypeDynamic:
                this.bodyDef.type = b2Body.b2_dynamicBody;
                break;
            case BodyType.kBodyTypeKinematic:
                this.bodyDef.type = b2Body.b2_kinematicBody;
                break;
            case BodyType.kBodyTypeStatic:
                this.bodyDef.type = b2Body.b2_staticBody;
                break;
        }

        var bodyPos;
        bodyPos = CMUtility.toMeters(new b2Vec2(this.userData.getPosition().x, this.userData.getPosition().y));

        this.bodyDef.position.Set(bodyPos.x, bodyPos.y);
        this.bodyDef.bullet  = true;

        this.body = this.gameLayer.world.CreateBody(this.bodyDef);
        var massData = new b2MassData;
        this.body.GetMassData(massData);
        massData.mass = 5;
        this.body.SetMassData(massData);

        var shapePoly = new b2PolygonShape;
        var shapeCircle = new b2CircleShape;

        switch (bodyShape) {
            case BodyShape.kBodyShapeCircular:
                shapeCircle.m_radius = this.userData.getContentSize().height/2/PTM_RATIO;
                this.fixtureDef.shape = shapeCircle;
                break;

            case BodyShape.kBodyShapeRectangular:
                shapePoly.SetAsBox((this.userData.getContentSize().width / 2) / PTM_RATIO, (this.userData.getContentSize().height / 2) /PTM_RATIO);
                if (tag == kTagPlatForm) {
                    shapePoly.SetAsBox((this.userData.getContentSize().width) / PTM_RATIO, (this.userData.getContentSize().height / 3.5) / PTM_RATIO);
                }
                if (tag == kTagCharacter) {
                    shapePoly.SetAsBox((this.userData.getContentSize().width / 4) / PTM_RATIO, (this.userData.getContentSize().height / 2) / PTM_RATIO);
                }
                if (tag == kTagSpider) {
                    shapePoly.SetAsBox((this.userData.getContentSize().width / 4) / PTM_RATIO, (this.userData.getContentSize().height / 2) / PTM_RATIO);
                }
                this.fixtureDef.shape = shapePoly;
                break;
        }

        if(tag == kTagCharacter){
            this.fixtureDef.density = 0.0;
        }else{
            this.fixtureDef.density = 0.5;
        }

        this.fixtureDef.friction = 0.0;
        this.fixtureDef.restitution = 0.0;

        switch (type) {
            case UserDataType.kUserDataTypeCharacter:{
                this.fixtureDef.filter.groupIndex = -kGroupIndexCharacter;
                this.fixtureDef.filter.categoryBits = kCategoryBitsCharacter;
            }
                break;

            case UserDataType.kUserDataTypePlatForm:{
                this.userData.setVisible(false);
                this.fixtureDef.filter.groupIndex = -kGroupIndexPlatForm;
                this.fixtureDef.filter.categoryBits = kCategoryBitsPlatForm;
            }
                break;

            case UserDataType.kUserDataTypeSpider:{
                this.fixtureDef.filter.groupIndex = -kGroupIndexSpider;
                this.fixtureDef.filter.categoryBits = kCategoryBitsSpider;

            }
                break;

            default:{

            }
                break;
        }

        if(tag == kTagSpider){
            this.fixtureDef.isSensor = true;
        }

        this.fixtureDef.filter.maskBits = kDefaultMaskBits;
        this.body.CreateFixture(this.fixtureDef);
        this.body.SetUserData(this.userData);

        return this.body;
    },

    checkForDeletion : function () {
        if (this.userData.readyForDeletion == true) {
            this.gameLayer.world.DestroyBody(this.body);
            this.userData.removeFromParentAndCleanup(true);
            this.onExit();
        }
    },
    onExit : function () {
        CC_SAFE_RELEASE(this.userData);
    }
})
