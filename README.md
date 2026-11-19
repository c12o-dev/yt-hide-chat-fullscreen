# yt-hide-chat-fullscreen

YouTube を全画面表示にしたとき、ライブ配信やプレミア公開のチャットパネルを隠す Chrome 拡張です。
全画面を抜けると、チャットは元どおり表示されます。

## インストール

Chrome ウェブストアには公開していません。リポジトリを手元に置いて読み込みます。

1. このリポジトリをクローン(またはダウンロード)します。
2. Chrome で `chrome://extensions` を開き、右上の「デベロッパー モード」をオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」を押し、クローンしたフォルダを選びます。

ビルドは不要です。`manifest.json` と `content.js` の 2 ファイルだけで動きます。

## 使い方

設定はありません。YouTube の動画ページ(`/watch`、`/live`)を開いて全画面にすると、チャットパネルが消えます。

## しくみ

- `fullscreenchange` イベントで全画面の開始と終了を検知し、`<html>` に `data-yt-hide-panels="1"` を付け外しします。
- 注入した CSS が、この属性が付いているあいだだけ `#panels-full-bleed-container` を `display: none` にします。
- YouTube はページ遷移で要素を差し替えるので、`MutationObserver` で DOM の変化を見て状態を当て直します。

要素の style 属性を直接書き換えないので、全画面を抜ければ YouTube 側の表示状態にそのまま戻ります。

## 権限

ホスト権限は `https://www.youtube.com/watch*` と `https://www.youtube.com/live*` だけです。
通信もデータの保存もしません。

## 制限

- YouTube の DOM 構造(`#panels-full-bleed-container`)に依存しています。YouTube 側の変更で動かなくなることがあります。
- ブラウザ標準の全画面だけが対象です。シアターモードでは何もしません。

## ライセンス

[MIT](LICENSE)
