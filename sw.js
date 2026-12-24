// Keeps the whole editor on the iPad, so it opens instantly and works with no internet.
const VERSION = "pmpad-ff0bab391c01";
const CORE = ["./", "index.html", "editor.html", "manifest.webmanifest", "favicon.ico", "images/192.png", "images/512.png", "images/apple-touch-icon.png", "static/easy3d.js", "static/rpgkit.js", "js/addon-default-entry.6a6f2dae87f6ef33b945.js", "js/addon-entry-2d-color-picker.197aab20e1c0e9959b6a.js", "js/addon-entry-better-img-uploads.4030f050e23df4a9e24e.js", "js/addon-entry-block-count.3d0532bd67b012912187.js", "js/addon-entry-block-palette-icons.0375101ca94b4ffa2139.js", "js/addon-entry-blocks2image.10cb86fc26d09f222bc0.js", "js/addon-entry-cat-blocks.84fb09482ed59dd98892.js", "js/addon-entry-clones.86a6298a2c27e5acabf2.js", "js/addon-entry-columns.f149ab02cd8d832e7af4.js", "js/addon-entry-custom-block-shape.5d2a47014450e597c8f0.js", "js/addon-entry-custom-block-text.43fc953afc66d3f6c4c5.js", "js/addon-entry-custom-zoom.40e6f11b254502680c60.js", "js/addon-entry-debugger.fa9c5bf3de37dce488c8.js", "js/addon-entry-default-costume-editor-color.3db7cdcd45ae50107d33.js", "js/addon-entry-disable-paste-offset.e2a3bffafc90b9f8be13.js", "js/addon-entry-disable-stage-drag-select.649933153d7280caa9d6.js", "js/addon-entry-editor-buttons-reverse-order.0f0bbd3f21a120ed94fd.js", "js/addon-entry-editor-colored-context-menus.aa9bf1d1badc52c7a907.js", "js/addon-entry-editor-extra-keys.60fa877e97291f752cb0.js", "js/addon-entry-editor-sounds.e3b828e2a9b49eebcddf.js", "js/addon-entry-editor-stage-left.2f495f443888ea8dcb5a.js", "js/addon-entry-editor-theme3.5ecf47795285c7d6be61.js", "js/addon-entry-fullscreen.60b8ed665cc44b598bfa.js", "js/addon-entry-gamepad.f25db8060ba663ed5b57.js", "js/addon-entry-hide-delete-button.b9b09fccac0a668fb6c1.js", "js/addon-entry-hide-flyout.c722f946e0e822e580da.js", "js/addon-entry-hide-new-variables.ca738773b943e6e78d71.js", "js/addon-entry-hide-stage.0a2dc9e371a98c6d378a.js", "js/addon-entry-initialise-sprite-position.14280c69ddf675568ce9.js", "js/addon-entry-load-extensions.cede0d477292932901dc.js", "js/addon-entry-mediarecorder.f0cb489b1a7740141a37.js", "js/addon-entry-mouse-pos.9f4fa51833abf6b1e3fe.js", "js/addon-entry-no-script-bumping.70ca1f6a908cdc990b07.js", "js/addon-entry-number-pad.fd095cbd01fdcb5bf7df.js", "js/addon-entry-paint-by-default.ba91cdc1dd9490bf6d44.js", "js/addon-entry-paint-snap.be63ca17f24bee1ccd5c.js", "js/addon-entry-remove-curved-stage-border.f6b7859de486f7e7c423.js", "js/addon-entry-remove-sprite-confirm.de36c0db5b12c1c493d6.js", "js/addon-entry-script-snap.d1af484a2420065cc9c0.js", "js/addon-entry-search-sprites.ffc9a1eb67152a874d97.js", "js/addon-entry-sprite-properties.6a7e1fe208d22484bff2.js", "js/addon-entry-swap-local-global.39930dba6e2efc6630dc.js", "js/addon-entry-transparent-orphans.561528b3ef31c69a059b.js", "js/addon-entry-tw-disable-cloud-variables.9f3c6f5de3c978698ee0.js", "js/addon-entry-tw-remove-backpack.83a24f185875ad4c2346.js", "js/addon-entry-tw-remove-feedback.5954328e2e8906a399ce.js", "js/addon-entry-tw-straighten-comments.d28f18fbd036406c8612.js", "js/addon-entry-vol-slider.078aedf534265bad7f17.js", "js/addon-entry-zebra-striping.222317b07773d2e34b38.js", "js/addon-l10n-de.dbf1d6514ae5b0a24970.js", "js/addon-l10n-es.03789888eba7e7a13460.js", "js/addon-l10n-fr.b2905af4ee124dc45f49.js", "js/addon-l10n-hu.265e4858ce753e63c5ad.js", "js/addon-l10n-it.c1a7bd67cd78968f6bbb.js", "js/addon-l10n-ja.f7a14f0ed7b1391c78fe.js", "js/addon-l10n-ko.1f896a95cb869d9e181c.js", "js/addon-l10n-nl.99c900695ff4b69ce39c.js", "js/addon-l10n-pl.2767c014852bc1fb0786.js", "js/addon-l10n-pt.9b1eed134f0a67a9620c.js", "js/addon-l10n-ro.d3d189ac994bb9d36b41.js", "js/addon-l10n-ru.37b8be972ca667ce48cf.js", "js/addon-l10n-sl.d5923407c03bf853e887.js", "js/addon-l10n-tr.2dcda9d2687e0f1d0704.js", "js/addon-settings.c5c1a6740e058b0d214f.js", "js/addon-settings~editor~fullscreen~player.48849f7a59597a876c7a.js", "js/addons.a55aa985eb7eceb94031.js", "js/credits.652464fa34e87365ba68.js", "js/editor.14c540cce276b60f7b5d.js", "js/editor~fullscreen~player.f735b0820d8abe159caa.js", "js/extension worker.486e3e5dbb61b3ac5c84.js", "js/extension-worker/extension-worker.2d132225f4708ab77121.js", "js/fullscreen.12018b6a23b0aa9e7339.js", "js/iframe-extension-worker.805153da5bc8ce8aa25e.js", "js/library-backdrops.bdd5f9da4bc899616244.js", "js/library-costumes.fe59a88be891c36cb873.js", "js/library-sounds.6ec90bb4fe9968f533cc.js", "js/library-sprites.79df8adc978bd89905d0.js", "js/player.480193cbe9b6cb970c36.js", "js/sb.d1a4b93a80e5cf649077.js", "js/vendors~addon-settings~credits~editor~fullscreen~player.26ee2158aa38c34630e8.js", "js/vendors~editor~fullscreen~player.1b570b51704f0cb5bfb9.js", "ba377e55b920a47503f8.worker.js", "static/posestudio.js", "static/posestudio.png"];
self.addEventListener('install', e => {
    self.skipWaiting();
    e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
    e.waitUntil((async () => {
        // keep the one before too, so a page that is still open can finish loading its parts
        const mine = (await caches.keys()).filter(k => k.startsWith('pmpad-'));
        const keep = new Set([VERSION, ...mine.filter(k => k !== VERSION).slice(-1)]);
        await Promise.all(mine.filter(k => !keep.has(k)).map(k => caches.delete(k)));
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', e => {
    const req = e.request;
    const url = new URL(req.url);
    if (req.method !== 'GET' || url.origin !== location.origin) return;
    // always look in this version's copy first, so an update really replaces the old editor
    const find = what => caches.open(VERSION).then(c => c.match(what)).then(hit => hit || caches.match(what));
    if (req.mode === 'navigate') {
        e.respondWith(find('index.html').then(r => r || fetch(req)).catch(() => fetch(req)));
        return;
    }
    e.respondWith(find(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
    })).catch(() => fetch(req)));
});
