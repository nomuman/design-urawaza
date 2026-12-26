# design-urawaza

[![CI](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml/badge.svg)](https://github.com/nomuman/design-urawaza/actions/workflows/ci.yml)

[English](README.md)

再生ボタンの三角形、どれが中央に見えますか。円はすべて直径96px。三角形だけを少しずつ上げています。

![三角形を中央から0、2、4px上げた再生ボタン。点線は円の中心を示す](examples/play-button.svg)

`design-urawaza` は、画面やスライドの余白、色、配置を見直すためのスキルです。変更前と並べて、実際に使うサイズで違いを確かめます。

[実寸で比べる見本](examples/play-button.html)をダウンロードしてブラウザで開くと、直径を32・64・96pxに切り替えられます。96pxと32pxで一つずつ選び、「中心線を表示」を押すと、選んだ三角形が同じ高さに実寸で並びます。「やり直す」で選択と中心線を消して96pxに戻せます。選択はブラウザに保存しません。

三つのどれもしっくりこなかったら、選んだボタンの複製を**0.5 pxずつ**動かせます。中心線を出してずれを確かめ、手元で使うSVGとして保存できます。調整は直径ごとに独立し、同じ直径で別の候補を選ぶとその位置からやり直せます。

「このSVG、どの大きさでも使える？」を開くと、SVGごと縮めた場合とずらす幅を固定した場合を実寸で比べられます。直径96 pxで3 px上げた三角形を、直径32 pxに縮めたらどう見えるでしょう。

## 試し方

```sh
npx skills add nomuman/design-urawaza --skill design-urawaza
```

手動で導入する場合は[スキルのフォルダ](skills/design-urawaza)を丸ごとコピーします。画像を添えて、次のように依頼します。

> 直径96pxの再生ボタンで、三角形が少し下に見えます。タップできる範囲はそのままにして、2px上げた案と元の配置を比べてください。32pxでも確かめてください。

## 一度に変えるのは一つ

| 気になるところ | まず試すこと | 採用する前に見るところ |
| --- | --- | --- |
| 文字が沈んで見える | 文字だけを少し上げる | 小さなボタンでは元の位置が読みやすいか |
| バッジの色が弱い | 同じ色を小さなバッジと広い背景に置く | 濃淡を変えても文字が読めるか |
| 見出しと写真が釣り合わない | 写真側の余白だけ変える | 見出しが折り返しても偏らないか |

上下の余白を48対52にするのは比較の出発点です。50対50ですでに自然に見えるなら、そのまま残します。

[4つの比較例](examples/optical-adjustments.md)と[調整の手順](skills/design-urawaza/SKILL.md)に、変更を見送る条件も書いています。手順の後半には、触った瞬間の仕上げも9手あります。スタッガー、オーバーシュート、エレベーション、共有要素遷移、モメンタム、楽観的UI、ドハティの閾値、フリクション、エンプティステート。「いい感じに」ではなく名前と数値で頼むための一覧です。一覧が一度に出るなら50ミリ秒ずつのスタッガー、いいねの手ごたえが無いなら0.4秒以内のオーバーシュート、読み込みが白画面ならスケルトン、という具合です。文章の要点を先に決めたいときは [punchline-first](https://github.com/nomuman/punchline-first) も使えます。

## 出典とクレジット

以下の資料を参考に、画面で気になる点から調整方法を選べるよう整理しました。

- 原佑一（サイバーエージェント）「美しいUIを作るためにデザイナーが意識している ちょっとした考え方」Speaker Deck — https://speakerdeck.com/yuichi_hara7/mei-siiuiwozuo-rutameni-dezainagayi-shi-siteiru-tiyotutositakao-efang
- @mai_designlabo（NOGUCHI DESIGN）「デザインがしっくりこないときに試す裏技集」 — https://x.com/mai_designlabo/status/2124148025488757089
- @fujikururi「スライドの『AIっぽさ』図解」 — https://x.com/fujikururi/status/2124647602448982268（スライドを通して見るときの確認項目）

## ライセンス

[MIT](LICENSE)
