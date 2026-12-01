//GameshowBP_CC - V1.0 - Pkg Mobile JS by MCL - 03/06/19
//Contest Choice: 50% -- 10x | 30% -- 7x | 20% -- 5x
var ShowPreClick = {

    init: function () {
        TweenMax.to('#GS-contest-section', 0.5, {
            autoAlpha: 1, onComplete: function () {
                $('body').prepend('<div class="gs-overlay"></div>');
                ShowPreClick.animatePreClickElements();
                ShowPreClick.helper.playSound("images/audio/gameshowMusic.mp3");
            }
        });

    },

    playGameShow: function () {
        var container = $('.gs-container');
        var boxes = $(".gs-container .gs-box");
        var len = boxes.length;
        var entries = 3;
        ShowPreClick.TLentries = new TimelineMax({ repeat: -1 });

        for (var i = 0; i < len; i++) {
            ShowPreClick.TLentries.addLabel('label' + i, "+=0.33")
                .call(ShowPreClick.helper.playSound, ["images/audio/highlightingNumbers.mp3"]);
            ShowPreClick.TLentries.to(container, 0.2, { x: '-=129' }, 'label' + i);
            if (i === entries) {
                ShowPreClick.TLentries.set([].slice.call(boxes, 0, entries), { x: 129 * len });
            }
        }
    },

    animatePreClickElements: function () {
        var yellowBar = $('.gs-yellow-bar');
        var ropes = $('.gs-ropes');
        var logo = $('.gs-pch-logo');
        var pinkBar = $('.gs-pink-bar');
        var bigBucks = $('.gs-logo-big-bucks');
        var stage = $('.gs-stage-wrapper');
        var danielle = $('.gs-danielle');
        var button = $('.gs-button');
        var contestDetails = $('.gs-contest-details');
        var header = $('.gs-header0');
        var TLanimation = new TimelineMax();
        TLanimation
            .set([yellowBar, pinkBar], { scaleY: 0 })
            .to(yellowBar, 0.5, { scaleY: 1, autoAlpha: 1 })
            .to(ropes, 0.5, { autoAlpha: 1 }, 'logo')
            .to(logo, 0.5, { top: '38px', autoAlpha: 1 }, 'logo')
            .to(yellowBar, 0.5, {
                delay: 1, scaleY: 0, onComplete: function () {
                    TweenMax.set(yellowBar, { display: 'none' })
                }
            })
            .to(pinkBar, 0.5, { scaleY: 1, autoAlpha: 1 })
            .to([ropes, logo], 0.33, {
                delay: 2, autoAlpha: 0, onComplete: function () {
                    TweenMax.set([ropes, logo], { display: 'none' })
                }
            }, 'pinkBar')
            .to(pinkBar, 0.33, {
                delay: 2, scaleY: 0, onComplete: function () {
                    TweenMax.set(pinkBar, { display: 'none' })
                }
            }, 'pinkBar')
            .set(bigBucks, { scale: 0 })
            .to(bigBucks, 0.33, { scale: 1, transformOrigin: 'center center', ease: Linear.easeNone, autoAlpha: 1 })
            .to(bigBucks, 0.33, {
                delay: 1, scale: 1.1, onComplete: function () {
                    TweenMax.delayedCall(0.25, function () {
                        ShowPreClick.playGameShow();
                    });
                }
            }, 'bigbucks')
            .to([bigBucks], 0.33, {
                delay: 1, autoAlpha: 0, onComplete: function () {
                    TweenMax.set([bigBucks], { display: 'none' });
                }
            }, 'bigbucks')
            .to([header, stage, danielle, button, contestDetails], 0.25, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.to(button, 1, { scale: 0.9, yoyo: true, repeat: -1 });
                }
            });
    },

    helper: {
        playSound: function (string) {
            audio = document.createElement('audio');
            audio.src = string;

            if (audio.paused) {
                TweenLite.set(audio, { volume: 0, playbackRate: 0.5 });
                TweenLite.to(audio, 1, { volume: 1, playbackRate: 1 });
                audio.play();
            }
        }
    }
};
var ShowPostClick = {

    counter: 0,

    init: function () {
    },

    displayProducts: function () {
        var displayMultiPage = function () {
            if (window.mpLoad) mpLoad();
        };
        ShowPostClick.TLproducts = new TimelineMax();
        ShowPostClick.TLproducts.fromTo(['.disclaimer', '#multipageWrap'], 0.5, { display: 'block', opacity: 0 }, { opacity: 1, onComplete: displayMultiPage });
    },

    blinkText: function (blinkColorText) {

        var delay = (ShowPostClick.counter === 0) ? 0 : 0.99;

        TweenMax.to(blinkColorText, 0.1, {
            color: '#f6f900',
            scale: 1.15,
            delay: delay,
            ease: Linear.easeNone,
            onComplete: function () {
                TweenMax.to(blinkColorText, 0.1, {
                    color: '#fff',
                    scale: 1,
                    delay: 0.99,
                    ease: Linear.easeNone,
                    onComplete: function () {
                        ShowPostClick.blinkText(blinkColorText);
                    }
                });
            }
        });

        ShowPostClick.counter++;

    },

    displayRewards: function () {
        var headerWrapper = $('.gs-ob-header-wrapper');
        var header = $('.gs-ob-header');
        var button = $('.gs-button-reveal');
        var wheel = $('.gs-stage-wheel');
        var copyHeader = $('.gs-ob-copy-header');
        var TLrewards = new TimelineMax();
        var segments = $('.gs-segments');
        var arrows = $('.gs-arrows');
        var copy1 = $('.gs-ob-copy1');


        TLrewards
            .to(button, 0.5, {
                autoAlpha: 0, onComplete: function () {
                    TweenMax.set(button, { display: 'none' });
                    TweenMax.set(headerWrapper, { height: '83px' });
                }
            })
            .to(header, 0.5, {
                scaleY: 0, onComplete: function () {
                    TweenMax.set(header, { backgroundImage: "url(images/mobile/gs-copy-congratulations.png)", height: '83px' });
                }
            })
            .to(header, 0.5, { scaleY: 1, autoAlpha: 1 })
            .to([wheel, copyHeader], 0.5, {
                autoAlpha: 0, onComplete: function () {
                    TweenMax.set([wheel, copyHeader], { display: 'none' });
                }
            })
            .to(segments, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    ShowPostClick.blinkText(copy1);
                }
            })
            .to(arrows, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.fromTo(arrows, 1, { y: 0 }, { y: -10, yoyo: true, repeat: -1 });
                    ShowPostClick.displayProducts();
                }
            });

    },

    animateWheel: function () {

        var benefitsArray = ['.gs-benefits-x1', '.gs-benefits-x2', '.gs-benefits-x3', '.gs-benefits-x4', '.gs-benefits-x5'];

        TLbenefits = new TimelineMax();
        $(benefitsArray).each(function (index, element) {
            TLbenefits
                .set(element, { delay: 0.5, className: "+=gs-highlight-" + element.substring(1) });
        });

        TLbenefits
            .to($('.gs-benefits-x5'), 0.33, {
                scale: 1.25, yoyo: true, ease: Power0.easeNone, repeat: 2, onComplete: function () {
                    ShowPreClick.helper.playSound("images/audio/revealSuccessSound.mp3");
                }
            })
            .to($('.gs-benefits-x5'), 0.33, {
                scale: 1, onComplete: function () {
                    ShowPostClick.displayRewards();
                }
            });
    },

    displayOB: function () {
        var contest = $('#GS-contest-section');
        var ob = $('#GS-ob-section');
        var button = $('.gs-button-reveal');
        var TLob = new TimelineMax();

        TLob
            .set(ob, { y: 750 })
            .to(ob, 1, {
                y: 0, autoAlpha: 1, onComplete: function () {
                    TweenMax.set(contest, { display: 'none' });
                    TweenMax.to(button, 1, { scale: 0.9, yoyo: true, repeat: -1 });
                }
            });
    },

    displayEntry: function () {

        var button = $('.gs-button');
        var copy = $('.gs-copy4');
        var danielle = $('.gs-danielle');
        var contestDetails = $('.gs-contest-details');
        var entriesX;
        var entriesXStep1;
        var entriesXStep2;
        var copy2;
        var copy4;

        var TLpostClick = new TimelineMax();

        TLpostClick
            .to([button, copy, contestDetails, danielle], 0.5, {
                autoAlpha: 0, onComplete: function () {
                    TweenMax.set([button, contestDetails], { display: 'none' });
                }
            });

        if (contestSelection === '0') {
            entriesX = $('.gs-entries10x');
            entriesXStep1 = $('.gs-entries10x-1');
            entriesXStep2 = $('.gs-entries10x-2');
            copy2 = $('.gs-entries10x-copy2');
            copy4 = $('.gs-most');
            copyWin = $('.gs-most-win');
        } else if (contestSelection === '1') {
            entriesX = $('.gs-entries7x');
            entriesXStep1 = $('.gs-entries7x-1');
            entriesXStep2 = $('.gs-entries7x-2');
            copy2 = $('.gs-entries7x-copy2');
            copy4 = $('.gs-entries7x-copy4');
            copyWin = $('.gs-most-win');
        } else {
            entriesX = $('.gs-entries5x');
            entriesXStep1 = $('.gs-entries5x-1');
            entriesXStep2 = $('.gs-entries5x-2');
            copy2 = $('.gs-entries5x-copy2');
            copy4 = $('.gs-entries5x-copy4');
            copyWin = $('.gs-most-win');
        }

        TLpostClick
            .set(entriesX, { display: 'block' })
            .to(entriesXStep1, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.to([copy2, copyWin], 1, { scale: 0.9, yoyo: true, repeat: -1 });
                }
            })
            .to([entriesXStep1], 0.5, { delay: 3, autoAlpha: 0 })
            .to(entriesXStep2, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.to(copy4, 1, { scale: 0.9, yoyo: true, repeat: -1 });
                    TweenMax.delayedCall(3, ShowPostClick.displayOB);
                }
            });
    },

    stopGameShow: function (timeline, label, el) {

        if (timeline && timeline.isActive() === true) {

            var currentTime = timeline.time();
            var futureTime = timeline.getLabelTime(label);
            var duration = timeline.duration();
            var proxy = { time: currentTime };
            var TLstopEntry = new TimelineMax();

            if (futureTime < currentTime) {
                futureTime += duration;
            }
            timeline.pause();
            return TLstopEntry.to(proxy, futureTime - currentTime, {
                time: futureTime, ease: Sine.easeOut, onUpdate: function () {
                    timeline.time(proxy.time % duration);
                }, onComplete: function () {
                    ShowPostClick.displayEntry();
                }
            })
                .set($(el), { backgroundColor: '#c067ea', color: '#fcfa00' }, '-=0.5');
        }
    }
};

