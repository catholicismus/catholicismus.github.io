(function () {
  var p = prompt("Enter password:");
  if (p !== "akilan-1-2-3") {
    document.documentElement.innerHTML = "";
    location.replace("about:blank");
  }
})();
