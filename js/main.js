(() => {

    let yOffset = 0;
    let prevScrollHeight = 0;
    let currentScene = 0;
    let enterNewScene = false;
    let currentImg = 1;

    const sceneInfo = [
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-0'),
                video_wrap: document.querySelector('.video-wrap'),
                video: document.querySelector('.main-video'),
                video_left: document.querySelector('.video-left'),
                video_right: document.querySelector('.video-right'),
            },
        },
        {
            type: 'sticky',
            heightNum: 5,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-1'),
                cube: document.querySelector('.cube'),
                cube_box: document.querySelector('.cube-box'),
            },
            values: {
                cube_box_rotateY: [0, -90, { start: 0.1, end: 0.15 }],
                cube_box_rotateX: [0, 90, { start: 0.2, end: 0.25 }],
                cube_box_rotateY_1: [-90, 0, { start: 0.2, end: 0.25 }],
                cube_box_rotateY_2: [0, 90, { start: 0.3, end: 0.35 }],
                cube_box_rotateX_1: [90, 0, { start: 0.3, end: 0.35 }],
                cube_box_rotateY_3: [90, 0, { start: 0.4, end: 0.45 }],
                cube_box_rotateX_2: [0, -90, { start: 0.4, end: 0.45 }],
                cube_box_rotateY_4: [90, 180, { start: 0.5, end: 0.55 }],
                cube_box_rotateX_3: [-90, 0, { start: 0.5, end: 0.55 }],
            }
        },
        {
            type: 'sticky',
            heightNum: 3.7,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-2'),
                prm_wrap: document.querySelector('.prm-wrap'),
                prm_prd: document.querySelector('.prm-contents ul'),
            },
            values: {
                prm_prd_translateY: [0, -33.333, { start: 0.3, end: 0.4 }],
                prm_prd_translateY1: [-33.333, -66.666, { start: 0.5, end: 0.6 }],
            }
        },
        {
            type: 'sticky',
            heightNum: 4,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-3'),
                business_wrap: document.querySelector('.business-wrap'),
                business: document.querySelectorAll('.business li'),
                business_ryan: document.querySelector('.business-ryan'),
                business_ryan_img: document.querySelector('.business-ryan img'),
            },
            values: {
                business_ryan_top: [24, 70, { start: 0.1, end: 0.7 }],
            }
        },
        {
            type: 'sticky',
            heightNum: 2,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-4'),
                news_wrap: document.querySelector('.news-wrap'),
                news_contents: document.querySelector('.news-contents ul'),
            },
            values: {
                news_contents_translateX: [0, -55.9, { start: 0.2, end: 0.5 }],
            }
        },
    ];

    function setLayout(){
        for (let i = 0; i < sceneInfo.length; i++){
            if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal') {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.container.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
        }

        yOffset = window.pageYOffset;
        let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
        document.body.setAttribute('id', `show-scene-${currentScene}`);
    }

    function calcValues(values, currentYOffset){
        let rv;

        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        if(values.length === 3){
            const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

            if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
        } else {
            rv = scrollRatio * (values[1] - values[0]) + values[0];
        }

        return rv;
    }

    function playAnimation(){
        const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
        const currentYOffset = yOffset - prevScrollHeight;
        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        switch (currentScene){
            case 0:
                sceneInfo[1].objs.cube.classList.remove('sticky');
            break;
            case 1:
                if (scrollRatio <= 0.2) {
                    objs.cube_box.style.transform = `rotateY(${calcValues(values.cube_box_rotateY, currentYOffset)}deg) rotateX(0deg)`;
                } else if (scrollRatio <= 0.3) {
                    objs.cube_box.style.transform = `rotateY(${calcValues(values.cube_box_rotateY_1, currentYOffset)}deg) rotateX(${calcValues(values.cube_box_rotateX, currentYOffset)}deg)`;
                } else if (scrollRatio <= 0.4) {
                    objs.cube_box.style.transform = `rotateY(${calcValues(values.cube_box_rotateY_2, currentYOffset)}deg) rotateX(${calcValues(values.cube_box_rotateX_1, currentYOffset)}deg)`;
                } else if (scrollRatio <= 0.5) {
                    objs.cube_box.style.transform = `rotateY(${calcValues(values.cube_box_rotateY_3, currentYOffset)}deg) rotateX(${calcValues(values.cube_box_rotateX_2, currentYOffset)}deg)`;
                } else if (scrollRatio <= 0.6) {
                    objs.cube_box.style.transform = `rotateY(${calcValues(values.cube_box_rotateY_4, currentYOffset)}deg) rotateX(${calcValues(values.cube_box_rotateX_3, currentYOffset)}deg)`;
                }

                if (scrollRatio >= 0.8) {
                    objs.cube.classList.remove('sticky');
                    objs.cube.style.marginTop = `${scrollHeight * 0.77}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.8}px`;
                } else {
                    objs.cube.classList.add('sticky');
                    objs.cube.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }

            break;
            case 2:
                if (0.05 <= scrollRatio && scrollRatio < 0.8) {
                    objs.prm_wrap.classList.add('sticky');
                } else {
                    objs.prm_wrap.classList.remove('sticky');
                }

                if (scrollRatio >= 0.8) {
                    objs.prm_wrap.style.marginTop = `${scrollHeight * 0.73}px`;
                } else {
                    objs.prm_wrap.style.marginTop = 0;
                }

                if (scrollRatio <= 0.45) {
                    objs.prm_prd.style.transform = `translateY(${calcValues(values.prm_prd_translateY, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.65) {
                    objs.prm_prd.style.transform = `translateY(${calcValues(values.prm_prd_translateY1, currentYOffset)}%)`;
                }

            break;
            case 3:
                objs.business_ryan.style.top = `${calcValues(values.business_ryan_top, currentYOffset)}%`;

                if (0.1 < scrollRatio && scrollRatio < 0.8) {
                    objs.business_wrap.classList.add('sticky');
                } else {
                    objs.business_wrap.classList.remove('sticky');
                }
                if (0.1 < scrollRatio && scrollRatio < 0.7) {
                    objs.business_ryan_img.src = `images/img_chunsik_r${currentImg}.png`;
                    currentImg++;

                    if (currentImg > 24) {
                        currentImg = 1;
                    }
                }
                if (scrollRatio >= 0.8) {
                    objs.business_wrap.style.marginTop = `${scrollHeight * 0.7}px`;
                } else {
                    objs.business_wrap.style.marginTop = 0;
                }

                if (scrollRatio <= 0.2) {
                    objs.business.forEach(idx => idx.classList.remove('business-on'));
                    objs.business[0].classList.add('business-on');
                } else if (scrollRatio <= 0.4) {
                    objs.business.forEach(idx => idx.classList.remove('business-on'));
                    objs.business[1].classList.add('business-on');
                } else if (scrollRatio <= 0.6) {
                    objs.business.forEach(idx => idx.classList.remove('business-on'));
                    objs.business[2].classList.add('business-on');
                } else if (scrollRatio <= 0.8) {
                    objs.business.forEach(idx => idx.classList.remove('business-on'));
                    objs.business[3].classList.add('business-on');
                }

            break;
            case 4:
                objs.news_contents.style.transform = `translateX(${calcValues(values.news_contents_translateX, currentYOffset)}%)`;

                if (0.15 < scrollRatio && scrollRatio < 0.7) {
                    objs.news_wrap.classList.add('sticky');
                } else {
                    objs.news_wrap.classList.remove('sticky');
                }
                if (scrollRatio >= 0.7) {
                    objs.news_wrap.style.marginTop = `${scrollHeight * 0.5}px`;
                } else {
                    objs.news_wrap.style.marginTop = 0;
                }
            break;
        }
    }

    function scrollLoop(){
        enterNewScene = false;
        prevScrollHeight = 0;
        for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

        if (yOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

        if (yOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight){
            enterNewScene = true;
            if (currentScene === sceneInfo.length -1) {
                document.body.classList.add('scroll-effect-end');
            }
            if (currentScene < sceneInfo.length -1) {
                currentScene++;
            }
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (yOffset < prevScrollHeight){
            enterNewScene = true;
            if (currentScene === 0) return;
            currentScene--;
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (enterNewScene) return;

        playAnimation();
    }

    window.addEventListener('load', () => {
        document.body.classList.remove('before-load');

        setLayout();

        let tempYOffset = yOffset;
		let tempScrollCount = 0;
		if (yOffset > 0) {
			let siId = setInterval(() => {
				window.scrollTo(0, tempYOffset);
				tempYOffset -= 5;
	
				if (tempScrollCount > 20) {
					clearInterval(siId);
				}
				tempScrollCount++;
			}, 20);
		}

        const friends = {
            img1: {
                frames: ['images/ryan-img-1.png', 'images/ryan-img-2.png', 'images/ryan-img-3.png'],
                speed: 1000,
                index: 0,
                lastTime: 0
            },
            img2: {
                frames: ['images/choonsik-img-1.png', 'images/choonsik-img-2.png', 'images/choonsik-img-3.png'],
                speed: 700,
                index: 0,
                lastTime: 0
            },
            img3: {
                frames: ['images/muzi-summary-img-1.png', 'images/muzi-summary-img-2.png', 'images/muzi-summary-img-3.png'],
                speed: 900,
                index: 0,
                lastTime: 0
            },
            img4: {
                frames: ['images/apeach-img-1.png', 'images/apeach-img-2.png', 'images/apeach-img-3.png'],
                speed: 900,
                index: 0,
                lastTime: 0
            },
            img5: {
                frames: ['images/con-summary-img-1.png', 'images/con-summary-img-2.png', 'images/con-summary-img-3.png'],
                speed: 700,
                index: 0,
                lastTime: 0
            },
        };

        function animate(time) {
            for (let id in friends) {
                const data = friends[id];
                const img = document.getElementById(id);
                if (!img) continue;

                if (time - data.lastTime > data.speed) {
                    img.src = data.frames[data.index];
                    data.index = (data.index + 1) % data.frames.length;
                    data.lastTime = time;
                }
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                window.location.reload();
            }
        });

        window.addEventListener('orientationchange', () => {
            scrollTo(0, 0);
            setTimeout(() => {
                window.location.reload();
            }, 500);
        });
    });
})();