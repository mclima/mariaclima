//Friends and Family Kickoff V2 - Pkg Desktop JS by MCL - Jan 2021

const ShowPreClick = {
	init() {
		gsap.to('#FFKV2-contest-section', {
			delay: 0.5, duration: 0.5, autoAlpha: 1, onComplete: function () {
				ShowPreClick.animateContest();
			}
		});
	},

	floatBalloons(obj) {
		let random = (min, max) => {
			let delta = max - min;
			return function () {
				let direction = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
				return (min + delta * Math.random()) * direction;
			};
		};

		let randomX = random(10, 20);
		let randomY = random(20, 30);
		let randomTime = random(3, 5);
		let randomTime2 = random(5, 10);
		let randomAngle = random(8, 12);

		let moveX = (target, direction) => {
			gsap.to(target, randomTime(), {
				x: randomX(direction), ease: Sine.easeInOut, onComplete: function () {
					moveX(target, direction * -1);
				}
			});
		};

		let moveY = (target, direction) => {
			gsap.to(target, randomTime(), {
				y: randomY(direction), ease: Sine.easeInOut, onComplete: function () {
					moveY(target, direction * -1);
				}
			});
		};

		let rotate = (target, direction) => {
			gsap.to(target, randomTime2(), {
				rotation: randomAngle(direction), ease: Sine.easeInOut, onComplete: function () {
					rotate(target, direction * -1);
				}
			});
		};

		moveX(obj, 1);
		moveY(obj, -1);
		rotate(obj, 1);

	},

	animatePeelers(string) {
		const timelinePeeler = gsap.timeline({
			paused: false,
			defaults: {
				ease: "power1.inOut",
				duration: 0.5
			}
		});

		timelinePeeler
			.to('.ffkv2-' + string + '-badge-container', { rotation: 10 }, 0)
			.to('.ffkv2-' + string + '-back', { height: 125, top: 142 }, 0)
			.to('.ffkv2-' + string + '-back .ffkv2-' + string + '-badge', { marginTop: -70 }, 0)
			.to('.ffv2-' + string + '-sticker', { height: 98, boxShadow: '0 -84px 14px -84px rgba(0,0,0,.1)' }, 0)
			.to('.ffv2-' + string + '-sticker .ffkv2-' + string + '-badge', { marginTop: -125, backgroundColor: '#616c71', backgroundPosition: '0 108px' }, 0)
			.to(['.ffkv2-' + string + '-back', '.ffv2-' + string + '-sticker'], {
				delay: 0, duration: 0.33, y: 500, onComplete: function () {
					gsap.set(['.ffkv2-' + string + '-back', '.ffv2-' + string + '-sticker'], { display: 'none' })
				}
			})
			.to(['.ffkv2-' + string + '-peel .ffkv2-5x', '.ffkv2-' + string + '-peel .ffkv2-entries'], { duration: .33, color: 'transparent', textShadow: 'none', yoyo: true, repeat: 2 })
			.to(['.ffkv2-' + string + '-peel .ffkv2-5x', '.ffkv2-' + string + '-peel .ffkv2-entries'], { duration: .33, color: '#a2ff00', textShadow: '1px 0 10px rgba(0,0,0,0.5)' })
	},

	animateStage2() {
		let stage1 = document.querySelectorAll('.ffkv2-stage-1');
		let stage2 = document.querySelectorAll('.ffkv2-stage-2');
		let balloons = document.querySelectorAll('.ffkv2-balloons');
		var balloon = document.querySelectorAll('.ffkv2-balloon');

		const tlStage2 = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Power0.easeNone
			},
			onComplete: function () {
				gsap.to(['.ffkv2-button', '.ffkv2-txt-4'], { autoAlpha: 1 })
				gsap.to(document.querySelectorAll('.ffkv2-button'), { duration: 1.25, scale: .9, yoyo: true, ease: Power0.easeNone, repeat: -1 });
			}
		});

		tlStage2
			.to(stage1, { delay: 3, autoAlpha: 0 })
			.set([balloons, stage2], { y: -500, visibility: 'visible' })
			.to([balloons, stage2], { duration: 1, y: 0 })

		for (var i = 0; i < balloon.length; i++) {
			ShowPreClick.floatBalloons(balloon[i]);
		}

	},

	animateContest() {
		let one = document.querySelector('#ffkv2-1');
		let two = document.querySelector('#ffkv2-2');
		let three = document.querySelector('#ffkv2-3');
		let text3 = document.querySelectorAll('.ffkv2-txt-3');

		const tlContest = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			},
			onComplete: ShowPreClick.animateStage2
		});
		tlContest
			.to(one, { scale: 2 })
			.to(one, { scale: 1 })
			.to(two, { scale: 2 })
			.to(two, { scale: 1 })
			.to(three, { scale: 2 })
			.to(three, { scale: 1 })
			.to(text3, { scale: 1.5 })
			.to(text3, { scale: 1 })
			.call(ShowPreClick.animatePeelers, ['superprize'], "peel")
			.call(ShowPreClick.animatePeelers, ['dreamhome'], "peel+=2")
			.call(ShowPreClick.animatePeelers, ['cash'], "peel+=4")
	}

};

