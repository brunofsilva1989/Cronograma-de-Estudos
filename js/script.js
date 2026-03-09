var dayColors = ['active-green','active-amber','active-green','active-amber','active-purple'];

    $('#dayTabs .day-btn').on('click', function() {
      var day = $(this).data('day');

      // reset buttons
      $('#dayTabs .day-btn').removeClass('active-green active-amber active-purple');
      // activate clicked
      $(this).addClass(dayColors[day]);

      // show correct panel
      $('.day-panel').hide();
      $('[data-panel="' + day + '"]').fadeIn(200);
    });