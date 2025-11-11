$(document).ready(function() {
    // Custom JavaScript for handling modal events
    $('[data-target="#basicModal"]').click(function(){
        $('#basicModal').modal('show');
    });
    $('[data-target="#largeModal"]').click(function(){
        $('#largeModal').modal('show');
    });
    $('[data-target="#smallModal"]').click(function(){
        $('#smallModal').modal('show');
    });
});