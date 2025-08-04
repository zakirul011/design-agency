(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});


	// card 3d effect
	const cards = document.querySelectorAll('.service-item')

	cards.forEach(card => {
		let cardInner = card.querySelector('.service-inner')
		let img = card.querySelector('.service-inner img')
		let title = card.querySelector('.service-inner h5')
		let text = card.querySelector('.service-inner p')

		card.addEventListener('mousemove', (e)=>{
			let left = cardInner.getBoundingClientRect().left + window.pageXOffset;
			let top = cardInner.getBoundingClientRect().top + window.pageYOffset;
			let width = cardInner.getBoundingClientRect().width / 2;
			let height = cardInner.getBoundingClientRect().height / 2;
			let xAxis = (e.pageX - left - (width)) / 8;
			let yAxis = (e.pageY - top - (height)) / 8;
			cardInner.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`
		})
		card.addEventListener('mouseenter', (e)=>{
			cardInner.style.transition = '.1s ease';
			img.style.transform = 'translateZ(50px)'
			title.style.transform = 'translateZ(40px)'
			text.style.transform = 'translateZ(40px)'
		})
		card.addEventListener('mouseleave', (e)=>{			
			cardInner.style.transition = '.5s ease';
			cardInner.style.transform = `rotateY(0deg) rotateX(0deg)`;			
			img.style.transform = 'translateZ(0px)'
			title.style.transform = 'translateZ(0px)'
			text.style.transform = 'translateZ(0px)'
		})
	});



	/*=========================
	HERO SLIDER JS
	===========================*/
	function heroSlider() {
		var BasicSlider = $('.hero-slider');
		BasicSlider.on('init', function (e, slick) {
			var $firstAnimatingElements = $('.hero-slide:first-child').find('[data-animation]');
			doAnimations($firstAnimatingElements);
		});
		BasicSlider.on('beforeChange', function (e, slick, currentSlide, nextSlide) {
			var $animatingElements = $('.hero-slide[data-slick-index="' + nextSlide + '"]').find('[data-animation]');
			doAnimations($animatingElements);
		});
		BasicSlider.slick({
			autoplay: false,
			autoplaySpeed: 10000,
			dots: false,
			fade: true,
			arrows: true,
			appendArrows: '.hero-slider-wrap .slider-nav',
			prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
			nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',

		});

		function doAnimations(elements) {
			var animationEndEvents = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
			elements.each(function () {
				var $this = $(this);
				var $animationDelay = $this.data('delay');
				var $animationType = 'animated ' + $this.data('animation');
				$this.css({
					'animation-delay': $animationDelay,
					'-webkit-animation-delay': $animationDelay
				});
				$this.addClass($animationType).one(animationEndEvents, function () {
					$this.removeClass($animationType);
				});
			});
		}
	}
	heroSlider();


	/*=========================
	product-slider
	===========================*/
	$('.product-slider').slick({
		slidesToShow: 3,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	testimony-slider
	===========================*/
	$('.testimony-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
	});

	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});

	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.gallery-item .circle-icon').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});

	let headerHeight;
	function loadResizer() {
		// header height holder
		const headerHolder = document.querySelectorAll('.header-holder')
		headerHolder.forEach(holder => {
			headerHeight = document.querySelector('.header-area').getBoundingClientRect().height;
			holder.style.height = headerHeight + 'px';
		});	
		
		// applyLergestheight
		applyLergestheight(document.querySelectorAll('.service-item'))
		function applyLergestheight(items) {
			const itemheight = []
			items.forEach(item => {
				itemheight.push(item.scrollHeight)
			});
			items.forEach(item => {
				item.style.height = Math.max.apply(null, itemheight) + 'px';
			});
		}
	}

	window.addEventListener('load', ()=>{
		loadResizer() 
	})
	window.addEventListener('resize', ()=>{
		loadResizer() 
	})


  // GALLERY PAGE 
   	// init Isotope
	$('.gallery-content').imagesLoaded( function() {
		var $grid = $('.gallery-content').isotope();
		// filter items on button click
		$('.gallery-page-link').on( 'click', 'button', function() {
			var filterValue = $(this).attr('data-filter');
			$grid.isotope({ filter: filterValue });
			$(this).addClass('active').siblings().removeClass('active');
		});

		const galleryFilter = document.querySelectorAll('.gallery-page-link, .gallery-page-overlay, .gallery-filter-btn')
		galleryFilter.forEach(btn => {
			btn.addEventListener('click', ()=>{
				for (let i = 0; i < galleryFilter.length; i++) {
					galleryFilter[i].classList.toggle('active')
				}
			})
		});
	 });

	//  counters
  // counterUp
  const counters = document.querySelectorAll(".counter");
  const speed = 200;
  counters.forEach((counter) => {
    let h = 0;
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const inc = target / speed;
      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(updateCount, 1);
      } else {
        counter.innerText = target;
      }
    };

    window.addEventListener("scroll", () => {
      let counterTop = counter.getBoundingClientRect().top;
      if (counterTop <= window.innerHeight && h == 0) {
        updateCount();
        h = 1;
      }
    });
  });

	// responsive menu
	const resBar = document.querySelectorAll('.humberger-bar, .resonsive-slide-overlay')
	resBar.forEach(btn => {
		btn.addEventListener('click', ()=>{
			for (let i = 0; i < resBar.length; i++) {
				resBar[i].classList.toggle('active')
			}
			document.querySelector('.resonsive-slide').classList.toggle('active')
		})
	});
	
	// if has child
	const listItem = document.querySelectorAll('.responsive-menu ul li')
	listItem.forEach(item => {
		if (item.contains(item.querySelector('ul'))) {
			item.classList.add('has-child')
			item.querySelector('a').addEventListener('click', (e)=>{
				e.preventDefault();
			})
		}
	});

	// responsive menu clicking event
	const responsiveMenuLink = document.querySelectorAll('.responsive-menu ul li.has-child')
	responsiveMenuLink.forEach(link => {
		link.addEventListener('click', ()=>{
			let submenu = document.querySelector('.submenu')
			link.classList.toggle('active');
			submenu.classList.toggle('active');
	
			if (submenu.style.maxHeight) {
				submenu.style.maxHeight = null
			}else{
				submenu.style.maxHeight = submenu.scrollHeight + 10 + 'px'
			}
		})
	});

	// sticky
	var wind = $(window);
	var sticky = $('.header-area');
	wind.on('scroll', function () {
		var scroll = wind.scrollTop();
		if (scroll < 150) {
			sticky.removeClass('sticky');
		} else {
			sticky.addClass('sticky');
		}
	});

	
   // niceSelect
   $("select").niceSelect();

	/*=========================
	SCROLL-UP JS
	===========================*/
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 300, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 200, // Animation in speed (ms)
		animationOutSpeed: 200, // Animation out speed (ms)
		scrollText: '<i class="fal fa-angle-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});

	// skrollr activation
	var s = skrollr.init({
		forceHeight: false,
		smoothScrollingDuration: 500,
	});
	if (s.isMobile()) {
			s.destroy();
	}

		
	// One Page Nav
	var top_offset = $('.header-area').height() - 170;
	$('.mainmenu ul, .sidebar-menu ul').onePageNav({
		scrollOffset: top_offset,
	});

	
})(jQuery);

