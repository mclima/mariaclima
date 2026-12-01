//Just A Little Something Entry Package - PKG Mobile JS by MCL - September 2021

var ShowPreClick = {
	init() {
		gsap.to(['#JLS-contest-section', '.jls-flags-2', '.jls-balloon-1', '.jls-balloon-2', '.jls-balloon-3', '.jls-balloon-4'], {
			delay: 0.5, duration: 0.5, autoAlpha: 1, onComplete: () => {
				ShowPreClick.animateContest();
			}
		});


	},

	floatBalloons: function (obj) {
		var random = function (min, max) {
			var delta = max - min;
			return function () {
				var direction = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
				return (min + delta * Math.random()) * direction;
			};
		};

		var randomX = random(10, 20);
		var randomY = random(20, 30);
		var randomTime = random(3, 5);
		var randomTime2 = random(5, 10);
		var randomAngle = random(8, 12);

		var moveX = function (target, direction) {
			gsap.to(target, randomTime(), {
				x: randomX(direction), ease: Sine.easeInOut, onComplete: function () {
					moveX(target, direction * -1);
				}
			});
		};

		var moveY = function (target, direction) {
			gsap.to(target, randomTime(), {
				y: randomY(direction), ease: Sine.easeInOut, onComplete: function () {
					moveY(target, direction * -1);
				}
			});
		};

		var rotate = function (target, direction) {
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

	floatFlags(obj) {
		var random = function (min, max) {
			var delta = max - min;
			return function () {
				var direction = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
				return (min + delta * Math.random()) * direction;
			};
		};

		var randomTime2 = random(10, 20);
		var randomAngle = random(1, 4);

		var rotate = function (target, direction) {
			gsap.to(target, randomTime2(), {
				rotation: randomAngle(direction), ease: Sine.easeInOut, onComplete: function () {
					rotate(target, direction * -1);
				}
			});
		};

		rotate(obj, 1);

	},

	animateContest() {

		const tlContest = gsap.timeline({
			defaults: {
				duration: .5,
				ease: Sine.easeInOut
			},
			onComplete: () => {
				gsap.to('.jls-button', { duration: .75, scale: .9, yoyo: true, ease: "Power0.easeNone", repeat: -1 });
			}

		});

		tlContest
			.set(['.jls-txt-1', '.jls-txt-2', '.jls-txt-3', '.jls-txt-4', '.jls-txt-5'], { scaleX: 0, transformOrigin: 'center center' })
			.to(['.jls-stage-1', '.jls-txt-1', '.jls-txt-2', '.jls-txt-3', '.jls-txt-4', '.jls-txt-5'], {
				scaleX: 1, autoAlpha: 1, onComplete: () => {
					ShowPreClick.floatBalloons('.jls-balloon-1');
					ShowPreClick.floatBalloons('.jls-balloon-2');
					ShowPreClick.floatBalloons('.jls-balloon-3');
					ShowPreClick.floatBalloons('.jls-balloon-4');
					ShowPreClick.floatFlags('.jls-flags-2');
				}
			})
			.set(['.jls-txt-6', '.jls-txt-7', '.jls-txt-8', '.jls-txt-9', '.jls-txt-10', '.jls-txt-11'], { scaleX: 0, transformOrigin: 'center center' })
			.to(['.jls-txt-1', '.jls-txt-2', '.jls-txt-3', '.jls-txt-4', '.jls-txt-5'], { delay: 2, scaleY: 0 })
			.to(['.jls-balloon-5', '.jls-balloon-6', '.jls-balloon-7', '.jls-balloon-8'], { autoAlpha: 1 }, 'stage2')
			.to(['.jls-stage-2', '.jls-txt-6', '.jls-txt-7', '.jls-txt-8', '.jls-txt-9', '.jls-txt-10', '.jls-txt-11'], {
				scaleX: 1, autoAlpha: 1, onComplete: () => {
					ShowPreClick.floatBalloons('.jls-balloon-5');
				}
			}, 'stage2')
			.set(['.jls-txt-12', '.jls-txt-13', '.jls-txt-14', '.jls-txt-15', '.jls-txt-16', '.jls-txt-17'], { scaleX: 0, transformOrigin: 'center center' })
			.to(['.jls-txt-6', '.jls-txt-7', '.jls-txt-8', '.jls-txt-9', '.jls-txt-10', '.jls-txt-11'], { delay: 3, scaleY: 0 })
			.to(['.jls-balloon-9', '.jls-flags-2', '.jls-flags-3'], { autoAlpha: 1 }, 'stage3')
			.to(['.jls-stage-3', '.jls-txt-12', '.jls-txt-13', '.jls-txt-14', '.jls-txt-15', '.jls-txt-16', '.jls-txt-17', '.jls-footer'], {
				scaleX: 1, autoAlpha: 1, onComplete: () => {
					ShowPreClick.floatFlags('.jls-flags-3');
					ShowPreClick.floatFlags('.jls-flags-4');
				}
			}, 'stage3')



		setTimeout(function () {
			document.querySelector('#JLS-contest-section').setAttribute('role', 'alert');
			document.querySelectorAll('.jls-txt-12')[0].setAttribute('aria-live', 'polite');
			document.querySelectorAll('.jls-txt-13')[0].setAttribute('aria-live', 'polite');
			document.querySelectorAll('.jls-txt-14')[0].setAttribute('aria-live', 'polite');
			document.querySelectorAll('.jls-txt-15')[0].setAttribute('aria-live', 'polite');
			document.querySelectorAll('.jls-txt-16')[0].setAttribute('aria-live', 'polite');
			document.querySelectorAll('.jls-txt-17')[0].setAttribute('aria-live', 'polite');
		}, 5000);


	}
};

var ShowPostClick = {
	init() {
		ShowPostClick.displayOb();

	},

	displayProducts() {
		ShowPostClick.TLproducts = gsap.timeline();
		ShowPostClick.TLproducts
			.set('#multipageWrap', { display: 'block', opacity: 0 })
			.to('#multipageWrap', {
				duration: .5, opacity: 1, onComplete: () => {
					if (window.mpLoad) mpLoad();
					gsap.to('.disclaimer', { duration: .5, display: 'block', backgroundColor: 'transparent' });
				}
			});

	},
	hideOB() {
		gsap.set(['#JLS-contest-section', '#JLS-ob-section'], { display: 'none' });
		gsap.set(['#package-order_section'], { display: 'block' });
		gsap.set(['#multipageWrap'], { paddingTop: '20px' });
		setTimeout(function () {
			gsap.set(['#multipageWrap', '.disclaimer'], { display: 'block' });
			if (window.mpLoad) mpLoad();
		}, 500);
	},

	continueShopping() {
		//ACCESSIBILITY
		document.querySelector('#ally-skip-link').setAttribute('aria-hidden', true);
		document.querySelector('#ally-skip-link').style.display = "none";
		document.querySelector('#ally-skip-link-post').setAttribute('aria-hidden', false);
		document.querySelector('#ally-skip-link-post').style.display = "block";
		gsap.set(['#JLS-contest-section'], { display: 'none' });
		gsap.set(['#package-order_section', '.JLS-ob-section-container'], { display: 'block' });
		gsap.set(['#multipageWrap', '.disclaimer'], { display: 'block' });
		ShowPostClick.displayOb();
		ShowPostClick.tlObSection.progress(1);
	},

	displayOb() {

		ShowPostClick.tlObSection = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			},
			onComplete: () => {
				gsap.set('#JLS-ob-section', { height: 300 })
				ShowPostClick.displayProducts();
			}
		});

		ShowPreClick.floatBalloons('.jls-ob-balloon-1');
		ShowPreClick.floatBalloons('.jls-ob-balloon-2');
		ShowPreClick.floatBalloons('.jls-ob-balloon-3');
		ShowPreClick.floatFlags('.jls-ob-flags-1');

		ShowPostClick.tlObSection
			.set(['#package-order_section'], { backgroundColor: '#eb2019', top: 1300, zIndex: 15 })
			.set('#JLS-ob-section', { display: 'block' })
			.to('#package-order_section', {
				duration: 1, top: 0, onComplete: () => {
					gsap.set('#JLS-contest-section', { display: 'none' });
				}
			})
			.set(['body'], { backgroundColor: '#eb2019' })
			.set('.jls-txt-20', { scaleX: 0, transformOrigin: 'center center' })
			.set(['.jls-txt-18', '.jls-txt-19'], { delay: 2, scaleY: 0 })
			.to(['.jls-ob-balloon-4', '.jls-ob-balloon-5', '.jls-ob-balloon-6', '.jls-ob-balloon-7'], { autoAlpha: 1 }, 'stage2')
			.to(['.jls-ob-stage-2', '.jls-txt-20'], {
				scaleX: 1, autoAlpha: 1, onComplete: () => {

					setTimeout(function () {
						document.querySelector('#jls-percent').innerHTML = '30%';
					}, 1000)
					setTimeout(function () {
						document.querySelector('#jls-percent').innerHTML = '40%';
					}, 2000)


				}
			}, 'stage2')
			.to(['.jls-txt-21', '.jls-txt-22', '.jls-txt-23'], { delay: 3, scaleX: 0, transformOrigin: 'center center' })
			.to(['.jls-txt-21', '.jls-txt-22', '.jls-txt-23'], {
				autoAlpha: 1, scaleX: 1, onComplete: () => {
					ShowPreClick.floatBalloons('.jls-ob-balloon-4');
					ShowPreClick.floatBalloons('.jls-ob-balloon-5');
					ShowPreClick.floatBalloons('.jls-ob-balloon-6');
				}
			})
			.set(['.jls-txt-24', '.jls-txt-25', '.jls-txt-26', '.jls-txt-27'], { scaleX: 0, transformOrigin: 'center center' })
			.to(['.jls-txt-20', '.jls-txt-21', '.jls-txt-22', '.jls-txt-23'], { delay: 3, scaleY: 0 })
			.to(['.jls-ob-balloon-8', '.jls-ob-balloon-9', '.jls-ob-flags-2', '.jls-ob-flags-3'], { autoAlpha: 1 }, 'stage3')
			.to(['.jls-ob-stage-3', '.jls-txt-24', '.jls-txt-25', '.jls-txt-26', '.jls-txt-27'], {
				scaleX: 1, autoAlpha: 1, onComplete: () => {
					ShowPostClick.displayProducts();
				}
			}, 'stage3')


		setTimeout(function () {
			document.querySelector('#JLS-ob-section').setAttribute('role', 'alert');
		}, 7000);
	}

};

