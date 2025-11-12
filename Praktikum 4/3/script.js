$(document).ready(function () {
  $(".mode-toggle").click(function () {
    $(".home").addClass("fade-out"); // Efek transisi halus
    setTimeout(() => {
      $("body").toggleClass("light-mode");
      $(".home").removeClass("fade-out");

      if ($("body").hasClass("light-mode")) {
        $(".mode-toggle i").removeClass("bx-sun").addClass("bx-moon");
        $("#mode-text").text("Dark Mode");
      } else {
        $(".mode-toggle i").removeClass("bx-moon").addClass("bx-sun");
        $("#mode-text").text("Light Mode");
      }
    }, 300);
  });
});
