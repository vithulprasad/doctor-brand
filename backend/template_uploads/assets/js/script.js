(function ($) {

  "use strict";

  var initPreloader = function () {
    $(document).ready(function ($) {
      var Body = $('body');
      Body.addClass('preloader-site');
    });
    $(window).load(function () {
      $('.preloader-wrapper').fadeOut();
      $('body').removeClass('preloader-site');
    });
  }

  // background color when scroll 
  var initScrollNav = function () {
    var scroll = $(window).scrollTop();

    if (scroll >= 200) {
      $('.navbar.fixed-top').addClass("bg-white");
    } else {
      $('.navbar.fixed-top').removeClass("bg-white");
    }
  }

  $(window).scroll(function () {
    initScrollNav();
  });


  // init Chocolat light box
  var initChocolat = function () {
    Chocolat(document.querySelectorAll('.image-link'), {
      imageSize: 'contain',
      loop: true,
    })
  }


  var initProductQty = function () {

    $('.product-qty').each(function () {

      var $el_product = $(this);
      var quantity = 0;

      $el_product.find('.quantity-right-plus').click(function (e) {
        e.preventDefault();
        var quantity = parseInt($el_product.find('#quantity').val());
        $el_product.find('#quantity').val(quantity + 1);
      });

      $el_product.find('.quantity-left-minus').click(function (e) {
        e.preventDefault();
        var quantity = parseInt($el_product.find('#quantity').val());
        if (quantity > 0) {
          $el_product.find('#quantity').val(quantity - 1);
        }
      });

    });

  }

  // document ready
  $(document).ready(function () {

    var testimonial_swiper = new Swiper(".testimonial-swiper", {
      slidesPerView: 3,
      speed: 500,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 20
        },
        550: {
          slidesPerView: 2,
          spaceBetween: 30
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 40
        }
      }
    });

    // product single page
    var thumb_slider = new Swiper(".product-thumbnail-slider", {
      loop: true,
      slidesPerView: 3,
      autoplay: true,
      direction: "vertical",
      spaceBetween: 10,
    });

    var large_slider = new Swiper(".product-large-slider", {
      loop: true,
      slidesPerView: 1,
      autoplay: true,
      effect: 'fade',
      thumbs: {
        swiper: thumb_slider,
      },
    });


    var swiper = new Swiper(".swiper-carousel", {
      slidesPerView: 4,
      spaceBetween: 30,
      navigation: {
        nextEl: '.swiper-carousel .swiper-right',
        prevEl: '.swiper-carousel .swiper-left',
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        300: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

    var swiper = new Swiper(".swiper-slideshow", {
      slidesPerView: 1,
      spaceBetween: 0,
      speed: 700,
      loop: true,
      navigation: {
        nextEl: '.swiper-slideshow .swiper-right',
        prevEl: '.swiper-slideshow .swiper-left',
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });

    $(".youtube").colorbox({
      iframe: true,
      innerWidth: 960,
      innerHeight: 585
    });



    $(document).ready(function() {
      $('.accordion-button').off('click').on('click', function(e) {
          const dataBsTarget = $(this).attr('data-bs-target');
          const data = dataBsTarget.replace('#', '') + '-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2';
          if ($(`#${data}`).hasClass('show')) {
              $(`#${data}`).removeClass('show');
          } else {
              $(`#${data}`).addClass('show');
          }
      });
  });
    initPreloader();
    initChocolat();
    initProductQty();

    $('#contactForm').off('submit').on('submit', function (event) {
      event.preventDefault(); // Prevents default form submission

      const formData = {
        name: $('input[name="name"]').val(),
        email: $('input[name="email"]').val(),
        query: $('select[name="query"]').val(),
        message: $('textarea[name="message"]').val()
      };

      if (!formData.email) {
        console.error("Email cannot be empty!");
        return;
      }

      // Submit form using the API origin
      $.ajax({
        url: 'https://api.doctorbrand.in/api/submit-contact',
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(formData),
        success: function (response) {
          console.log("Form submitted successfully:", response);
          alert("Form submitted successfully.");
          $('#contactForm')[0].reset(); // Reset the form fields
        },
        error: function (xhr, status, error) {
          console.error("Error submitting form:", error);
          alert("An error occurred while submitting the form.");
        }
      });
    });

    $('.subscription-form-email').off('submit').on('submit', function (event) {
      event.preventDefault(); // Prevents default form submission

      const formData = {
        email: $('input[name="email"]').val(),
      };

      if (!formData.email) {
        console.error("Email cannot be empty!");
        return;
      }

      // Submit form using the API origin
      $.ajax({
        url: 'https://api.doctorbrand.in/api/submit-subscription-email',
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(formData),
        success: function (response) {
          console.log("Form submitted successfully:", response);
          alert("Form submitted successfully.");
          $('.subscription-form-email')[0].reset(); // Reset the form fields
        },
        error: function (xhr, status, error) {
          console.error("Error submitting form:", error);
          alert("An error occurred while submitting the form.");
        }
      });
    });

  }); // End of a document

})(jQuery);