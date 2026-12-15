/* Share Fly icon registry — custom SVG icons, zero emoji UI (UMD).
   Same Bangees icon system as the hub/CutLab: 24px grid, 1.8 stroke,
   rounded caps/joins, currentColor. Brand marks are filled paths.
   Self-contained copy so the PWA works offline. */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.ShareFlyIcons = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var F = ' fill="currentColor" stroke="none"';
  var ICONS = {
    plane: '<path d="M21 3.5 10.8 13.7"/><path d="M21 3.5 14.4 21l-3.6-7.3L3.5 10.1Z"/><path d="M10.8 13.7 21 3.5"/>',
    sendTray: '<path d="M12 15.5V4"/><path d="m7 8.5 5-5 5 5"/><path d="M4 15v3.5A2.5 2.5 0 0 0 6.5 21h11A2.5 2.5 0 0 0 20 18.5V15"/>',
    receiveTray: '<path d="M12 4v11.5"/><path d="m7 11 5 5 5-5"/><path d="M4 15v3.5A2.5 2.5 0 0 0 6.5 21h11A2.5 2.5 0 0 0 20 18.5V15"/>',
    folder: '<path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h3.6l2 2.7H18A2.5 2.5 0 0 1 20.5 9.7v7.8A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5Z"/>',
    trash: '<path d="M4.5 6.5h15"/><path d="M9.5 6V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4A1.3 1.3 0 0 1 14.5 4.8V6"/><path d="m6.3 6.5.8 12.2A2 2 0 0 0 9.1 20.5h5.8a2 2 0 0 0 2-1.8l.8-12.2"/><path d="M10 10.5v6M14 10.5v6"/>',
    key: '<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3"/><path d="m16 7.5 3 3M13.4 10.1l2.2 2.2"/>',
    qr: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M13.5 13.5h3v3h-3zM20.5 13.5v.01M17.5 17.5h3v3h-3zM13.5 20.5v.01" stroke-width="2.2"/><circle cx="7" cy="7" r="1.3"'+F+'/><circle cx="17" cy="7" r="1.3"',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 1 0-6.4-6.4l-1.6 1.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 1 0 6.4 6.4l1.6-1.6"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20.5 3.5v4.4h-4.4"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 6.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.8"/><path d="m8.4 12.4 2.5 2.5 4.8-5.4"/>',
    download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M4.5 20h15"/>',
    file: '<path d="M6.5 3.5h7L18.5 8v12a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6.5 3.5Z"/><path d="M13.5 3.5V8h5"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2.2"/><circle cx="9" cy="10" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.4 3.4 3-3 4.3 4.4"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.2"/><path d="m16 10.5 5-3v9l-5-3"/>',
    music: '<path d="M9.5 18.2V6l10-2v11.7"/><circle cx="6.8" cy="18.2" r="2.7"/><circle cx="16.8" cy="15.7" r="2.7"/>',
    archive: '<rect x="3.5" y="4.5" width="17" height="4.6" rx="1.4"/><path d="M5.5 9.1V18a1.8 1.8 0 0 0 1.8 1.8h9.4A1.8 1.8 0 0 0 18.5 18V9.1"/><path d="M10 13h4"/>',
    shield: '<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
    wifi: '<path d="M3 9.5a14 14 0 0 1 18 0"/><path d="M6 13.2a9.5 9.5 0 0 1 12 0"/><path d="M9 16.8a5 5 0 0 1 6 0"/><circle cx="12" cy="19.8" r="1.25"'+F+'/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    sparkles: '<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
    arrowRight: '<path d="M4.5 12h15"/><path d="m14 6 6 6-6 6"/>',
    devices: '<rect x="2.8" y="5" width="13" height="9.5" rx="1.8"/><path d="M7.5 18.8h4"/><rect x="16.8" y="10" width="4.6" height="9.5" rx="1.3"/><circle cx="19.1" cy="16.9" r=".7"'+F+'/>',
    /* Brand marks (filled) */
    whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.884 9.884 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"'+F+'/>',
    telegram: '<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"'+F+'/>'
  };

  function icon(name, size, cls) {
    var body = ICONS[name] || ICONS.plane;
    size = size || 20;
    return '<svg class="ic' + (cls ? " " + cls : "") + '" width="' + size +
      '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + "</svg>";
  }

  /* Hydrate <span data-icon="name" data-size="20"></span> placeholders. */
  function hydrate(scope) {
    (scope || document).querySelectorAll("[data-icon]").forEach(function (el) {
      if (el.dataset.done) return;
      el.innerHTML = icon(el.dataset.icon, +(el.dataset.size || 20));
      el.dataset.done = "1";
    });
  }

  return { ICONS: ICONS, icon: icon, hydrate: hydrate };
});
