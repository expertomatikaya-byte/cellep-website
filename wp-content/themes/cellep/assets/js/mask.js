var SPMaskBehavior1 = function (val) {
	return val.replace(/\D/g, '').length === 11 ? '(00) 00000-0000' : '(00) 0000-00009';
},
spOptions = {
	onKeyPress: function(val, e, field, options) {
		field.mask(SPMaskBehavior1.apply({}, arguments), options);
	}
};

$('.tel_form').mask(SPMaskBehavior1, spOptions);
$('.nascimento_form').mask('00/00/0000')