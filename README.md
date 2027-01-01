# Moonlit Lull — Website

シックな雰囲気の、FFXIV対話店向けシングルページ風サイトです。
HTML / CSS / JavaScript のみで動作します。ビルド不要です。

## 起動方法
1. ZIPを解凍します。
2. `index.html` をブラウザで開きます。
3. `assets/ss/` 内の画像を自分のゲーム内SSに差し替えます。

## SSの差し替え
下記のファイル名で画像を配置してください（jpg/png/webpなど。HTML側の拡張子も合わせて変更できます）。

- `hero.jpg` — トップの背景
- `lounge-main.jpg` — お店の説明ページの写真
- `cast-01.jpg`, `cast-02.jpg`, `cast-03.jpg` — キャスト紹介
- `interior-01.jpg`, `interior-02.jpg`, `interior-03.jpg` — 内装ギャラリー

画像がない場合は、場所とファイル名を示すプレースホルダーが表示されます。
生成画像は使用していません。

## 予約リンクの設定
`script.js` 冒頭の `RESERVATION_LINKS` を編集してください。

```js
const RESERVATION_LINKS = {
  discord: "https://discord.gg/your-invite",
  x: "https://x.com/your_account"
};
```

不要なボタンは `index.html` から削除して構いません。

## テキストの編集
`index.html` 内の店名、営業時間、ワールド・ハウス情報、料金、キャスト名や紹介文を実際の情報に変更してください。現状のキャスト紹介・営業情報はサンプルです。

## 公開方法
静的サイトなので、Netlify DropやGitHub Pagesなどにアップロードできます。
Google Fontsを読み込むため、オンライン時はネット接続があると見出しのフォントが意図どおり表示されます。ネット接続がなくてもページ自体は動作します。

## 権利表記
本サイトはファンによる非公式ファンサイトです。FINAL FANTASY XIVおよび関連素材の権利は各権利者に帰属します。
