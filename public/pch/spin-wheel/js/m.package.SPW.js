//Entry Thank You Spin of the Wheel - V1.0 - Pkg Mobile CSS by Maria Lima - 06/20/18*/
//2018.10.30 - PPLUS updates, MCL

document.addEventListener('DOMContentLoaded', function () {

	TweenMax.to('#mSPW-contest_section', 0.5, { autoAlpha: 1 });

	showPreClick.init();

	document.querySelectorAll('.mspw-button').forEach(function (item) {
		item.addEventListener("click", function (event) {
			event.preventDefault();
			showPostClick.init();
		});

	});

	// document.querySelector("#copyright").innerHTML = new Date().getFullYear();		
});

var showPreClick = {

	init: function () {
		var self = this;
		self.animatePings();
		self.animateGoldWheel();
	},

	animatePings: function () {
		var ping = function () {
			var counter = Math.floor(Math.random() * 3) + 1
			var tl = new TimelineMax();
			tl.to(('.mspw-ping' + counter), 0.33, { opacity: 0 })
				.to(('.mspw-ping' + counter), 0.33, { opacity: 1 });

		};
		showPreClick.pingAnimated = setInterval(ping, 150);
	},
	animateGoldWheel: function () {
		var self = this;
		var numbersWrapper = document.querySelectorAll(".mspw-entry-container")[0];
		var list = document.querySelectorAll("ul.mspw-entries")[0];
		var clonedList = list.cloneNode(true);
		var listHeight = 0;
		var speed = 0.2;
		var spin3x;
		var spin5x;
		var loop = 0;
		var tl = new TimelineMax({
			repeat: 6, onRepeat: function () {
				TweenLite.to(tl, 1, { timeScale: tl.timeScale() * 0.5 });
				if (loop === 5) {
					TweenMax.delayedCall(5, self.animateReveal);
				}
				loop++;

			}, onComplete: function () {

				TweenMax.to(list, 2, { rotation: 0.01, y: -25, ease: Bounce.easeOut });
			}
		});

		document.querySelectorAll("ul.mspw-entries li").forEach(function (value, index) {
			listHeight += value.offsetHeight;
		});

		list.append(clonedList)
		list.style.height = listHeight + "px";
		clonedList.classList.add("mspw-cloned");
		numbersWrapper.append(clonedList)

		var randomX = Math.floor(Math.random() * 100) + 1; // returns a number between 1 and 100

		if (randomX >= 1 && randomX <= 40) {
			spin3x = true;
			spin5x = false;
		} else {
			spin3x = false;
			spin5x = true;
		}


		if (spin3x) {
			document.querySelector('.mspw-x1').innerHTML = '5<span>x</span>';
			document.querySelector('.mspw-x2').innerHTML = '3<span>x</span>';
			document.querySelector('.mspw-3xEntries').style.display = 'block';
		} else if (spin5x) {
			document.querySelector('.mspw-x1').innerHTML = '3<span>x</span>';
			document.querySelector('.mspw-x2').innerHTML = '5<span>x</span>';
			document.querySelector('.mspw-5xEntries').style.display = 'block';
		}

		tl.fromTo(list, speed, { rotation: 0.01, y: -listHeight }, { force3D: true, y: 0, ease: Linear.easeNone }, 0)
			.fromTo(clonedList, speed, { rotation: 0.01, y: 0 }, { force3D: true, y: listHeight, ease: Linear.easeNone }, 0);
	},

	animateReveal: function () {
		var reveal = '.mspw-reveal';
		var title = '.mspw-title';
		var ping1 = '.mspw-ping1';
		var ping = '.mspw-reveal-ping';
		var tl = new TimelineMax();

		tl.set(reveal, { display: 'block', opacity: 0 })
			.fromTo(reveal, 0.75, { y: -500 }, {
				autoAlpha: 1, y: 10, onComplete: function () {

					clearInterval(showPreClick.pingAnimated);
					TweenMax.to([title, ping1], 0.5, { autoAlpha: 0 });
					var tl1 = new TimelineMax({ repeat: -1 });
					tl1.to(ping, 0.33, { opacity: 0 })
						.to(ping, 0.33, { opacity: 1 });

				}
			});
	}

};

var showPostClick = {

	init: function () {
		var self = this;
		self.scrollToOB();
	},

	scrollToOB: function () {
		var self = this;
		var button = '.mspw-button';
		var description4 = '.mspw-description4';
		var arrow = '.mspw-green-arrow';
		var orderSection = '#mSPW-order_section';
		var obSection = '#mSPW-ob_section';
		var tl = new TimelineMax();

		tl.to(button, 0.5, {
			autoAlpha: 0, onComplete: function () {
				TweenMax.set(button, { display: 'none' })
			}
		});
		tl.to([description4, arrow], 0.5, { autoAlpha: 1 })
			.set(orderSection, { display: 'block' })
			.set(obSection, { display: 'block', opacity: 0 })
			.to(obSection, 0.5, {
				autoAlpha: 1, delay: 1, onComplete: function () {
					window.scrollTo({ top: document.querySelector("#mSPW-order_section").offsetTop, behavior: 'smooth' });
					self.animateSilverWheel();
				}
			});
	},

	animateSilverWheel: function () {
		var self = this;
		var numbersWrapper = document.querySelectorAll(".mspw-percentages-container")[0];
		var list = document.querySelectorAll("ul.mspw-percentages")[0];
		var clonedList = list.cloneNode(true);
		var listHeight = 0;
		var speed = 0.2;
		var loop = 0;
		var tl = new TimelineMax({
			repeat: 6, onRepeat: function () {
				TweenLite.to(tl, 1, { timeScale: tl.timeScale() * 0.5 });
				if (loop === 5) {
					TweenMax.delayedCall(4.5, self.animateSavings);
				}
				loop++;

			}, onComplete: function () {

				TweenMax.to(list, 2, { rotation: 0.01, y: -20, ease: Bounce.easeOut });
			}
		});

		document.querySelectorAll("ul.mspw-percentages li").forEach(function (value, index) {
			listHeight += value.offsetHeight;
		});


		list.append(clonedList)
		list.style.height = listHeight + "px";
		clonedList.classList.add("mspw-cloned");
		numbersWrapper.append(clonedList)

		tl.fromTo(list, speed, { rotation: 0.01, y: -listHeight }, { force3D: true, y: 0, ease: Linear.easeNone }, 0)
			.fromTo(clonedList, speed, { rotation: 0.01, y: 0 }, { force3D: true, y: listHeight, ease: Linear.easeNone }, 0);

	},

	animateSavings: function () {
		var self = this;
		var savings2 = '.mspw-savings2';
		var percentages = '.mspw-50Perc';
		var description1 = '.mspw-50Perc-description1';
		var description2 = '.mspw-50Perc-description2';
		var tl = new TimelineMax();

		tl.set(percentages, { display: 'block' })
			.to(percentages, 0.75, { top: '0px' })
			.to(description1, 0.75, { autoAlpha: 1, delay: 0.5 })
			.to(description2, 0.75, {
				autoAlpha: 1, onComplete: function () {
					showPostClick.displayMultipage();
				}
			});
	},

	displayMultipage: function () {

		var tl = new TimelineMax(),
			displayMultiPage = function () {
				if (window.mpLoad) mpLoad();
			};

		tl.fromTo('#multipageWrap', 0.5, { display: 'block', opacity: 0 }, { opacity: 1 })
			.fromTo('.disclaimer', 0.5, { display: 'block', opacity: 0 }, { opacity: 1, onComplete: displayMultiPage });
	}

};