//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {

	// fUpdatePersonalization();
	// getUserSegmentCode();

	//ACCESSIBILITY
	var skipLinks = document.querySelectorAll('.ally-skip-links');
	for (var i = 0; i < skipLinks.length; i++) {
		document.querySelectorAll('.ally-skip-links')[i].addEventListener('click', function (event) {
			var id = this.getElementsByTagName('a')[0].getAttribute('href');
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
	// pkgCookie = _packageGetValue("JLS_Start");

	// if (!pkgCookie) {
	ShowPreClick.init();

	var buttonClick = document.querySelectorAll('.jls-button');
	for (var i = 0; i < buttonClick.length; i++) {
		buttonClick[i].addEventListener('click', function (event) {
			event.preventDefault();
			//remove event click to avoid issues with double click:
			event.target.removeEventListener(event.type, arguments.callee);
			this.style.cursor = 'default';

			gsap.killTweensOf('.jls-button');

			// $('html, body').animate({scrollTop:0}, 400);

			//Set the session storage... if necessary
			// _packageSetValue("JLS_Start", true);

			//HIDE OB when set via admin/xml 
			// var OBvisibility = spectrumContest[0][0].OBvisibility;
			// if (typeof OBvisibility !== 'undefined') {
			// 	if (OBvisibility == "hideOB") {
			// 		ShowPostClick.hideOB();
			// 	} else {
			// 		if (!SpectrumPackageFacade.UserInfo.IsUserMerchEligible()) {
			// 			_packageFormSubmit()
			// 		} else {
			ShowPostClick.init();
			// 		}

			// 	}
			// }

		});
	}

	// } else {
	// 	//Post click -- user already activated - Show everything & mpLoad....

	// 	//HIDE OB when set via admin/xml 
	// 	var OBvisibility = spectrumContest[0][0].OBvisibility;
	// 	if (typeof OBvisibility !== 'undefined') {
	// 		if (OBvisibility == "hideOB") {
	// 			ShowPostClick.hideOB();
	// 		} else {
	// 			ShowPostClick.continueShopping();

	// 		}
	// 	} else {
	// 		ShowPostClick.continueShopping();
	// 	}

	// }

	document.querySelector("#copyright").innerHTML = new Date().getFullYear();

});

function getUserSegmentCode() {
	/*Get user type (Buyer/Prospects) */
	_packageGetUserType().done(function (userType) {
		//console.log("User: "+userType) 
		switch (userType.toString()) {
			case "buyer":
				//BUYER
				/*Get User's segment code*/
				_packageGetSegment().done(function (segCode) {
					switch (segCode.toString()) {
						case 'BL': case 'LB':
							//console.log("Lapsed");
							setSegment('.jls-lapsed');
							gsap.set('.jls-bg-box-lapsed', { display: 'block' })
							break;
						case 'OFNB':
							//console.log("Preferred");
							setSegment('.jls-offline');
							break;
						case 'BPV2':
							//console.log("Preferred");
							setSegment('.jls-preferred');
							break;
						case 'BPV3':
							//console.log("Preferred Plus");
							setSegment('.jls-preferred-plus');
							break;
						case 'BPP':
							// console.log("Presidential");
							setSegment('.jls-presidential');
							break;
						default:
							// console.log("Balance User");
							setSegment('.jls-balance');
							break;
					}
				}).fail(function (error) {
					// console.log("Failed: "+error)	
					//Failed? Show balance..
					setSegment('.jls-balance');
				})
				/*Get User's segment code*/
				break;
			default:
				//PROSPECTS		
				//  console.log("{Prospects} User");
				setSegment('.jls-prospects');
				break;
		}
	}).fail(function (error) {
		console.log("Failed: " + error);
		setSegment('.jls-balance');
	});
	/*Get user type (Buyer/Prospects)*/

}


function setSegment(val) {
	let segment = document.querySelectorAll(val);
	for (let i = 0; i < segment.length; i++) {
		segment[i].style.display = 'block';
		segment[i].setAttribute('id', 'jls-segment-' + i);
	}
}
