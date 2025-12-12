$(window).on("load", () => {
    $(".loader .inner").fadeOut(500, () => {
        $(".loader").fadeOut(750);
    });

    $('.items').isotope({
        filter: '*',
        animationOptions: {
            duration: 1500,
            easing: 'linear',
            queue: false
        }
    });
});

$(document).ready(() =>{
    $('#slides').superslides({ 
        hashchange: false, 
        play: 5000, 
        animation: 'fade', 
        pagination: false, 
    });

    var typed = new Typed(".typed", {
        strings: ["Senior Software Engineer", "Language Learner", "Leader"],
        typeSpeed: 70,
        loop: true,
        startDelay: 1000,
        showCursor: false
    }); 

    $('.owl-carousel').owlCarousel({
        loop:true,
        items: 4, 
        responsive:{
            0:{
                items:1
            },
            400:{
                items:2
            },
            768:{
                items:3
            },
            938:{
                items:4         
            }
        }
    });

    let skillsTopOffset = $(".skillsSection").offset().top;
    let statsTopOffset = $(".statsSection").offset().top;
    let countUpFinished = false; 
    
    $(window).scroll(() => {            
        if(window.pageYOffset > skillsTopOffset - $(window).height() + 200) {
            $('.chart').easyPieChart({
                easing: 'defaultEasing',
                barColor: '#fff',
                trackColor: false,
                scaleColor: false, 
                lineWidth: 4,
                size: 152,
                onStep:   function(from, to, percent) {
                    $(this.el).find('.percent').text(Math.round(percent));  
                }  
            });
        }

        if(!countUpFinished && window.pageYOffset > statsTopOffset - $(window).height() + 200) {
            $(".counter").each(function(){
                var element = $(this)
                const endVal = parseInt(element.text());
                element.countup(endVal);
            })
            countUpFinished = true;
        }
    });

    // $("[data-fancybox]").fancybox();
    Fancybox.bind('[data-fancybox="gallery"]')

    $('#filters a').click(function(){
        $('#filters .current').removeClass('current');
        $(this).addClass('current');

        var selector = $(this).attr('data-filter');
        
        $('.items').isotope({
            filter: selector,
            animationOptions: {
                duration: 1500,
                easing: 'linear',
                queue: false
            }
        });
        return false;
    })

    const nav = $("#navigation");
    const navTop = nav.offset().top;

    $("navigation li a").click(function(e){
        e.preventDefault();
        const targetElement = $(this).attr("href");
        const targetPosition = $(targetElement).offset().top;
        $("html, body").animate({scrollTop: targetPosition - 50},"slow");
    });

    $(window).on("scroll", stickyNavigation);

    function stickyNavigation () {
        const body = $("body");
        if($(window).scrollTop() >= navTop) {
            body.addClass("fixedNav");
            body.css("padding-top", nav.outerHeight() + "px");
        } else {
            body.removeClass("fixedNav");
            body.css("padding-top", 0);
        }

    }

});

