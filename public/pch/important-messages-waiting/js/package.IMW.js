//Important Messages Waiting - Pkg Desktop JS by MCL - December 2022

const IMWclock = {

	init(el) {
		IMWclock.options = {
			// 'timeStamp': new Date(SERVER_DATETIME).getTime(),
			'timeStamp': new Date().getTime(),
			'counter': 0,
			'currentTime': 0
		};
		IMWclock.setClock(el);

	},

	setTime(el) {
		let gapTime;
		let hours;
		let minutes;
		// let seconds;
		let localTime = +Date.now();
		let currentTime;
		let session = "AM";

		IMWclock.options.currentTime = (IMWclock.options.counter === 0) ? IMWclock.options.timeStamp : (IMWclock.options.currentTime + 1000);

		gapTime = parseInt(IMWclock.options.currentTime) - parseInt(localTime);

		currentTime = new Date(+Date.now() + gapTime);

		// console.log(currentTime.getHours()  + ' : '+  currentTime.getMinutes() +  ' : ' + currentTime.getSeconds())

		hours = currentTime.getHours();
		minutes = currentTime.getMinutes();
		// seconds = currentTime.getSeconds();

		if (hours == 0) {
			hours = 12;
		}

		if (hours > 12) {
			hours = hours - 12;
			session = "PM";
		}

		hours = (hours < 10) ? "0" + hours : hours;
		minutes = (minutes < 10) ? "0" + minutes : minutes;
		// seconds = (seconds < 10) ? "0" + seconds : seconds;

		document.querySelector('#imw-clock').innerHTML = `${hours}:${minutes} ${session}`;

		IMWclock.options.counter = IMWclock.options.counter + 1;

	},

	setClock(el) {

		let clock = setInterval(function () {
			IMWclock.setTime(el);
		}, 1000);


		IMWclock.clock = clock;
		IMWclock.setTime(el);
	}
}

const ShowPreClick = {
	init() {
	},

	animateContest() {

		const tlContest = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			},
			onComplete: () => {
				const tlButton = gsap.timeline({
					defaults: {
						duration: .33,
						ease: Sine.easeInOut
					},
					repeat: -1,
					repeatDelay: 2,
				});
				tlButton
					.to('#imw-button-emc1', { scale: 1.05 })
					.to('#imw-button-emc1', { scale: 1 })
					.to('#imw-button-emc1', { scale: 1.05 })
					.to('#imw-button-emc1', { scale: 1 })
					.to('#imw-button-emc2', { scale: 1.05 })
					.to('#imw-button-emc2', { scale: 1 })
					.to('#imw-button-emc2', { scale: 1.05 })
					.to('#imw-button-emc2', { scale: 1 })
			}
		});

		const tlEllipsis = gsap.timeline({
			repeat: -1
		})
		const tlSmallEllipsis = gsap.timeline({
			repeat: 2
		})

		gsap.to('.imw-circle', 0.75, { backgroundPosition: '-4939px 0', ease: SteppedEase.config(11) })

		document.querySelectorAll('.imw-ellipsis').forEach(element => {
			tlEllipsis
				.set(document.querySelectorAll('.imw-ellipsis'), { opacity: 0.3 })
				.to(element, { duration: .5, opacity: 1, ease: 'none' })
		});


		tlContest
			.to('.imw-yellow-card', {
				delay: 7, duration: 1, scale: 3, autoAlpha: 0, onComplete: () => {
					gsap.set('.imw-yellow-card', { display: 'none' })
				}
			})
			.to(['.imw-danielle-bubble', '.imw-first'], {
				autoAlpha: 1, onStart: () => {
					IMWclock.init(document.querySelector('#imw-clock'));
				}
			})

		document.querySelectorAll('.imw-small-ellipsis').forEach(element => {
			tlSmallEllipsis
				.set(document.querySelectorAll('.imw-small-ellipsis'), { opacity: 0.3 })
				.to(element, { duration: .5, opacity: 1, ease: 'none' })
		});

		tlContest
			.to('.imw-first-message', {
				delay: .5, duration: .2, autoAlpha: 1, width: '300px', onStart: () => {
					document.querySelector('#imw-stamp').innerHTML = document.querySelector('#imw-clock').innerHTML;
					gsap.set(['.imw-screen-email-notification', '.imw-exclamation'], {
						visibility: 'visible', onComplete: () => {
							document.querySelectorAll('.imw-exclamation')[0].classList.add('wobble-hor-bottom');
						}
					})

				}
			}, 'step1')
			.to('.imw-ellipsis-wrapper', { autoAlpha: 0 }, 'step1')
			.to('.imw-second', {
				delay: 1, duration: .2, autoAlpha: 1, width: '300px', onStart: () => {
					document.querySelector('#imw-stamp').innerHTML = document.querySelector('#imw-clock').innerHTML;
				}
			}, 'step2')
			.to(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { delay: 1, autoAlpha: 1 }, 'step2')
			.to('.imw-third', {
				delay: 1, duration: .2, autoAlpha: 1, width: '300px', onStart: () => {
					document.querySelector('#imw-stamp').innerHTML = document.querySelector('#imw-clock').innerHTML;
				}
			}, 'step3')

		setTimeout(function () {
			document.querySelectorAll('.imw-yellow-card')[0].setAttribute('role', 'alert');
		}, 3000);


	}
};

