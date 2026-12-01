//Presidential Preferred Extra - PKG Mobile JS by MCL - June 2022

var ShowPreClick = {
	init() {
		gsap.to(['#PPE-contest-section', '.ppe-blue-bar'], {
			delay: 0.5, duration: 0.5, autoAlpha: 1, onComplete: () => {
				ShowPreClick.animateContest();
			}
		});


	},

	flipCards() {

		let cardFront1 = document.querySelector('.ppe-2nd-prize-front');
		let cardBack1 = document.querySelector('.ppe-2nd-prize-back');
		let cardFront2 = document.querySelector('.ppe-3rd-prize-front');
		let cardBack2 = document.querySelector('.ppe-3rd-prize-back');

		const tlCard = gsap.timeline({
			defaults: {
				duration: .33,
				ease: "none"
			}
		});

		tlCard
			.set(cardBack1, { delay: 1.25, rotationY: 180, visibility: 'visible' }, 'cardFlip1')
			.to(cardBack1, { delay: 1.25, rotationY: 0 }, 'cardFlip1')
			.to(cardFront1, { delay: 1.25, rotationY: 180 }, 'cardFlip1')
			.set(cardBack2, { delay: .5, rotationY: 180, visibility: 'visible' }, 'cardFlip2')
			.to(cardBack2, { delay: .5, rotationY: 0 }, 'cardFlip2')
			.to(cardFront2, { delay: .5, rotationY: 180 }, 'cardFlip2')

	},

	animateContest() {

		ShowPreClick.tlArrow = gsap.timeline({ repeat: -1 });

		const tlContest = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			}, onComplete: function () {
				setTimeout(function () {
					// doTheScroll('#ppe-blue-bar', 0, 700);
					document.querySelector('#ppe-blue-bar').scrollIntoView({
						behavior: 'smooth'
					});
					ShowPreClick.flipCards();
				}, 1500);

			}
		});

		tlContest
			.set('.ppe-check', { scale: 2, transformOrigin: 'center center', y: -50 })
			.to('.ppe-check', { duration: .75, autoAlpha: 1, scale: 1, y: 0, ease: "back.out(1.7)", stagger: .5 })


		setTimeout(function () {
			document.querySelector('.ppe-blue-bar').setAttribute('role', 'alert');
		}, 2000);

		setTimeout(function () {
			document.querySelector('#PPE-contest-section').setAttribute('role', 'alert');
		}, 6000);


	}
};

var ShowPostClick = {
	init() {
		ShowPostClick.myIndex = 0;//slideshow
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
		gsap.set(['#PPE-contest-section', '#PPE-ob-section'], { display: 'none' });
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
		gsap.set(['#PPE-contest-section'], { display: 'none' });
		gsap.set(['#package-order_section', '.PPE-ob-section-container'], { display: 'block' });
		gsap.set(['#multipageWrap', '.disclaimer'], { display: 'block' });
		ShowPostClick.displayOb();
		ShowPostClick.tlObSection.progress(1);
		ShowPostClick.timeline.progress(1);
	},

	animateSlides() {

		ShowPostClick.timeline = gsap.timeline();

		let x = document.getElementsByClassName("ppe-slide");
		for (let i = 0; i < x.length; i++) {
			ShowPostClick.timeline.set(x[i], { display: 'none' })
		}
		ShowPostClick.myIndex++;
		if (ShowPostClick.myIndex > x.length) { ShowPostClick.myIndex = 1 }
		ShowPostClick.timeline.to(x[ShowPostClick.myIndex - 1], { duration: .8, display: 'block', opacity: 1, ease: Power0.easeNone })

		setTimeout(ShowPostClick.animateSlides, 1000);

	},

	animateShine() {
		ShowPostClick.tlShine = gsap.timeline({
			defaults: {
				duration: 2,
				ease: Sine.easeInOut
			},
			repeat: -1,
			repeatDelay: 1
		});

		ShowPostClick.tlShine
			.set('.ppe-shine', { x: -2500 })
			.to('.ppe-shine', { x: 2500 })


	},

	displayOb() {

		ShowPostClick.tlObSection = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			},
			onComplete: () => {
				ShowPostClick.animateSlides();
				ShowPostClick.animateShine();
				ShowPostClick.displayProducts();
			}
		});

		ShowPostClick.tlObSection
			.to(['#PPE-contest-section', '.ppe-blue-bar'], {
				duration: .5, autoAlpha: 0, onComplete: function () {
					gsap.set(['#PPE-contest-section', '.ppe-blue-bar'], { display: 'none' })
				}
			})
			.set(['#package-order_section', '.ppe-white-bar-container'], { display: 'block', y: 1000 })
			.to(['#package-order_section', '.ppe-white-bar-container'], { duration: .5, y: 0, ease: 'none' })

		setTimeout(function () {
			document.querySelector('.ppe-white-bar-container').setAttribute('role', 'alert');
		}, 2000);

		setTimeout(function () {
			document.querySelector('#PPE-ob-section').setAttribute('role', 'alert');
		}, 10000);
	}

};

//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {

	//ACCESSIBILITY
	var skipLinks = document.querySelectorAll('.ally-skip-links');
	for (var i = 0; i < skipLinks.length; i++) {
		document.querySelectorAll('.ally-skip-links')[i].addEventListener('click', function (event) {
			var id = this.getElementsByTagName('a')[0].getAttribute('href');
			event.preventDefault();
			// doTheScroll(id, 0, 1000);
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

	ShowPreClick.init();

	var buttonClick = document.querySelectorAll('.ppe-button');
	for (var i = 0; i < buttonClick.length; i++) {
		buttonClick[i].addEventListener('click', function (event) {
			event.preventDefault();
			//remove event click to avoid issues with double click:
			event.target.removeEventListener(event.type, arguments.callee);
			this.style.cursor = 'default';

			gsap.killTweensOf('.ppe-button');

			ShowPostClick.init();
		});
	}

	document.querySelector("#copyright").innerHTML = new Date().getFullYear();

});