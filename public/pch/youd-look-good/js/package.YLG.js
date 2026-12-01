//Youd Look Good - Pkg Desktop JS by MCL - Aug 2020

var ShowPreClick = {
    init:function(){
        gsap.to('.ylg-contest-section-container', {delay:0.5, duration:0.5, autoAlpha:1, onComplete:function(){
			ShowPreClick.animateContestStep1();
		
         }});  
    },
    
    animateContestStep1: function() {
		var contestContainer = document.querySelectorAll('.ylg-contest-section-container');
		var road = document.querySelectorAll('.ylg-road');
		var wheelBack = document.querySelectorAll('.ylg-wheel-back');
		var wheelFront = document.querySelectorAll('.ylg-wheel-front');
		var tireBack = document.querySelectorAll('.ylg-tire-back');
		var tireFront = document.querySelectorAll('.ylg-tire-front');
		var button = document.querySelectorAll('.ylg-button');
		var truck = document.querySelectorAll('.ylg-truck');
		var textThis = document.querySelectorAll('.ylg-txt-1-a');
		var textIs = document.querySelectorAll('.ylg-txt-1-b');
		var textHuge = document.querySelectorAll('.ylg-txt-1-c');
		var pings = document.querySelectorAll('.ylg-ping');
		var windowFront = document.querySelectorAll('.ylg-window-front');
		var windowBack = document.querySelectorAll('.ylg-window-back');
		var step1 = document.querySelectorAll('.ylg-step-1');
		var bluePanel = document.querySelectorAll('.ylg-blue-panel');
		var step2 = document.querySelectorAll('.ylg-step-2');
		var textYes = document.querySelectorAll('.ylg-txt-4-a');
		var textDash = document.querySelectorAll('.ylg-txt-4-b');
		var textEvery = document.querySelectorAll('.ylg-txt-4-c');
		var textSingle = document.querySelectorAll('.ylg-txt-4-d');
		var textOne = document.querySelectorAll('.ylg-txt-4-e');
		var moneyFly= document.querySelectorAll('.ylg-money-flying');
		var moneyFly1= document.querySelectorAll('.ylg-money-flying-1');
		var danielle = document.querySelectorAll('.ylg-danielle');
		var howie = document.querySelectorAll('.ylg-howie');
		var mustang = document.querySelectorAll('.ylg-mustang');
		var step3 = document.querySelectorAll('.ylg-step-3');
		var textTrunk = document.querySelectorAll('.ylg-txt-5-a');
		var textFull = document.querySelectorAll('.ylg-txt-5-b');
		var textOf = document.querySelectorAll('.ylg-txt-5-c');
		var textCash = document.querySelectorAll('.ylg-txt-5-d');

		ShowPreClick.tlContest = gsap.timeline();

		ShowPreClick.tlBg1 = gsap.to(contestContainer, {duration:600, backgroundPosition: "-1200px 0px", repeat:-1, ease: "none" });
		ShowPreClick.tlBg2 = gsap.to(road, {duration:8, backgroundPosition: "-1200px 0px", repeat:-1, ease: "none" });
		ShowPreClick.tlWheels = gsap.to([wheelBack, wheelFront], {duration:1.1, rotation:360, repeat:-1, ease:"none"});
		ShowPreClick.tlTires = gsap.to([tireBack, tireFront], {duration:1, rotation:360, repeat:-1, ease:"none"});
		ShowPreClick.tlButton = gsap.to(button, {duration: 0.75, scale: 0.9, yoyo: true, ease: Power0.easeNone, repeat: -1 });

		ShowPreClick.tlContest
			.set(textThis, {visibility:'visible', scale:5, transformOrigin:'center center'})
			.to(textThis, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textIs, {visibility:'visible', scale:5, transformOrigin:'center center'})
			.to(textIs, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textHuge, {visibility:'visible', scale:5, transformOrigin:'center center'})
			.to(textHuge, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.to(pings, {duration:0.33, autoAlpha:1, onComplete:function(){
				var ping = function() {
					var counter = Math.floor(Math.random() * 3) + 1  
					var tl = gsap.timeline();
					tl.to(('.ylg-ping-' + counter), 0.33, {opacity: 0})
						.to(('.ylg-ping-' + counter), 0.33, {opacity: 1});

				};
				ShowPostClick.pingStep = setInterval(ping, 150);
			}})
			.set(truck, {visibility:'visible'}, 'step1')
			.from(truck, {duration:1.5, x:-2000, ease:"power3.out"})
			.to(moneyFly,{duration:2, backgroundPosition: "0 -6820px",ease:SteppedEase.config(22)},'<-=0.25')
			.to(windowFront, {delay:1.5, duration:0.75, top:'285px'}, 'step2')
			.to(danielle, {delay:1.5, duration:0.75, rotation:10, transformOrigin:"left 50%"}, 'step2')
			.to(step1, {delay:1.5, duration:0.33, scale:0, transformOrigin:'center center', ease:"none", onComplete:function() {
				gsap.set(step1, {display:'none'});
			}}, 'step2')
			.set([bluePanel, step2], {delay:1.5, display:'block', scale:0, transformOrigin:'center center'}, 'step2+=0.25')
			.to([bluePanel,step2], {delay:1.5, duration:0.33, scale:1, ease:"none"}, 'step2+=0.25')
			.set(textYes, {visibility:'visible', scale:0, transformOrigin:'center center'}, 'stepMustang')
			.to(textYes, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textDash, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textDash, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textEvery, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textEvery, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textSingle, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textSingle, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textOne, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textOne, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(mustang, {visibility:'visible'}, 'stepMustang')
			.to(mustang, {duration:1.25, x:-3000, ease:"none", onComplete:function() {
				gsap.to(mustang, {duration:0.5, autoAlpha:0});
			}}, 'stepMustang')
			.set(moneyFly, {backgroundPosition:'0 0'})
			.to(moneyFly,{duration:2, backgroundPosition: "0 -6820px",ease:SteppedEase.config(22)})
			.to(danielle, {duration:1.5, rotation:0, transformOrigin:"left center"})
			.to(windowBack, {delay:1, duration:0.75, top:'285px'}, 'step3')
			.to(howie, {delay:1, duration:0.75, rotation:10, transformOrigin:"left 50%"}, 'step3')
			.to(moneyFly1,{duration:2, backgroundPosition: "0 -6820px",ease:SteppedEase.config(22)},'step3+=1.25')
			.to(step2, {duration:0.33, autoAlpha:0})
			.set(step3, {display:'block'})
			.to(step3, {duration:0.33, autoAlpha:1})
			.to(howie, {duration:1.5, rotation:0, transformOrigin:"left center"}, 'step4')
			.set(textTrunk, {visibility:'visible', scale:0, transformOrigin:'center center'},'step4')
			.to(textTrunk, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textFull, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textFull, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textOf, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textOf, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"})
			.set(textCash, {visibility:'visible', scale:0, transformOrigin:'center center'})
			.to(textCash, {duration:0.33, scale:1, ease: "elastic.out(1, 1)"});
    }

};

var ShowPostClick  = {
    init:function(){	
		   ShowPostClick.animatePostClick();			  
    },

    displayProducts:function() {
		var displayMultiPage = function() {
            if(window.mpLoad) mpLoad();	
			gsap.to('.disclaimer', {duration:0.5, display:'block', backgroundColor:'transparent'});
		};
		ShowPostClick.TLproducts = gsap.timeline();
		ShowPostClick.TLproducts
			.set('#multipageWrap', { display:'block', opacity: 0 })
		 	.to('#multipageWrap', {duration:0.5, opacity: 1, onComplete:displayMultiPage  });

	},
	
	animateOb:function() {

		var div = document.createElement("div");
		div.className = 'ylg-overlay';
		document.getElementsByTagName('body')[0].prepend(div);


		var windowWidth = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
		var windowWidth30p = windowWidth * 0.3;

		var overlay = document.querySelector('.ylg-overlay');
		var contestContainer = document.querySelectorAll('.ylg-contest-section-container');
		var text5 = document.querySelectorAll('.ylg-txt-5 div');
		var container = document.querySelectorAll('.ylg-ob-section-container');
		var homesBg = document.querySelectorAll('.ylg-homes');
		var deliveryTruck= document.querySelector('#ylg-pch-truck');
		var salutation = document.querySelectorAll('.ylg-salutation');
		var text6a = document.querySelectorAll('.ylg-txt-6-a');
		var text6b = document.querySelectorAll('.ylg-txt-6-b');
		var text6c = document.querySelectorAll('.ylg-txt-6-c');
		var text7a = document.querySelectorAll('.ylg-txt-7-a');
		var text7b = document.querySelectorAll('.ylg-txt-7-b');
		var text8 = document.querySelectorAll('.ylg-txt-8');
		var text9 = document.querySelectorAll('.ylg-txt-9');
		var text10 = document.querySelectorAll('.ylg-txt-10');
		var downArrows = document.querySelectorAll('.ylg-down-arrows');

		ShowPostClick.tlOb = gsap.timeline();

		ShowPostClick.tlOb
			.set(overlay, {display:'block'})
			.set([text5, contestContainer], {visibility:'hidden'}, 'step0')		
			.set(container, {visibility:'visible'}, 'step0')
			.set(overlay, {delay:0.35, display:'none'},'step0')	
			.set(homesBg, {scale:1.5}, 'step1')
			.to(homesBg, {duration:1, x:-300, ease:"none"}, 'step1')
			.set(deliveryTruck, { x:(windowWidth + windowWidth30p), visibility:'visible'}, 'step1')
			.to(deliveryTruck, {duration:1.5, x:-windowWidth30p, ease:"power2.out"}, 'step1')
			.to(salutation, {duration:0.33, autoAlpha:1})			
			.set(text6a, {visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text6a, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.set(text6b, {visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text6b, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.set(text6c, {visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text6c, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.set(text7a, {visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text7a, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.set(text7b, {visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text7b, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.set(text8, {delay:0.20, visibility:'visible', y:-300, scale:15, transformOrigin:'center center'})
			.to(text8, {duration:0.20, y:0, scale:1, ease: "elastic.out(1, 1)"})
			.to(text9, {delay:1.5, duration:0.5, autoAlpha:1})
			.to(text10, {delay:1.5, duration:0.5, autoAlpha:1})
			.to(downArrows, {delay:1, duration:0.5, autoAlpha:1, onComplete: function(){
				gsap.fromTo(downArrows, {y: 0},{ duration:1, y:20, ease: Power1.easeOut, yoyo:true, repeat:9});
				gsap.set('#package-order_section', {display:'block'});
				ShowPostClick.displayProducts();
			}});

	},

	animatePostClick:function() {
		var windowFront = document.querySelectorAll('.ylg-window-front');
		var windowBack = document.querySelectorAll('.ylg-window-back');
		var truck = document.querySelectorAll('.ylg-truck');
		var moneyFly= document.querySelectorAll('.ylg-money-flying');

		var pauseAnimation = function() {
			if( ShowPreClick.tlContest &&  ShowPreClick.tlContest.isActive()){ 
				ShowPreClick.tlContest.kill();
			}
			if( ShowPreClick.tlBg1 &&  ShowPreClick.tlBg1.isActive()){ 
				ShowPreClick.tlBg1.kill();
			}
			if( ShowPreClick.tlBg2 &&  ShowPreClick.tlBg2.isActive()){ 
				ShowPreClick.tlBg2.kill();
			}
			if( ShowPreClick.tlWheels &&  ShowPreClick.tlWheels.isActive()){ 
				ShowPreClick.tlWheels.kill();
			}
			if( ShowPreClick.tlTires &&  ShowPreClick.tlTires.isActive()){ 
				ShowPreClick.tlTires.kill();
			}
			if( ShowPreClick.tlButton &&  ShowPreClick.tlButton.isActive()){ 
				ShowPreClick.tlButton.kill();
			}
			if( ShowPreClick.tlButton &&  ShowPreClick.tlButton.isActive()){ 
				ShowPreClick.tlButton.kill();
			}
			ShowPostClick.animateOb();
		};

		var tlPostClick = gsap.timeline();

		

		tlPostClick
			.to([windowBack,windowFront], {duration:0.75, top:'215px'}, 'stepPost')
			.set(moneyFly, {backgroundPosition:'0 0'}, 'stepPost')
			.to(moneyFly,{duration:2, backgroundPosition: "0 -6820px",ease:SteppedEase.config(22)}, 'stepPost')
			.to(truck, {duration:2, x:2000, onComplete:function() {
			}}, 'stepPost+=0.5')
			.call(pauseAnimation);

	}
};
//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {				

			ShowPreClick.init();

			var buttonClick = document.querySelectorAll('.ylg-button');
            for (var i = 0; i < buttonClick.length; i++) {
				buttonClick[i].addEventListener('click', function(event) {
					//remove event click to avoid issues with double click:
					event.target.removeEventListener(event.type, arguments.callee);

					ShowPostClick.init();

				});
			}
		
	document.querySelector("#copyright").innerHTML = new Date().getFullYear();

});