const ShowPostClick = {
	init: function () {
	},

	animateEMC1() {
		ShowPostClick.tlEMC1 = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			}
		});

		const txt2Split = SplitText.create(document.querySelector('.imw-emc1-txt-2'), { type: "chars" });//to inject divs in HTML

		ShowPostClick.tlEMC1

			.to(['.imw-emc1-txt-2', '.imw-checkmark'], { visibility: 'visible' })
			.to('.imw-checkmark', 0.4, { backgroundPosition: '-340px 0', ease: SteppedEase.config(5) })
			.from(txt2Split.chars, {
				duration: 0.02, opacity: 0, ease: 'Sine.inOut', stagger: 0.03, onComplete: () => {
					ShowPostClick.displayObSection();
				}
			})

		setTimeout(function () {
			document.querySelectorAll('.IMW_EMC1')[0].setAttribute('role', 'alert');
		}, 2000);

	},

	animateEMC2() {
		ShowPostClick.tlEMC2 = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			}
		});

		const txt2Split = SplitText.create(document.querySelector('.imw-emc2-txt-2'), { type: "chars" });//to inject divs in HTML

		ShowPostClick.tlEMC2
			.to(['.imw-emc2-txt-2', '.imw-checkmark'], { visibility: 'visible' })
			.to('.imw-checkmark', 0.4, { backgroundPosition: '-340px 0', ease: SteppedEase.config(5) })
			.from(txt2Split.chars, {
				duration: 0.02, opacity: 0, ease: 'Sine.inOut', stagger: 0.03, onComplete: () => {
					ShowPostClick.displayObSection();
				}
			})



		setTimeout(function () {
			document.querySelectorAll('.IMW_EMC2')[0].setAttribute('role', 'alert');
		}, 2000);

	},

	hideOB: function () {
		gsap.set(['#IMW-contest-section', '#IMW-ob-section'], { display: 'none' });
		gsap.set('#package-order_section', { display: 'block' });
		gsap.set('#multipageWrap', { paddingTop: 0, marginTop: '25px' });

		ShowPostClick.displayProducts();
	},

	continueShopping: function () {

		gsap.set('#IMW-contest-section', { display: 'none' })
		_packageTestPathContestsReady().done(function (result) {
			console.log(result.IsValid);
			if (result.IsValid) {
				if (PathContests.GetContest(0, 0).IsActive) { //EMC1
					ShowPostClick.displayObSection();
					ShowPostClick.tlObSection.progress(1);
				} else if (PathContests.GetContest(0, 1).IsActive) { //EMC2
					ShowPostClick.displayObSection();
					ShowPostClick.tlObSection.progress(1);
				}

			}
		});

	},


	displayProducts: function () {
		ShowPostClick.TLproducts = gsap.timeline();
		ShowPostClick.TLproducts.set(['#multipageWrap', '.disclaimer'], { display: 'block', visibility: 'hidden' });
		ShowPostClick.TLproducts.to('#multipageWrap', {
			duration: 0.5, autoAlpha: 1, onComplete: () => {
				if (window.mpLoad) mpLoad();
				setTimeout(function () {
					ShowPostClick.TLproducts.to('.disclaimer', { duration: 0.5, autoAlpha: 1 });
				}, 2000);
			}
		});
	},

	displayObSection: function () {
		ShowPostClick.tlObSection = gsap.timeline({
			defaults: {
				duration: .33,
				ease: Sine.easeInOut
			},
			onComplete: () => {
				ShowPostClick.displayProducts();
			}

		});

		const txt10Split = SplitText.create(document.querySelector('.imw-txt-10'), { type: "chars" });//to inject divs in HTML

		ShowPostClick.tlObSection
			.set('#package-order_section', { delay: 1, minHeight: 2500, display: 'block', y: 1500 })
			.to('#package-order_section', {
				duration: 1, y: 0, ease: 'none', onComplete: () => {
					window.scrollTo({ top: 0, behavior: 'smooth' });
				}
			})
			.set('#IMW-contest-section', {
				onComplete: () => {
					gsap.set('#IMW-contest-section', { display: 'none' })
				}
			})
			.set('.imw-arrows', { visibility: 'visible' })
			.fromTo('.imw-arrows', { y: 0 }, {
				duration: .5, y: -30, ease: Power1.easeOut, yoyo: true, repeat: 3, onComplete: () => {
					gsap.set('.imw-arrows', { y: 0 })
				}
			}, 'step')
			.set('.imw-bege-panel', {
				visibility: 'visible', onComplete: () => {
					document.querySelectorAll('.imw-bege-panel')[0].classList.add('slide-in-elliptic-top-fwd');
				}
			}, 'step')
			.to('.imw-txt-10', { visibility: 'visible' })
			.from(txt10Split.chars, { duration: 0.01, opacity: 0, ease: 'Sine.inOut', stagger: 0.01 })



		setTimeout(function () {
			document.querySelector('#IMW-ob-section').setAttribute('role', 'alert');
		}, 2000);

	}

};