$(document).ready(function () {

    //set Rules iframe
    var hrefGS = $('#uniNav1_RulesLink').attr('href');
    $('iframe.gs-rules').attr('src', hrefGS);

    $('.gs-entriesx-copy5, .gs-contest-details').on('touchend click', 'a', function (ev) {
        ev.preventDefault();
        var popup = $(this).parent().siblings('.gs-popup');
        TweenMax.set($(popup), { display: 'block', opacity: 0 });
        TweenMax.to($(popup), 0.5, { autoAlpha: 1, ease: Linear.easeNone });
    });
    $('.gs-popup').on('touchcancel', function (ev) {
        ev.preventDefault();
        TweenMax.to($(this), 0.5, { autoAlpha: 0, ease: Linear.easeNone });
        TweenMax.set($(this), { display: 'none' });
    });
    $('.gs-contest-details').on('touchcancel', function (ev) {
        ev.preventDefault();
        TweenMax.to('.gs-popup', 0.5, { autoAlpha: 0, ease: Linear.easeNone });
        TweenMax.set('.gs-popup', { display: 'none' });
    });

    $('.gs-close').each(function () {
        $(this).on('click', function (ev) {
            ev.preventDefault();
            var popup = $(this).parent();
            TweenMax.to(popup, 0.5, { autoAlpha: 0, ease: Linear.easeNone });
        });
    });

    $('.gs-button-reveal').one('click', function () {
        $(this).prop('disabled', true);
        ShowPostClick.animateWheel();
    });

    loadContest();

    $("#copyright").html(new Date().getFullYear());

});


function loadContest() {

    ShowPreClick.init();

    $('.gs-button').one('click', function () {
        $(this).prop('disabled', true);

        var randomX = Math.floor(Math.random() * 100) + 1; // returns a number between 1 and 100

        if (randomX >= 1 && randomX <= 50) {
            contestSelection = '0';
        } else if (randomX >= 51 && randomX <= 80) {
            contestSelection = '1';
        } else {
            contestSelection = '2';
        }

        //console.log(randomX);

        switch (contestSelection) {
            case '0': default:
                //console.log('10X_Entries');
                //Do some contest specific animation here
                ShowPostClick.stopGameShow(ShowPreClick.TLentries, 'label1', '.gs-box2')


                break;
            case '1':
                //console.log('7X_Entries'); 
                //Do some contest specific animation here 
                ShowPostClick.stopGameShow(ShowPreClick.TLentries, 'label0', '.gs-box1')
                break;
            case '2':
                //console.log('5X_Entries');
                //Do some contest specific animation here
                ShowPostClick.stopGameShow(ShowPreClick.TLentries, 'label2', '.gs-box3')
                break;
        }
    });

}