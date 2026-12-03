/* One Mic. Your Energy.: one switch for every /one-mic/ page.

   phase     "call"    open call: recruiting vendors, rooms, classes and artists
             "lineup"  date, venue, tickets and lineup announced
             "recap"   the archive: recap video, playlists, photos
   eventEnd  when the event ends, written in full with the time and the UTC offset,
             e.g. "2027-03-14T23:00:00-04:00". Leave "" until the date is confirmed.
             Once that time passes, every page closes applications by itself (phase "after")
             and stays that way until the recap is released.

   At each phase release, also set data-phase on the <html> tag of the six pages,
   so they are right with JavaScript off.
*/
// Sat 19 Dec 2026, 3 PM to midnight Eastern (owner, 2026-12-02): the event ends at 00:00 on 20 Dec, UTC-5.
var ONE_MIC = { phase: "call", eventEnd: "2026-12-20T00:00:00-05:00" };

(function () {
  if (["call", "lineup", "recap"].indexOf(ONE_MIC.phase) === -1) ONE_MIC.phase = "call";
  // A date without a time and offset would be read as UTC and flip the pages a day early, so it is ignored.
  var full = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(ONE_MIC.eventEnd);
  var end = full ? Date.parse(ONE_MIC.eventEnd) : NaN;
  if (ONE_MIC.phase !== "recap" && end && Date.now() > end) ONE_MIC.phase = "after";
  document.documentElement.setAttribute("data-phase", ONE_MIC.phase);
})();
