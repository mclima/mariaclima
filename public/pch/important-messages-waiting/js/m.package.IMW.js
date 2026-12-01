//Important Messages Waiting - PKG Mobile JS by MCL - December 2022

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
		document.querySelectorAll('.imw-ellipsis').forEach(element => {
			tlEllipsis
				.set(document.querySelectorAll('.imw-ellipsis'), { opacity: 0.3 })
				.to(element, { duration: .5, opacity: 1, ease: 'none' })
		});


		tlContest
			.to('.imw-yellow-card', {
				delay: 5, duration: 1, scale: 3, autoAlpha: 0, onComplete: () => {
					gsap.set('.imw-yellow-card', { display: 'none' })
				}
			}, 'step')
			.to('.imw-yellow-screen', { delay: 5, duration: 1, autoAlpha: 1 }, 'step')
			.to(['.imw-danielle-bubble', '.imw-first'], { autoAlpha: 1 })
		document.querySelectorAll('.imw-small-ellipsis').forEach(element => {
			tlSmallEllipsis
				.set(document.querySelectorAll('.imw-small-ellipsis'), { opacity: 0.3 })
				.to(element, { duration: .5, opacity: 1, ease: 'none' })
		});
		tlContest
			.to('.imw-first-message', { delay: .5, duration: .2, autoAlpha: 1, width: '207px' }

				, 'step1')
			.to('.imw-ellipsis-wrapper', { autoAlpha: 0 }, 'step1')
			.to('.imw-second', { delay: 1, duration: .2, autoAlpha: 1, width: '207px' }, 'step2')
			.to(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { delay: 1, autoAlpha: 1 }, 'step2')
			.to('.imw-third', { delay: 1, duration: .2, autoAlpha: 1, width: '207px' }, 'step3')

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

			.to(['.imw-emc1-txt-2', '.imw-checkmark', '.imw-footer1'], { visibility: 'visible' })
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
			.to(['.imw-emc2-txt-2', '.imw-checkmark', '.imw-footer2'], { visibility: 'visible' })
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
		const txt11Split = SplitText.create(document.querySelector('.imw-txt-11'), { type: "chars" });//to inject divs in HTML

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
				delay: .5, duration: 1, y: -30, ease: Power1.easeOut, yoyo: true, repeat: 3, onComplete: () => {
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
			.to('.imw-txt-11', { visibility: 'visible' })
			.from(txt11Split.chars, { duration: 0.01, opacity: 0, ease: 'Sine.inOut', stagger: 0.01 })



		setTimeout(function () {
			document.querySelector('#IMW-ob-section').setAttribute('role', 'alert');
		}, 2000);

	}

};

//on DOM Ready
document.addEventListener('DOMContentLoaded', function () {

	gsap.to('#IMW-contest-section', { duration: 0.5, autoAlpha: 1 });


	// if (!pkgCookie) {

	ShowPreClick.animateContest();

	let elements1 = document.querySelector("#imw-button-emc1");
	let elements2 = document.querySelector("#imw-button-emc2");

	elements1.addEventListener("click", function (event) {
		event.preventDefault();

		event.target.removeEventListener(event.type, arguments.callee);

		// if (typeof OBvisibility !== 'undefined') {
		// 	if (OBvisibility == "hideOB") {
		// 		window.scrollTo({ top: 0, behavior: 'smooth' });
		// 		ShowPostClick.hideOB();
		// 	} else {
		// 		if (!SpectrumPackageFacade.UserInfo.IsUserMerchEligible()) {
		// 			_packageFormSubmit();
		// 		} else {
		const defaultTimeline = gsap.timeline();
		defaultTimeline
			.set(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { display: 'none' })
			.set('.IMW_EMC1', { display: 'block', visibility: 'hidden' })
			.to('.IMW_EMC1', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		ShowPostClick.animateEMC1();

		// 		}
		// 	}
		// } else {
		// 	gsap.to('.imw-emc1-button', {
		// 		duration: 1, autoAlpha: 0, onComplete: () => {
		// 			const defaultTimeline = gsap.timeline();
		// 			defaultTimeline
		// 				.set(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { display: 'none' })
		// 				.set('.IMW_EMC1', { display: 'block', visibility: 'hidden' })
		// 				.to('.IMW_EMC1', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		// 			ShowPostClick.animateEMC1();
		// 		}
		// 	})
		// }

	});

	elements2.addEventListener("click", function (event) {
		event.preventDefault();
		event.target.removeEventListener(event.type, arguments.callee);

		// if (typeof OBvisibility !== 'undefined') {
		// 	if (OBvisibility == "hideOB") {
		// 		$('html, body').animate({ scrollTop: 0 }, 1000);
		// 		ShowPostClick.hideOB();
		// 	} else {
		// 		if (!SpectrumPackageFacade.UserInfo.IsUserMerchEligible()) {
		// 			_packageFormSubmit();
		// 		} else {

		const defaultTimeline = gsap.timeline();
		defaultTimeline
			.set(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { display: 'none' })
			.set('.IMW_EMC2', { display: 'block', visibility: 'hidden' })
			.to('.IMW_EMC2', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		ShowPostClick.animateEMC2();

		// 		}
		// 	}
		// } else {
		// 	gsap.to('.imw-emc2-button', {
		// 		duration: 1, autoAlpha: 0, onComplete: () => {
		// 			const defaultTimeline = gsap.timeline();
		// 			defaultTimeline
		// 				.set(['#imw-button-emc1', '#imw-button-emc2', '.imw-footer'], { display: 'none' })
		// 				.set('.IMW_EMC2', { display: 'block', visibility: 'hidden' })
		// 				.to('.IMW_EMC2', { duration: 1, autoAlpha: 1, ease: "none" }, 'step')

		// 			ShowPostClick.animateEMC1();
		// 		}
		// 	})
		// }


	});

	// } else {
	// 	//Post click -- user already activated - Show everything & mpLoad....
	// 	if (OBvisibility == "hideOB") {
	// 		$('html, body').animate({ scrollTop: 0 }, 1000);
	// 		ShowPostClick.hideOB();
	// 	} else {
	// 		if (PathContests.GetContest(0, 0).IsActive || PathContests.GetContest(0, 1).IsActive) {
	// 			ShowPostClick.continueShopping();
	// 		}
	// 	}


	// }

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