const ShowPostClick = {
	init() {
		ShowPostClick.displayConfettiStage();
	},

	displayProducts() {
		ShowPostClick.TLproducts = gsap.timeline();
		ShowPostClick.TLproducts
			.set('#multipageWrap', { display: 'block', opacity: 0 })
			.to('#multipageWrap', {
				duration: .5, opacity: 1, onComplete: function () {
					if (window.mpLoad) mpLoad();
					gsap.to('.disclaimer', { duration: .5, display: 'block', backgroundColor: 'transparent' });
					stalkerControl();
				}
			});

	},

	continueShopping() {
		//ACCESSIBILITY
		document.querySelector('#ally-skip-link').setAttribute('aria-hidden', true);
		document.querySelector('#ally-skip-link').style.display = "none";
		document.querySelector('#ally-skip-link-post').setAttribute('aria-hidden', false);
		document.querySelector('#ally-skip-link-post').style.display = "block";
		gsap.set('body', { backgroundImage: 'url(images/ffkv2-ob-bg.png' });
		gsap.set(['#FFKV2-contest-section', '.ffkv2-ff-stage-1'], { display: 'none' });
		gsap.set(['#FFKV2-ob-stage', '.ffkv2-ff-stage-2'], { display: 'block' });
		gsap.set('#FFKV2-ob-stage', { height: 740 });
		gsap.set(['#multipageWrap', '.disclaimer'], { display: 'block' });
		ShowPostClick.displayOb();
		ShowPostClick.tlSavings.progress(1);
	},

	displayOb: function () {
		let savingsSticker = document.querySelectorAll('.ffkv2-savings-sticker');
		let giftSticker = document.querySelector('#ffkv2-segment-0').querySelectorAll('.ffkv2-gift-sticker');
		let text20 = document.querySelector('.ffkv2-txt-20');
		let text21 = document.querySelector('.ffkv2-txt-21');
		let arrowLeft = document.querySelectorAll('.ffkv2-ob-arrow-left');
		let arrowRight = document.querySelectorAll('.ffkv2-ob-arrow-right');

		ShowPostClick.tlSavings = gsap.timeline();
		ShowPostClick.tlSavings
			.to(savingsSticker, { delay: 1, duration: .75, width: 0, ease: "power4.out" })
			.to(giftSticker, { delay: 1, duration: .75, width: 0, ease: "power4.out" })
			.set(text20, { visibility: 'visible', x: -1000 })
			.to(text20, { duration: .5, x: 0 })
			.set(text21, { visibility: 'visible', x: -1000 })
			.to(text21, { duration: .5, x: 0 })
			.to([arrowLeft, arrowRight], {
				duration: .33, autoAlpha: 1, onComplete: function () {
					gsap.fromTo([arrowLeft, arrowRight], { y: 0 }, { duration: 1, y: 20, ease: Power1.easeOut, yoyo: true, repeat: 9 });
					ShowPostClick.displayProducts();
				}
			})
	},

	animateStage2() {
		let stage1 = document.querySelectorAll('.ffkv2-ff-stage-1');
		let stage2 = document.querySelectorAll('.ffkv2-ff-stage-2');

		const tlStage2 = gsap.timeline({ onComplete: ShowPostClick.displayOb });

		tlStage2
			.to(stage1, { duration: .33, scale: 0, rotation: 360, transformOrigin: 'center center', ease: "none" })
			.set(stage2, { display: 'block', scale: 0, transformOrigin: 'center center' })
			.set('#FFKV2-ob-stage', { height: 770 })
			.to(stage2, { duration: .33, scale: 1, rotation: 360, ease: "none" })

	},

	animateConfetti() {
		let NumberOfConfetti = 500;
		let w = $("#ffkv2-confetti-container").width();
		let h = $("#ffkv2-confetti-container").height();
		let Random = function (max) {
			return Math.random() * max;
		};
		let randomize = function (min, max) {
			return min + Math.random() * (max - min)
		};

		let animateEl = function (elm) {
			var timeline = gsap.timeline({ repeat: 1 });
			timeline
				.to(elm, { duration: Random(5) + 4, delay: -7, y: 2 * h, ease: Linear.easeNone }, 'element')
				.to(elm, { duration: Random(5) + 1, x: '+=100', yoyo: true, ease: Sine.easeInOut }, 'element')
				.to(elm, { duration: Random(5) + 1, scaleX: 0.2, rotation: Random(360), yoyo: true, ease: Sine.easeInOut }, 'element');
		};

		for (i = 0; i < NumberOfConfetti; i++) {
			$("#ffkv2-confetti-container").append('<div class="confetti"></div>')
			gsap.set($(".confetti")[i], { x: Random(w), y: randomize(-1500, -100), opacity: 1, scale: Random(0.5) + 0.5, backgroundColor: "hsl(" + randomize(0, 360) + ",50%,50%)" });
			animateEl($(".confetti")[i]);
		}

	},

	displayConfettiStage() {
		let contestSection = document.querySelector('#FFKV2-contest-section');
		let confettiStage = document.querySelector('#FFKV2-ob-stage');

		const tlConfettiStage = gsap.timeline({
			onComplete: function () {
				setTimeout(function () {
					ShowPostClick.animateStage2();
				}, 5000);
			}
		});

		tlConfettiStage
			.to(contestSection, { duration: 1.25, y: 1500 }, 'step1')
			.set(confettiStage, { display: 'block', y: -1000 }, 'step1')
			.to(confettiStage, {
				duration: 1.25, y: 0, onStart: function () {
					gsap.set('body', { backgroundImage: 'url(images/ffkv2-ob-bg.png' });
					// document.querySelectorAll('.ffkv2-balloons')[0].remove();
					document.querySelectorAll('.confetti').forEach((item) => {
						item.remove();
					})
					gsap.set(contestSection, { display: 'none' })
					ShowPostClick.animateConfetti();
				}
			}, 'step1')
	}

};

