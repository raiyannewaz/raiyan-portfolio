/* Fills the "under construction" page with the project that was clicked */
(function () {
  var names = { riderent: 'RideRent', eventree: 'Eventree', 'future-research': 'Future Research & Experiments' };
  var ids = { riderent: 'PROJECT_001', eventree: 'PROJECT_002', 'future-research': 'PROJECT_003' };
  var id = new URLSearchParams(location.search).get('id');
  var name = document.getElementById('project-name');
  var tag = document.getElementById('project-id');
  if (names[id]) {
    if (name) name.textContent = names[id];
    if (tag) tag.textContent = ids[id];
    document.title = names[id] + ' — raiyan.dev';
  }
})();
