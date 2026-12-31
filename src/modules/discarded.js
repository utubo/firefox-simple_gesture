const url = location.search.substring(1);
document.title = url.replace(/^https?:\/\/(www\.)?/, '');
browser.runtime.onMessage.addListener((msg) => {
	if (msg?.type === 'TAB_ACTIVATED') {
		location.replace(url);
	}
});
