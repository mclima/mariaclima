//GameshowBP_CC - V1.0 - Pkg Desktop JS by MCL - 03/06/19
//Contest Choice: 50% -- 10x | 30% -- 7x | 20% -- 5x
var ShowPreClick = {
    init: function () {
        TweenMax.to('#GS-contest-section', 0.5, {
            autoAlpha: 1, onComplete: function () {
                var div = document.createElement("div");
                div.classList.add('gs-overlay');
                document.getElementsByTagName('body')[0].prepend(div)
                ShowPreClick.animatePreClickElements();
                ShowPreClick.helper.playSound("images/audio/gameshowMusic.mp3");
            }
        });

    },

    playGameShow: function () {
        var boxArray = ['#gs-box-x1', '#gs-box-x2', '#gs-box-x3', '#gs-box-x4', '#gs-box-x5', '#gs-box-x6', '#gs-box-x7', '#gs-box-x8', '#gs-box-x9', '#gs-box-x10', '#gs-box-x11', '#gs-box-x12', '#gs-box-x13', '#gs-box-x14', '#gs-box-x15', '#gs-box-x16'];

        ShowPreClick.TLentries = new TimelineMax({ repeat: -1 });
        boxArray.forEach((element, index) => {
            ShowPreClick.TLentries
                .set(element, { className: "+=gs-box-highlight" })
                .addLabel(element)
                .set(element, { delay: 0.25, className: "-=gs-box-highlight" })
                .call(ShowPreClick.helper.playSound, ["images/audio/highlightingNumbers.mp3"]);
        });
    },

    animatePreClickElements: function () {
        var yellowBar = '.gs-yellow-bar';
        var ropes = '.gs-ropes';
        var logo = '.gs-pch-logo';
        var pinkBar = '.gs-pink-bar';
        var bigBucks = '.gs-logo-big-bucks';
        var tv = '.gs-section-tv';
        var curtains = '.gs-panel-curtains-purple1';
        var stage = '.gs-stage-wrapper';
        var button = '.gs-button';
        var TLanimation = new TimelineMax();
        TLanimation
            .set([yellowBar, pinkBar], { scaleY: 0 })
            .to(yellowBar, 0.5, { scaleY: 1, autoAlpha: 1 })
            .to(ropes, 0.5, { autoAlpha: 1 }, 'logo')
            .to(logo, 0.5, { top: '115px', autoAlpha: 1 }, 'logo')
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
            .to([bigBucks], 0.33, { scale: 1.1 })
            .to(tv, 0.33, {
                delay: 1, scale: 4, onComplete: function () {
                    TLanimation.set('.gs-overlay', { display: 'block' })
                    TweenMax.delayedCall(0.25, function () {
                        TLanimation
                            .set('.gs-overlay', { display: 'none' })
                            .set('body', { backgroundImage: 'url(images/gs-curtains-purple.jpg)' });
                        ShowPreClick.playGameShow();
                    });
                }
            }, 'bigbucks')
            .to([bigBucks, curtains], 0.33, {
                delay: 1, autoAlpha: 0, onComplete: function () {
                    TweenMax.set([tv, bigBucks, curtains], { display: 'none' });
                }
            }, 'bigbucks')
            .to(stage, 0.25, {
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
            scale: 1.25,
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
        var header = '.gs-ob-header';
        var button = '.gs-button-reveal';
        var wheel = '.gs-stage-wheel';
        var TLrewards = new TimelineMax();
        var segments = '.gs-segments';
        var arrows = '.gs-arrows';
        var copy1 = '.gs-ob-copy1';


        TLrewards
            .to(button, 0.5, { autoAlpha: 0 })
            .to(header, 0.5, {
                scaleY: 0, onComplete: function () {
                    TweenMax.set(header, { backgroundImage: "url(images/gs-copy-congratulations.png),url(images/gs-copy-bg2.png)" });
                }
            })
            .to(header, 0.5, { scaleY: 1, autoAlpha: 1 }, 'rewards')
            .to(wheel, 0.5, { autoAlpha: 0.2, x: -400 }, 'rewards')
            .to(segments, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    ShowPostClick.blinkText(copy1);
                }
            }, 'rewards')
            .to(arrows, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.fromTo(arrows, 1, { y: 0 }, { y: 20, yoyo: true, repeat: -1, ease: Linear.easeNone });
                    ShowPostClick.displayProducts();
                }
            });

    },

    animateWheel: function () {

        var benefitsArray = ['.gs-benefits-x1', '.gs-benefits-x2', '.gs-benefits-x3', '.gs-benefits-x4', '.gs-benefits-x5'];

        TLbenefits = new TimelineMax();
        benefitsArray.forEach((element) => {
            TLbenefits
                .set(element, { delay: 0.5, className: "+=gs-highlight-" + element.substring(1) });
        });

        TLbenefits
            .to('.gs-benefits-x5', 0.33, {
                scale: 1.25, yoyo: true, ease: Power0.easeNone, repeat: 2, onStart: function () {
                    ShowPreClick.helper.playSound("images/audio/revealSuccessSound.mp3");
                }
            })
            .to('.gs-benefits-x5', 0.33, {
                scale: 1, onComplete: function () {
                    ShowPostClick.displayRewards();
                }
            });
    },

    displayOB: function () {
        var contest = '#GS-contest-section';
        var ob = '#GS-ob-section';
        var button = '.gs-button-reveal';
        var TLob = new TimelineMax();

        TLob
            .set(ob, { y: 750 })
            .to(ob, 1, {
                y: -25, autoAlpha: 1, onComplete: function () {
                    TweenMax.set(contest, { display: 'none' });
                    TweenMax.to(button, 1, { scale: 0.9, yoyo: true, repeat: -1 });
                }
            });
    },

    displayEntry: function () {

        var button = '.gs-button';
        var header = '.gs-header0';
        var copy = '.gs-copy4';
        var danielle = '.gs-danielle';
        var contestDetails = '.gs-contest-details';
        var entriesX;
        var entriesXStep1;
        var entriesXStep2;
        var copy2;
        var copy4;

        var TLpostClick = new TimelineMax();

        TLpostClick
            .to([button, copy, danielle], 0.5, {
                autoAlpha: 0, onComplete: function () {
                    TweenMax.set(button, { display: 'none' });
                }
            })
            .to(header, 0.5, { height: '136px', marginBottom: '5px' })
            .set('.gs-header0', { backgroundImage: 'none' })

        if (contestSelection === '0') {
            entriesX = '.gs-entries10x';
            entriesXStep1 = '.gs-entries10x-1';
            entriesXStep2 = '.gs-entries10x-2';
            copy2 = '.gs-entries10x-copy2';
            copy4 = '.gs-most';
            copyWin = '.gs-most-win';
        } else if (contestSelection === '1') {
            entriesX = '.gs-entries7x';
            entriesXStep1 = '.gs-entries7x-1';
            entriesXStep2 = '.gs-entries7x-2';
            copy2 = '.gs-entries7x-copy2';
            copy4 = '.gs-entries7x-copy4';
            copyWin = '.gs-most-win';
        } else {
            entriesX = '.gs-entries5x';
            entriesXStep1 = '.gs-entries5x-1';
            entriesXStep2 = '.gs-entries5x-2';
            copy2 = '.gs-entries5x-copy2';
            copy4 = '.gs-entries5x-copy4';
            copyWin = '.gs-most-win';
        }

        TLpostClick
            .set(entriesX, { display: 'block' })
            .to(entriesXStep1, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.to([copy2, copyWin], 1, { scale: 0.9, yoyo: true, repeat: -1 });
                    TweenMax.to(contestDetails, 0.5, { autoAlpha: 1 });
                }
            })
            .to([entriesXStep1, contestDetails], 0.5, { delay: 3, autoAlpha: 0 })
            .to(entriesXStep2, 0.5, {
                autoAlpha: 1, onComplete: function () {
                    TweenMax.to(copy4, 1, { scale: 0.9, yoyo: true, repeat: -1 });
                    TweenMax.delayedCall(3, ShowPostClick.displayOB);
                }
            })
    },

    stopGameShow: function (timeline, label) {

        if (timeline && timeline.isActive() === true) {

            var currentTime = timeline.time();
            var futureTime = timeline.getLabelTime(label);
            var duration = timeline.duration();
            var proxy = { time: currentTime };

            if (futureTime < currentTime) {
                futureTime += duration;
            }
            timeline.pause();
            return TweenMax.to(proxy, futureTime - currentTime, {
                time: futureTime, ease: Sine.easeOut, onUpdate: function () {
                    timeline.time(proxy.time % duration);
                }, onComplete: function () {
                    ShowPostClick.displayEntry();
                }
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('.gs-button-reveal')[0].addEventListener('click', (event) => {
        event.preventDefault();
        ShowPostClick.animateWheel();
    }, { once: true });

    loadContest();

    // document.querySelector("#copyright").innerHTML = new Date().getFullYear();

});


function loadContest() {
    ShowPreClick.init();

    document.querySelectorAll('.gs-button')[0].addEventListener('click', (event) => {

        var randomX = Math.floor(Math.random() * 100) + 1; // returns a number between 1 and 100

        var highlight = document.querySelectorAll('.gs-box-highlight')[0];
        var highlightID = parseInt(document.querySelectorAll('.gs-box-highlight')[0].id.match(/\d+/)[0]);
        var values = [];
        // console.log(document.querySelectorAll('.gs-box-highlight')[0].id.match(/\d+/)[0]);
        //console.log(randomX);

        if (randomX >= 1 && randomX <= 50) {
            contestSelection = '0';
        } else if (randomX >= 51 && randomX <= 80) {
            contestSelection = '1';
        } else {
            contestSelection = '2';
        }

        switch (contestSelection) {
            case '0': default:
                //console.log('10X_Entries');
                //Do some contest specific animation here
                var entry10X = [3, 6, 11, 14];
                entry10X.forEach((value) => {
                    if (value > highlightID) {
                        values.push(value);
                    }
                });
                //console.log(values);
                //console.log(values[0]);

                if (values === undefined || values.length == 0) {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x3');
                } else {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x' + values[0]);
                }


                break;
            case '1':
                //console.log('7X_Entries');  
                //Do some contest specific animation here 
                var entry7X = [2, 8, 12, 16];
                entry7X.forEach((value) => {
                    if (value > highlightID) {
                        values.push(value);
                    }
                });
                //console.log(values);
                //console.log(values[0]);

                if (values === undefined || values.length == 0) {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x2');
                } else {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x' + values[0]);
                }
                break;
            case '2':
                //console.log('5X_Entries'); 
                //Do some contest specific animation here
                var entry5X = [4, 7, 10, 15];
                entry5X.forEach((value) => {
                    if (value > highlightID) {
                        values.push(value);
                    }
                });
                //console.log(values);
                //console.log(values[0]);
                if (values === undefined || values.length == 0) {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x4');
                } else {
                    ShowPostClick.stopGameShow(ShowPreClick.TLentries, '#gs-box-x' + values[0]);
                }
                break;
        }
    }, { once: true });
}
