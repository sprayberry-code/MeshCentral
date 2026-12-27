const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');

test('restoring an idle tab logs out before activity can renew the session', () => {
    const view = fs.readFileSync(require.resolve('../views/default3.handlebars'), 'utf8');
    const document = new EventTarget();
    const window = { location: { href: '/' } };
    const timeout = 20 * 60 * 1000;
    const page = {
        document, window, urlargs: {}, QH() {}, desktop: null, terminal: null, files: null,
        serverinfo: { timeout, logoutonidlesessiontimeout: true },
        sessionActivity: Date.now() - timeout - 1000
    };
    vm.runInNewContext(view.slice(view.indexOf('function setSessionActivity()'), view.indexOf('function onMessage(')), page);
    document.hidden = false;
    document.dispatchEvent(new Event('visibilitychange'));
    page.setSessionActivity();
    page.checkIdleSessionTimeout();
    assert.equal(window.location.href, 'logout');
});
