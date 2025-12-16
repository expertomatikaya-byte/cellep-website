var w = window,
d = document,
e = d.documentElement,
g = d.getElementsByTagName('body')[0],
x = w.innerWidth || e.clientWidth || g.clientWidth,
y = w.innerHeight|| e.clientHeight|| g.clientHeight;

// HEADER FIXO
function navScroll() {
	var header = $("#header");
	var scroll = $(window).scrollTop();
	if (scroll >= 30) {
		header.addClass("fixed");
	} else {
		header.removeClass("fixed");
	}
}

$(window).scroll(function() {
	navScroll();
});

$(document).ready(function() {
	navScroll();
});

// GERAL
$(document).ready(function(){

	// MENU MOBILE
	if ( x  < 1025) {
		$( ".toggleMenu" ).click(function() {
			$(this).toggleClass('toggle_ativo');
			$('#menu_header_wrapper').toggleClass('menu_header_ativo');
			$('.menu_header_in').toggleClass('menu_header_in_ativo');
		});

		$(document).mouseup(function (e) {
			var container = $("#menu_header_wrapper, .toggleMenu");

			if (!container.is(e.target)
				&& container.has(e.target).length === 0)
			{
				$('.toggleMenu').removeClass('toggle_ativo');
				$('#menu_header_wrapper').removeClass('menu_header_ativo');
				$('.menu_header_in').removeClass('menu_header_in_ativo');
			}
		});

		$(".menu_header .menu-item-has-children>a").click(function(e) {
			e.preventDefault();
			$(this).next(".sub-menu").addClass("sub-menu-on");
		})

		$(".sub-menu").prepend('<div class="sub_menu_voltar"><button class="menu-voltar">Voltar</button></div>');

		$(".menu-voltar").click(function() {
			$(".menu_header .menu-item-has-children>.sub-menu").removeClass("sub-menu-on");
		})
	}

	// ROLAGEM
	topMenu = $('.rolagem'),
	menuItems = topMenu.find("a"),
	menuItems.click(function(e) {
		$('html, body').animate({
			scrollTop: $( $.attr(this, 'href') ).offset().top-70
		}, 500);
		e.preventDefault();
	});

	// ALTERA O TEXTO DO BOTÃO DE UPLOAD
	$('.form_upload_label').click(function() {
		$('#form_upload').change(function() {
			var filename = $('#form_upload').val().replace(/C:\\fakepath\\/i, '');
			$('.form_upload_label span').html(filename);
		})
	})

	document.addEventListener( 'wpcf7invalid', function( event ) {
		if ($('#form_upload').hasClass("wpcf7-not-valid")) {
			$('.form_upload_label').addClass("wpcf7-not-valid");
		} else {
			$('.form_upload_label').removeClass("wpcf7-not-valid");
		}
	}, false );

	// MODULOS
	$(".subpage_bot_modulos_box h3").click(function(){
		$(this).next(".subpage_box_modulos_txt").slideToggle('fast');
		$(this).toggleClass('active');
		return false;
	});

	// FAQ
	$(".faq_tit").click(function(){
		$(this).next(".faq_txt").slideToggle('fast');
		$(this).toggleClass('active');
		return false;
	});

	// GALERIA
	$('.planta_galeria').lightGallery({
	    selector: '.planta_galeria a',
	    mode: 'lg-fade',
	    cssEasing : 'cubic-bezier(0.25, 0, 0.25, 1)',
	    download: false,
	    autoplay: false,
	    videoAutoplay: false,
	    zoom: true,
	});

	// VIDEO PLAYER
	$(".video_player").lightGallery({
		selector: '.video_player a',
		mode:'lg-fade',
		speed: 500,
		videoAutoplay: true,
		fourceAutoplay: true,
		videoMaxWidth: '1280px',
	});

	$('.moove-gdpr-branding-cnt').remove();

})
