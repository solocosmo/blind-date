// The contact address is put together here, as on the old page, so that it is not
// sitting in the page as plain text for address harvesters.
document.querySelectorAll('[data-shows]').forEach(function (button) {
  button.addEventListener('click', function () {
    var address = ['dandeliondaughters', 'gmail.com'].join('@');
    var place = document.getElementById(button.getAttribute('data-shows'));
    place.innerHTML = 'Write to <a href="mailto:' + address + '?subject=Blind%20Date%20with%20a%20Book">' + address + '</a>';
    place.hidden = false;
    button.hidden = true;
  });
});
