// Landlord's calendar: marks the dated items whose day has passed, using the visitor's own date. Nothing is sent anywhere.
(function () {
  'use strict';
  var items = document.querySelectorAll('.cal-item[data-date]');
  if (!items.length) return;
  var fr = (document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
  var now = new Date();
  var today = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
  Array.prototype.forEach.call(items, function (li) {
    if (li.getAttribute('data-date') >= today) return;
    li.classList.add('cal-past');
    var tag = li.querySelector('.cal-when');
    if (!tag) return;
    var s = document.createElement('span');
    s.className = 'log-tag cal-past-tag';
    s.textContent = fr ? 'Passé' : 'Past';
    tag.appendChild(document.createTextNode(' '));
    tag.appendChild(s);
  });
})();
