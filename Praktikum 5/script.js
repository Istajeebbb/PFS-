$(document).ready(function(){
  $(".mode-toggle").click(function(){
    $("body").toggleClass("light-mode");
    if($("body").hasClass("light-mode")){
      $(".mode-toggle i").removeClass("bx-sun").addClass("bx-moon");
      $(".mode-toggle span").text("Dark Mode");
    }else{
      $(".mode-toggle i").removeClass("bx-moon").addClass("bx-sun");
      $(".mode-toggle span").text("Light Mode");
    }
  });
  $(".navbar a").on("click",function(e){
    if(this.hash!==""){e.preventDefault();const hash=this.hash;$("html, body").animate({scrollTop:$(hash).offset().top-70},800);$(".navbar a").removeClass("active");$(this).addClass("active");}
  });
  $(window).scroll(function(){
    if($(this).scrollTop()>50){$(".header").addClass("shadow-sm");}else{$(".header").removeClass("shadow-sm");}
  });
  const revealElements=$(".reveal");
  $(window).on("scroll",function(){
    const windowHeight=$(window).height();const scrollY=$(window).scrollTop();
    revealElements.each(function(){const elementTop=$(this).offset().top;if(scrollY+windowHeight-100>elementTop){$(this).addClass("visible");}});
  });
});
