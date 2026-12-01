//Entry Thank You Spin of the Wheel - V1.0 - Pkg Mobile CSS by Maria Lima - 06/20/18*/
//2018.10.30 - PPLUS updates, MCL

$(document).ready(function () {

    TweenMax.to('#SPW-contest_section', 0.5, { autoAlpha: 1 });

    loadContest();

    $("#copyright").html(new Date().getFullYear());

});


function loadContest() {

    showPreClick.init();

    $('.spw-button').on('click', function (ev) {
        ev.preventDefault();
        showPostClick.init();
    });
}

var showPreClick = {

    init: function () {
        var self = this;
        self.animatePings();
        self.animateStage();
        self.animateLights();
        self.animateGoldWheel();

        self.helper.playSound("images/mp3/game-show-main-theme.mp3");
    },

    animateStage: function () {
        var stars = $('.spw-star');
        var dollars = $('.spw-dollar');

        var randomize = function (min, max) {
            return min + Math.random() * (max - min)
        };

        var animateEl = function (elm) {
            var tl = new TimelineMax({
                repeat: -1
            });
            tl.to(elm, randomize(1, 2), {
                y: '+=750', opacity: randomize(.2, .9), scale: randomize(2, .25), ease: Linear.easeNone, onComplete: function () {
                    $(elm).css('top', '0');
                }
            }, 'element')
                .to(elm, randomize(1, 2), { x: '+=100', rotation: randomize(360, -360), rotationZ: randomize(0, 180), yoyo: true, ease: Sine.easeInOut }, 'element')
                .to(elm, randomize(2, 8), { rotationX: randomize(0, 60), rotationY: randomize(0, 60), yoyo: true, ease: Sine.easeInOut }, 'element');
        };

        stars.each(function (index, value) {
            animateEl($(this));
        });
        dollars.each(function (index, value) {
            animateEl($(this));
        });

    },

    animatePings: function () {
        var ping = function () {
            var counter = Math.floor(Math.random() * 3) + 1
            var tl = new TimelineMax();
            tl.to($('.spw-ping' + counter), 0.33, { opacity: 0 })
                .to($('.spw-ping' + counter), 0.33, { opacity: 1 });

        };
        showPreClick.pingAnimated = setInterval(ping, 150);
    },

    animateLights: function () {
        var lights = $('.spw-wheel-frame');
        TweenMax.to(lights, 1, { backgroundPosition: "-9702px 0", ease: SteppedEase.config(22), repeat: -1 });

    },

    animateGoldWheel: function () {
        var self = this;
        var numbersWrapper = $(".spw-entry-container");
        var list = numbersWrapper.find("ul.spw-entries");
        var clonedList = list.clone();
        var listHeight = 0;
        var speed = 0.2;
        var spin3x;
        var spin5x;
        var danielle = $('.spw-danielle');
        var loop = 0;
        var tl = new TimelineMax({
            repeat: 10, onRepeat: function () {
                TweenLite.to(tl, 1, { timeScale: tl.timeScale() * 0.7 });
                if (loop === 9) {
                    TweenMax.delayedCall(4, function () {
                        TweenMax.set(danielle, { backgroundImage: 'url(images/spw-danielle2.png' });
                        self.helper.playSound("images/mp3/applause.mp3");
                    });
                    TweenMax.delayedCall(5, self.animateReveal);
                }
                loop++;

            }, onComplete: function () {

                TweenMax.staggerTo(list, 2, { rotation: 0.01, y: -50, ease: Bounce.easeOut });
            }
        });

        list.find("li").each(function (i) {
            listHeight += $(this, i).outerHeight(true);

        });

        list.add(clonedList).css({
            "height": listHeight + "px"
        });

        clonedList.addClass("spw-cloned").appendTo(numbersWrapper);

        var randomX = Math.floor(Math.random() * 100) + 1; // returns a number between 1 and 100

        if (randomX >= 1 && randomX <= 40) {
            spin3x = true;
            spin5x = false;
        } else {
            spin3x = false;
            spin5x = true;
        }

        if (spin3x) {
            $('.spw-x1').html('5<span>x</span>');
            $('.spw-x2').html('3<span>x</span>');
            $('.spw-3xEntries').css('display', 'block');
            $('.spw-3xEntries .spw-description0').css('display', 'block');
        } else if (spin5x) {
            $('.spw-x1').html('3<span>x</span>');
            $('.spw-x2').html('5<span>x</span>');
            $('.spw-5xEntries').css('display', 'block');
            $('.spw-5xEntries .spw-description0').css('display', 'block');
        }

        self.helper.playSound("images/mp3/spin.mp3");

        tl.fromTo(list, speed, { rotation: 0.01, y: -listHeight }, { force3D: true, y: 0, ease: Linear.easeNone }, 0)
            .fromTo(clonedList, speed, { rotation: 0.01, y: 0 }, { force3D: true, y: listHeight, ease: Linear.easeNone }, 0);
    },

    animateReveal: function () {
        var reveal = $('.spw-reveal');
        var title = $('.spw-title');
        var ping1 = $('.spw-ping1');
        var ping = $('.spw-reveal-ping');
        var danielle = $('.spw-danielle');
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
    },

    helper: {
        playSound: function (string) {
            audio = document.createElement('audio');
            audio.src = string;

            if (string === "images/sfx/bgMusic56kbps.mp3") {
                audio.loop = true;
            }

            if (audio.paused) {
                TweenLite.set(audio, { volume: 0, playbackRate: 0.5 });
                TweenLite.to(audio, 1, { volume: 1, playbackRate: 1 });
                audio.play();
            }
        }
    }
};

