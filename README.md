# Form validation with Google's invisible reCAPTCHA, Ajax and PHP

A registration form example: Bootstrap Validator checks the fields in the page, Google's invisible reCAPTCHA runs when they are fine, and a PHP file asks Google on the server before the form goes on.

**Read the [full article](https://onyxdev.net/snippets-item/form-validation-google-invisible-recaptcha-ajax-request-and-recaptcha-php-validation/) on [**Onyxdev**](https://onyxdev.net/), or [view the demo](https://onyxdev.net/files/battlefield/javascript/form-validation-invisible-recaptcha-ajax-recaptcha-php-validation/)**

## Features:

-   Bootstrap form validation.
-   Google invisible reCAPTCHA, checked on the server with PHP. Without a clear yes from Google the form doesn't go on.
-   Ajax request with a loader.
-   Supports multiple reCAPTCHAs, with a function to reset them.
-   When the check fails, the visitor keeps the filled form and can try again.
-   And it's responsive.

## Setup

You need PHP 7.0 or newer, with `allow_url_fopen` switched on.

1.  Get a site key and a secret key for the invisible reCAPTCHA from [Google](https://www.google.com/recaptcha).
2.  Put your site key in `assets/js/scripts.js` and your secret key in `recaptcha.php`.
3.  Handle your form in `recaptcha.php`, at the place where the comment says it. All the fields arrive there. Don't send them to another file after the check, somebody could call that file directly, without the reCAPTCHA.

To try it on your computer, run `php -S localhost:8000` in the folder and open `http://localhost:8000`.

## Credits

[jQuery](https://jquery.com/)<br />
[Bootstrap](https://getbootstrap.com/)<br />
[Bootstrap Validator](https://github.com/nghuuphuoc/bootstrapvalidator) (version 0.5.2, MIT)<br />
[Google reCAPTCHA](https://developers.google.com/recaptcha/docs/invisible)<br />
[Font Awesome](https://fontawesome.com/)<br />
[Montserrat font](https://fonts.google.com/specimen/Montserrat)<br />
Background photo by [Emre Gencer](https://unsplash.com/@reo) on [Unsplash](https://unsplash.com/)

The license of this repository is for the example's own code. The libraries and the photo have their own licenses, the photo the [Unsplash license](https://unsplash.com/license).
