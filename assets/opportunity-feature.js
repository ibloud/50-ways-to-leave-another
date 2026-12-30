// A dated editorial feature, not an employer application deadline.
let featureExpiryTimer;
function updateOpportunityFeatures() {
  clearTimeout(featureExpiryTimer);
  const now = Date.now();
  let next = Infinity;
  for (const feature of document.querySelectorAll('[data-feature-until]')) {
    const end = Date.parse(feature.dataset.featureUntil);
    const visible = Number.isFinite(end) && now < end;
    feature.hidden = !visible;
    if (visible) next = Math.min(next, end);
  }
  if (Number.isFinite(next)) {
    featureExpiryTimer = setTimeout(updateOpportunityFeatures, Math.min(next - now, 2147483647));
  }
}
updateOpportunityFeatures();
window.addEventListener('pageshow', updateOpportunityFeatures);
document.addEventListener('visibilitychange', updateOpportunityFeatures);