//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {

	//ACCESSIBILITY
	let skipLinks = document.querySelectorAll('.ally-skip-links');
	for (let i = 0; i < skipLinks.length; i++) {
		document.querySelectorAll('.ally-skip-links')[i].addEventListener('click', function (event) {
			let id = this.getElementsByTagName('a')[0].getAttribute('href');
			event.preventDefault();
			document.querySelector(id).scrollIntoView({
				behavior: 'smooth'
			});
			document.querySelector(id).setAttribute('tabindex', -1);
			document.querySelector(id).focus();
			document.querySelector(id).onblur = function () {
				this.removeAttribute('tabindex');
			};
			document.querySelector(id).onfocusout = function () {
				this.removeAttribute('tabindex');
			};
		});
	}


	//Get the session storage variable... Please make the storage variable name unique for this package.
	// pkgCookie = _packageGetValue("FFKV2_Start");

	// if (!pkgCookie) {
	ShowPreClick.init();

	var buttonClick = document.querySelectorAll('.ffkv2-button');
	for (let i = 0; i < buttonClick.length; i++) {
		buttonClick[i].addEventListener('click', function (event) {
			event.preventDefault();

			//Set the session storage... if necessary
			// _packageSetValue("FFKV2_Start",true);
			//remove event click to avoid issues with double click:
			event.target.removeEventListener(event.type, arguments.callee);

			// if(ShowPreClick.helper.tlLoop && ShowPreClick.helper.tlLoop.isActive()){ 
			// 	ShowPreClick.helper.tlLoop.kill()
			// }

			ShowPostClick.init();



		});
	}

	// } else {
	// 	//Post click -- user already activated - Show everything & mpLoad....

	// 	//HIDE OB when set via admin/xml 
	// 	let OBvisibility = spectrumContest[0][0].OBvisibility;
	// 	if(typeof OBvisibility !== 'undefined'){
	// 		if(OBvisibility == "hideOB") {
	// 			ShowPostClick.hideOB();												
	// 		}  else {
	// 		    ShowPostClick.continueShopping();	

	// 		}
	// 	} else {
	// 		ShowPostClick.continueShopping();
	// 	}

	// }

	document.querySelector("#copyright").innerHTML = new Date().getFullYear();

});

//set up fixed Banner - same code as Friends & Family Package
function doThisStuffOnScroll() {
	didScroll = true;
}

var didScroll, mpHeight, mpOffset, userPageHeight, fieldofplayTop, fieldofplayBot;
function stalkerControl() {
	/*Stalker Device controls*/
	window.onscroll = doThisStuffOnScroll;

	setInterval(function () {
		//recheck values because you want up to date readings of the mpWrap div.
		mpHeight = $("#mpWrap").height(),
			mpOffset = $("#mpWrap").offset().top,
			userPageHeight = $(window).height(),
			fieldofplayTop = mpOffset,
			fieldofplayBot = (mpOffset + mpHeight) - userPageHeight;

		if (didScroll) {
			didScroll = false;

			//Hide stalker if outside the bounds of multipage...
			if (($(window).scrollTop() < fieldofplayTop) || ($(window).scrollTop() > fieldofplayBot)) {
				//hide
				//console.log('Stalker hide');                   
				$("#FFKV2-fixed-banner-container").css({ "display": "none" });

			} else {
				//show
				//console.log('Stalker show');
				$("#FFKV2-fixed-banner-container").css({ "display": "block" });
			}
		}
	}, 200);
	/*Stalker Device controls*/
}