var showPostClick = {

    init: function () {
        var self = this;
        var stars = $('.spw-star');
        var dollars = $('.spw-dollar');
        self.scrollToOB();
        self.animateOBLights();

        TweenLite.killTweensOf($(stars));
        TweenLite.killTweensOf($(dollars));
    },

    animateOBLights: function () {
        var lights = $('.spw-wheel-frame-silver');

        TweenMax.delayedCall(3, function () {
            TweenMax.to(lights, 1, { backgroundPosition: "-9702px 0", ease: SteppedEase.config(22), repeat: -1 });
        });

    },

    scrollToOB: function () {
        var self = this;
        var button = $('.spw-button');
        var description4 = $('.spw-description4');
        var arrow = $('.spw-green-arrow');
        var orderSection = $('#SPW-order_section');
        var obSection = $('#SPW-ob_section');
        var tl = new TimelineMax();

        tl.to(button, 0.5, {
            autoAlpha: 0, onComplete: function () {
                $(button).css('display', 'none');
            }
        });
        tl.to([description4, arrow], 0.5, { autoAlpha: 1 })
            .set(orderSection, { display: 'block' })
            .set(obSection, { display: 'block', opacity: 0 })
            .to(obSection, 0.5, {
                autoAlpha: 1, delay: 1, onComplete: function () {
                    doTheScroll('#SPW-order_section', 0, 1000);
                    self.animateSilverWheel();
                }
            });
    },

    animateSilverWheel: function () {
        var self = this;
        var numbersWrapper = $(".spw-percentages-container");
        var list = numbersWrapper.find("ul.spw-percentages");
        var clonedList = list.clone();
        var listHeight = 0;
        var speed = 0.2;
        var loop = 0;
        var tl = new TimelineMax({
            repeat: 10, onRepeat: function () {
                TweenLite.to(tl, 1, { timeScale: tl.timeScale() * 0.7 });
                if (loop === 8) {
                    TweenMax.delayedCall(3.5, self.animateSavings);
                }
                loop++;

            }, onComplete: function () {

                TweenMax.staggerTo(list, 2, { rotation: 0.01, y: -50, ease: Bounce.easeOut });
                showPreClick.helper.playSound("images/mp3/chaching.mp3");
            }
        });

        list.find("li").each(function (i) {
            listHeight += $(this, i).outerHeight(true);
        });

        list.add(clonedList).css({
            "height": listHeight + "px"
        });

        clonedList.addClass("spw-percentages-cloned").appendTo(numbersWrapper);

        showPreClick.helper.playSound("images/mp3/spin.mp3");

        tl.fromTo(list, speed, { rotation: 0.01, y: -listHeight }, { force3D: true, y: 0, ease: Linear.easeNone }, 0)
            .fromTo(clonedList, speed, { rotation: 0.01, y: 0 }, { force3D: true, y: listHeight, ease: Linear.easeNone }, 0);

    },

    animateSavings: function () {
        var self = this;
        var savings2 = $('.spw-savings2');
        var percentages = $('.spw-50Perc');
        var description1 = $('.spw-50Perc-description1');
        var description2 = $('. d');
        var tl = new TimelineMax();
        tl.to(savings2, 0.5, {
            autoAlpha: 0, scale: 0, onComplete: function () {
                $(savings2).css('display', 'none');
                TweenMax.set(percentages, { display: 'block', scale: 0 });
            }
        })
            .to(percentages, 0.5, { autoAlpha: 1, scale: 1 })
            .to(description1, 0.75, { autoAlpha: 1, delay: 0.75 })
            .to(description2, 0.75, {
                autoAlpha: 1, onComplete: function () {
                    showPostClick.displayMultipage();
                }
            });
    },

    displayMultipage: function () {
        var tl = new TimelineMax()
        var displayMultiPage = function () {
            if (window.mpLoad) mpLoad();
        };
        tl.fromTo('#multipageWrap', 0.5, { display: 'block', opacity: 0 }, { opacity: 1 })
            .fromTo('#disclaimersWrap', 0.5, { display: 'block', opacity: 0 }, { opacity: 1, onComplete: displayMultiPage });
    }
};		