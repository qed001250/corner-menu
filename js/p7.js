$(document).ready(function () {
    $('#circle-menu').click(function (e) { 
        e.preventDefault();
        $('.circle-menu').toggleClass(' active');
    });
});