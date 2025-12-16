var w = window,
d = document,
e = d.documentElement,
g = d.getElementsByTagName('body')[0],
x = w.innerWidth || e.clientWidth || g.clientWidth,
y = w.innerHeight|| e.clientHeight|| g.clientHeight;

$(document).ready(function(){

	// INICIO SLIDER
	$('.banners_repeater_wrapper').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		infinite: false,
		autoplay: false,
		fade: false,
		adaptiveHeight: false,
		autoplaySpeed: 5000,
		speed: 500,
		dots: false, //valor correto eh false
		arrows: false,
	});

	// HOME BLOG
	$('.blog_slider').slick({
		slidesToShow: 3,
		slidesToScroll: 1,
		cssEase: "ease",
		infinite: false,
		autoplay: false,
		adaptiveHeight: false,
		autoplaySpeed: 5000,
		speed: 500,
		dots: false,
		arrows: true,
		responsive: [
			{
				breakpoint: 800,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 470,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	// HISTORIA
	$('.hist_slider_topo').slick({
		asNavFor: '.hist_baixo_slider',
		focusOnSelect: true,
		slidesToShow: 4,
		slidesToScroll: 1,
		infinite: true,
		autoplay: false,
		fade: false,
		adaptiveHeight: true,
		autoplaySpeed: 4000,
		speed: 500,
		dots: false,
		arrows: true,
		prevArrow: '.hist_prev',
		nextArrow: '.hist_next',
		responsive: [
			{
				breakpoint: 800,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 470,
				settings: {
					slidesToShow: 2,
				}
			}
		]
	});

	$('.hist_baixo_slider').slick({
		asNavFor: '.hist_slider_topo',
		slidesToShow: 1,
		slidesToScroll: 1,
		infinite: true,
		autoplay: false,
		fade: true,
		adaptiveHeight: true,
		autoplaySpeed: 4000,
		speed: 500,
		dots: false,
		arrows: true,
		prevArrow: '.hist_baixo_prev',
		nextArrow: '.hist_baixo_next',
	});

	// DEPOIMENTOS
	$('.depoimentos_slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		infinite: true,
		autoplay: false,
		fade: true,
		adaptiveHeight: true,
		autoplaySpeed: 4000,
		speed: 500,
		dots: false,
		arrows: true,
		prevArrow: '.depo_prev',
		nextArrow: '.depo_next',
	});

});
