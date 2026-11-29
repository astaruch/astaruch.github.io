(function () {
  try {
    if (window.self !== window.top) {
      document.documentElement.remove();
    }
  } catch (_err) {
    document.documentElement.remove();
  }
})();