//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {
	//Get the session storage variable... Please make the storage variable name unique for this package.
	// pkgCookie = _packageGetValue("IMW_Start");

	gsap.to('#IMW-contest-section', { duration: 0.5, autoAlpha: 1 });

	// if (!pkgCookie) {

	ShowPreClick.animateContest();

	let elements1 = document.querySelector("#imw-button-emc1");
	let elements2 = document.querySelector("#imw-button-emc2");

	elements1.addEventListener("click", function (event) {
		// alert("click el1")
		event.preventDefault();

		event.target.removeEventListener(event.type, arguments.callee);

		const defaultTimeline = gsap.timeline();
		defaultTimeline
			.set(['#imw-button-emc1', '#imw-button-emc2'], { display: 'none' })
			.set('.IMW_EMC1', { display: 'block', visibility: 'hidden' })
			.to('.IMW_EMC1', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		ShowPostClick.animateEMC1();

	});
	elements2.addEventListener("click", function (event) {
		// alert("click el2")
		event.preventDefault();
		event.target.removeEventListener(event.type, arguments.callee);

		const defaultTimeline = gsap.timeline();
		defaultTimeline
			.set(['#imw-button-emc1', '#imw-button-emc2'], { display: 'none' })
			.set('.IMW_EMC2', { display: 'block', visibility: 'hidden' })
			.to('.IMW_EMC2', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		ShowPostClick.animateEMC2();

	});

	document.querySelector("#copyright").innerHTML = new Date().getFullYear();
});

function IMW_Default_control() {

	let elements1 = document.querySelector("#imw-button-emc1");
	let elements2 = document.querySelector("#imw-button-emc2");

	for (let i = 0; i < elements1.length; i++) {
		elements1[i].addEventListener("click", function (event) {
			event.preventDefault();
			const defaultTimeline = gsap.timeline();
			defaultTimeline
				.set(['#imw-button-emc1', '#imw-button-emc2'], { display: 'none' })
				.set('.IMW_EMC1', { display: 'block', visibility: 'hidden' })
				.to('.IMW_EMC1', { duration: 1, autoAlpha: 1, ease: "none" })

			ShowPostClick.animateEMC1();
		});
	}

	for (let i = 0; i < elements2.length; i++) {
		elements2[i].addEventListener("click", function (event) {
			event.preventDefault();
			const defaultTimeline = gsap.timeline();
			defaultTimeline
				.set(['#imw-button-emc1', '#imw-button-emc2'], { display: 'none' })
				.set('.IMW_EMC2', { display: 'block', visibility: 'hidden' })
				.to('.IMW_EMC2', { duration: 1, autoAlpha: 1, ease: "none" })

			ShowPostClick.animateEMC2();

		});
	}

}
