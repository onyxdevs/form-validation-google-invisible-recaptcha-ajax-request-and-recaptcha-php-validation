!function ($) {

	"use strict";

	// Global Onyx object
	var Onyx = Onyx || {};


	Onyx = {

	    /**
		 * Fire all functions
		**/
		init: function() {
			var self = this,
				obj;

			for (obj in self) {
				if ( self.hasOwnProperty(obj)) {
					var _method =  self[obj];
					if ( _method.selector !== undefined && _method.init !== undefined ) {
						if ( $(_method.selector).length > 0 ) {
							_method.init();
						}
					}
				}
			}
		},


		/**
		 * New user register form
		**/
		registerationForm: {
			selector: 'form',
			init: function(){
				var base = this,
					container = $(base.selector);

				container.bootstrapValidator({
					container: container.find('.validation-errors')[0], // Select the messages container
					feedbackIcons: {
						valid: 'fa fa-check-circle',
						invalid: 'fa fa-exclamation-circle',
						validating: 'fa fa-refresh'
					},
					live: 'submitted',
					onError: function(e) {
						container.find('.validation-errors').stop(0,0).slideDown(500,function(){
							$(this).css('height','auto');
						});
					},
                    onSuccess: function(e) {

                    	e.preventDefault(); // We send the form ourselves, after the recaptcha

                    	// Bootstrap validation was running success three time so I had to limit it this way
						if ( !container.data('is-sending') ) {

							if ( grecaptcha.getResponse() !== 0 )
								grecaptcha.execute(); // Start the Google recaptcha

							container.data('is-sending', true); // Until the answer is here, then the visitor can try again
						}
                    }
				});
			}
		}
	}
	
	$(document).ready(function() {
		Onyx.init();
	});


}(jQuery);


/**
 * Init recaptcha
 */
if (typeof grecaptcha !== 'undefined') {

	console.log('Recaptcha is here');

	var reCaptchaIDs = [];

	var initRecaptcha = function () {
		jQuery('.recaptcha').each(function (index, el) {
			var container = jQuery(this).parents('form');
			var tempID = grecaptcha.render(el, {
				'sitekey': 'YOUR_SITE_KEY',
				'theme': 'light',
				'badge': 'inline',
				'size': 'invisible',
				'callback': function (token) { // We may need the token later, who knows!
					globalFormsAjax(token, container);
				}
			});
			reCaptchaIDs.push(tempID);
		});
	};

	//Reset reCaptcha
	var recaptchaReset = function () {
		if (typeof reCaptchaIDs != 'undefined') {
			var arrayLength = reCaptchaIDs.length;
			for (var i = 0; i < arrayLength; i++) {
				grecaptcha.reset(reCaptchaIDs[i]);
			}
		}
	};
}


/**
 * The callback
**/
var globalFormsAjax = function(token, container){

	$.ajax({
		url: "recaptcha.php", // Validate the recaptcha challenge
	    method: "POST",
		dataType:'json',
	    data: container.serialize(),
	    beforeSend: function(xhr) {
			// Show our loader
			container.append('<div class="loading-container"><div class="loading-spinner"><div class="circle_01"></div><div class="circle_02"></div><div class="circle_03"></div><div class="circle_04"></div><div class="circle_05"></div><div class="circle_06"></div><div class="circle_07"></div><div class="circle_08"></div></div></div>');
			container.addClass('ajax-loader');
		},
		success: function(responseObj){
			// Stop the loader
			container.removeClass('ajax-loader');
			container.children('.loading-container').remove();
			container.data('is-sending', false);

			// Show error message - Messages are in the PHP functions
			if ( responseObj.status == "success" ) {

				// Now we are OK, recaptcha.php has checked the recaptcha and has all the fields, so handle the form there.
				// Don't submit it to another file from here, somebody could call that file without the recaptcha.

				// Show a success message (just for testing)
				container.find('.validation-errors').html(responseObj.msg).stop(0,0).slideDown(500,function(){
					$(this).css('height','auto');
				});

				// If you want to show thank-you page
				// window.location.href='thank-you';

				// Reset the form fields
				resetForm(container);

			} else {
				// Let the visitor try again
				container.bootstrapValidator('disableSubmitButtons', false);

				// Show the error message
				container.find('.validation-errors').html(responseObj.msg).stop(0,0).slideDown(500,function(){
					$(this).css('height','auto');
				});
			}

			// Reset recaptcha challenge if it's here
			if (typeof grecaptcha !== 'undefined') {
				recaptchaReset();
			}
		}
	});
}


/**
 * Reset form fields
**/
var resetForm = function ( $form ) {

	// Reset the error message
	/*$form.find('.validation-errors').stop(0,0).slideUp(500,function(){
		$(this).css('height','auto').html('');
	});*/

	$form.find('input:not([readonly]), select, textarea').val('');
	$form.find('input:radio:not([readonly]), input:checkbox:not([readonly])').removeAttr('checked').removeAttr('selected');
	$form.find('input:text, input:password, input, input:file, select, textarea, input:radio, input:checkbox').parent().find('.form-control-feedback').hide();
	$form.find('.has-feedback').removeClass('has-feedback');
	$form.find('.has-success').removeClass('has-success');
};