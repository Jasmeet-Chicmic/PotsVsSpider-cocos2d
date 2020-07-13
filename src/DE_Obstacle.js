/**
 * Created by vinod on 09/05/16.
 */
var DE_Obstacle = DE_ParentObjectForPhysics.extend({

    body : null,
    create : function (gameLayer, position, tag, frame) {
        switch (tag) {

            case kTagCharacter:{
                var potName;
                var currentPot = parseInt(localStorage.getItem(kKeyCurrentPot)) || 0;
                if(currentPot == 0){
                    potName = "pot_"+1+".png";
                }else{
                    potName =  "pot_"+currentPot+".png";
                }
                this.body = this._super(gameLayer, position, BodyShape.kBodyShapeRectangular, BodyType.kBodyTypeDynamic, potName, UserDataType.kUserDataTypeCharacter, tag);
            } break;

            case kTagPlatForm:
                this.body = this._super(gameLayer, position, BodyShape.kBodyShapeRectangular, BodyType.kBodyTypeStatic, "dummyGround.png", UserDataType.kUserDataTypePlatForm, tag);
                break;

            case kTagSpider:
                this.body = this._super(gameLayer, position, BodyShape.kBodyShapeRectangular, BodyType.kBodyTypeDynamic, "up_"+frame+"_1.png", UserDataType.kUserDataTypeSpider, tag);
                break;

            default:
                break;
        }
    },
})
