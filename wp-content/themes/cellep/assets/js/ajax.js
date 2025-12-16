$(document).ready(function(){

	// FILTRAR POR ESTADO
	$(document).on('change', "#s_estado", function() {
		var estadoSelect = $(this);
		var estado = $(this).val();
		var filterCidade = estadoSelect.data('filterestado');
		$('.unidades_resultados').html('');

		$.ajax({
			type: 'POST',
			url: filterCidade,
			data: {estado: estado},
			dataType: 'html',
		})
		.done( function( response ) {
			$('.unidades_resultados').html(response);
		});
	});

	// POPULAR CIDADES
	$(document).on('change', "#s_estado", function() {
		var estadoSelect = $(this);
		var estado = $(this).val();
		var popCidade = estadoSelect.data('popcidade');
		var cidadeSelect = $('#s_cidade');

		$('.resultado_loading').show();

		$.ajax({
			type: 'POST',
			url: popCidade,
			data: {estado: estado},
			dataType: 'html',
		})
		.done( function( response ) {
			$('.resultado_loading').hide();
			cidadeSelect.addClass('populado');
			cidadeSelect.html(response);
		});
	});

	// FILTRAR POR CIDADE
	$(document).on('change', "#s_cidade", function() {
		var cidadeSelect = $(this);
		var estado = $('#s_estado').val();
		var cidade = $(this).val();
		var filterCidade = cidadeSelect.data('filtercidade');
		$('.unidades_resultados').html('');

		$('.resultado_loading').show();

		$.ajax({
			type: 'POST',
			url: filterCidade,
			data: {estado: estado, cidade: cidade},
			dataType: 'html',
		})
		.done( function( response ) {
			$('.resultado_loading').hide();
			$('.unidades_resultados').html(response);
		});
	});

})