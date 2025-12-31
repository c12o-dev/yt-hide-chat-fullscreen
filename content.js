(() => {
    const TARGET_SELECTOR = "#panels-full-bleed-container";
    const STYLE_ID = "yt-hide-chat-fullscreen-style";

    // display:none を「style属性直書き」ではなくCSS注入でやる（元に戻しやすい）
    function ensureStyleTag() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
      /* 全画面のときだけ隠す：htmlにフラグ属性を付けて制御 */
      html[data-yt-hide-panels="1"] ${TARGET_SELECTOR} {
        display: none !important;
      }
    `;
        document.documentElement.appendChild(style);
    }

    function isFullscreen() {
        // Chromeの標準fullscreen
        return !!document.fullscreenElement;
    }

    function applyState() {
        ensureStyleTag();

        const isFull = isFullscreen();
        const currentState = document.documentElement.getAttribute("data-yt-hide-panels");

        if (isFull && currentState !== "1") {
            document.documentElement.setAttribute("data-yt-hide-panels", "1");
        } else if (!isFull && currentState === "1") {
            document.documentElement.removeAttribute("data-yt-hide-panels");
        }
    }

    // 全画面の開始/終了を検知
    document.addEventListener("fullscreenchange", applyState);

    // YouTubeは画面遷移で要素が後から出る/入れ替わるので監視
    const observer = new MutationObserver((mutations) => {
        // パネル要素に関連しそうな変更がある場合のみチェック
        // (YouTubeのチャットパネルは動的に追加・削除されるため)
        const hasRelevantChange = mutations.some(mutation =>
            mutation.type === "childList" &&
            (mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0)
        );

        if (hasRelevantChange) {
            applyState();
        }
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    // 初回適用
    applyState();
})();
