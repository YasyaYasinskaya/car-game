class Car{
    constructor(x,y,imgPath){
        this.x=x;
        this.y=y;
        this.htmlElement=$(`<img src="${imgPath}">`);
    }

    draw(){
        this.htmlElement.css({
            position:"absolute",
            left:this.x,
            top:this.y
        })
        $("body").append(this.htmlElement);

    }


    moveRight(speed){
        this.x+=speed;
        this.htmlElement.css({
            left:this.x,
        })
    }
}


let speed=5;
let ford = new Car(10,20,'img/car.png');
ford.draw()

$(document).keydown(function(event){
    if(event.keyCode===39){
        ford.moveRight(speed);
    }
})

