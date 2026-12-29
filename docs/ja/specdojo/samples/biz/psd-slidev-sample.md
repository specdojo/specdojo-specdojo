---
specdojo:
  id: biz:psd-slidev-sample
  type: ui
  status: draft
  rulebook: biz:psd-slidev-rulebook
  based_on:
    - biz:psc-sample
theme: default
title: 数え直しても合わない棚 — 売れたその場で、1 行書こう
lang: ja
colorSchema: light
favicon: "data:,"
fonts:
  provider: none
layout: cover
---

<!-- markdownlint-disable MD025 -->

<!--
完成例の読み方（資料には写さない）: 店、出来事、数は説明用の設定。
全ページの見た目は、付属の `psd-slidev-sample.css` にある。組み立てるときは、本書を `slides.md`、付属の CSS を `style.css` として同じフォルダに写す。
-->

# <span class="fig-title-main">数え直しても合わない棚</span> <span class="fig-title-sub">— 売れたその場で、1 行書こう</span>

<!--
場面: なし（表紙）
-->

---

# 丁寧に数えても、棚とノートの数が合わない

<div class="fig-compare">
  <div class="fig-card">
    <div class="fig-head">棚のラムネを数えると</div>
    <div class="fig-shelf">
      <span>ラムネ</span><span>ラムネ</span><span>ラムネ</span>
      <span>ラムネ</span><span>ラムネ</span><span>ラムネ</span>
      <span>ラムネ</span><span>ラムネ</span><span>ラムネ</span>
    </div>
    <div class="fig-number">残り 9&nbsp;個</div>
  </div>
  <div class="fig-between">
    <div class="fig-sign">≠</div>
    <div>店番を<wbr />替わった人が<wbr />見比べる</div>
  </div>
  <div class="fig-card fig-card--note">
    <div class="fig-head">ノートを見ると</div>
    <div class="fig-line">ラムネ</div>
    <div class="fig-number">残り 12&nbsp;個</div>
  </div>
</div>

<p class="fig-big">数え直しても 9&nbsp;個。数え方のせいではなさそうだ</p>

<div class="fig-source">説明用に作った、店番の例</div>

<!--
場面: S-01

夕方、学校帰りの子どもたちが引けたころです。店主が「夕飯の支度をしてくるから、ちょっと店番お願い」と奥へ入っていきます。

替わった私は、ラムネの棚を見ます。残りは 9 個。ところがノートでは、残り 12 個のはずです。

数え間違えたかな、と思って、もう一度数えます。やっぱり 9 個。
-->

---

# 理由が分からないと、つい誰かを疑ってしまう

<div class="fig-flow">
  <div class="fig-card">
    <div class="fig-head">数え直す</div>
    <div class="fig-text">やっぱり 9&nbsp;個</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card">
    <div class="fig-head">箱の裏をのぞく</div>
    <div class="fig-text">無い</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card fig-card--no">
    <div class="fig-head">子どもたちの<wbr />顔が浮かぶ</div>
    <div class="fig-text">嫌な気持ちになる</div>
  </div>
</div>

<p class="fig-big">皆さんの店でも、こんな夕方はありませんか</p>

<!--
場面: S-01
削る順: 2

箱の裏ものぞきます。無い。誰か、お金を払わずに持っていったんだろうか。さっきまでいた子どもたちの顔が浮かんで、嫌な気持ちになります。

皆さんの店でも、こんな夕方はありませんか。

数え間違いでも、持っていかれたのでもありませんでした。では、3 個はどこへ行ったのでしょうか。

（削るとき: 「もう一度数えても、やっぱり 9 個。数え間違いではありません。3 個はどこへ行ったのでしょうか」。次に「書く前に店番が替わると、売れた 3 個が見えない」のページを開く）
-->

---

# 書く前に店番が替わると、売れた 3&nbsp;個が見えない

<div class="fig-flow">
  <div class="fig-card">
    <div class="fig-head">3&nbsp;個売れる</div>
    <div class="fig-text">棚は 9&nbsp;個に減る</div>
    <div class="fig-text">ノートは 12&nbsp;個</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card fig-card--no">
    <div class="fig-head">店番を替わる</div>
    <div class="fig-text">次の店番には、<wbr /><strong>3&nbsp;個の差</strong>だけが<wbr />見える</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card">
    <div class="fig-head">店を閉めてから</div>
    <div class="fig-text">ノートに書いて、<wbr />やっと 3&nbsp;個減る</div>
  </div>
</div>

<p class="fig-big">2&nbsp;人とも正しい。それでも、数は合わない</p>

<div class="fig-source">説明用の計算例。始めは棚もノートも 12&nbsp;個で、減ったのは売れた 3&nbsp;個だけ</div>

<!--
場面: S-02

奥の店主に聞くと、答えはすぐに出ました。「ああ、さっき 3 個売れたよ。店を閉めてから書こうと思って」。

棚からは、売れた時に 3 個減ります。ノートからは、書いた時に 3 個減ります。その間に店番が替わったので、私には 3 個の差だけが見えました（C-01）。

店主は忘れていません。私も数え間違えていません。2 人とも正しいのに、数は合わないんです。
-->

---

# 売れたその場で書けば、差は 0&nbsp;個になる

| 書く時機       | ノートの残り  | 棚の残り      | 差                |
| -------------- | ------------- | ------------- | ----------------- |
| 店を閉めてから | 12 個         | 12 − 3 = 9 個 | 12 − 9 = **3 個** |
| 売れたその場   | 12 − 3 = 9 個 | 12 − 3 = 9 個 | 9 − 9 = **0 個**  |

<p class="fig-big">変えるのは、数え方ではなく、書く時機</p>

<div class="fig-source">店番を替わった時の数の計算例。この間に棚から減ったのは、売れた 3&nbsp;個だけ</div>

<!--
場面: S-02

もし店主が、売れたその場で書いていたらどうでしょう。棚も 9 個、ノートも 9 個。替わった私は、何も疑わずに店番を始められます（C-02）。

変えるのは、数え方ではありません。書く時機です。

とはいえ、お客さんが並んでいる時に、いちいち書いていられるでしょうか。
-->

---

# その場で書くのは、品名と個数の 1&nbsp;行だけ

<div class="fig-cols">
  <div class="fig-card fig-card--yes">
    <div class="fig-head">売れたその場で書く</div>
    <div class="fig-line fig-line--large">ラムネ 3</div>
  </div>
  <div class="fig-card">
    <div class="fig-head">店を閉めてから書く</div>
    <ul>
      <li>値段</li>
      <li>合計</li>
    </ul>
  </div>
</div>

<p class="fig-big">棚の数を合わせるのに、値段と合計は要らない</p>

<!--
場面: S-03

「そんな暇は無いよ」。店主にも、まずそう言われました。後ろに子どもが並んで、10 円玉を握って待っています。ノートに日付、品名、値段、合計と書いていたら、列は進みません。

だから、減らします。書くのは「ラムネ 3」。これだけです。棚の数を合わせるのに、値段も合計も要りません。それは、店を閉めてから落ち着いて書けばいいんです。
-->

---

# 次の人を呼ぶ前に書く、と決めておく

<div class="fig-flow fig-flow--four">
  <div class="fig-card">
    <div class="fig-head">お金を<wbr />受け取る</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card">
    <div class="fig-head">品物を<wbr />渡す</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card fig-card--yes">
    <div class="fig-head">1&nbsp;行書く</div>
    <div class="fig-text">「ラムネ 3」</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card">
    <div class="fig-head">次の人を<wbr />呼ぶ</div>
    <div class="fig-text">「はい、<wbr />次の人」</div>
  </div>
</div>

<p class="fig-big">順番が決まっていれば、いつ書くかを迷わない</p>

<!--
場面: S-03

書く順番も決めます。お金を受け取って、品物を渡して、1 行書く。それから「はい、次の人」。次の人を呼ぶ前と決めておけば、いつ書くかを迷いません。
-->

---

# 1&nbsp;行あれば、あの夕方も疑わずに済む

<div class="fig-flow">
  <div class="fig-card fig-card--yes">
    <div class="fig-head">3&nbsp;個売れる</div>
    <div class="fig-text">その場で書く</div>
    <div class="fig-text">「ラムネ 3」</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card">
    <div class="fig-head">店番を替わる</div>
    <div class="fig-text">ノートを見て、<wbr />棚を見る</div>
  </div>
  <div class="fig-arrow">→</div>
  <div class="fig-card fig-card--yes">
    <div class="fig-head">数が合う</div>
    <div class="fig-text">ノートは 9&nbsp;個</div>
    <div class="fig-text">棚も 9&nbsp;個</div>
  </div>
</div>

<p class="fig-big">次の人が知りたいのは、今、棚にあるはずの数</p>

<div class="fig-source">同じ計算例で、品名と個数を正しく 1&nbsp;回だけ書いた場合</div>

<!--
場面: S-03
削る順: 1

あの夕方を、もう一度やってみます。ラムネが 3 個売れました。店主は「ラムネ 3」と書いて、「ちょっとお願い」と奥へ入ります。私はノートを見て、棚を見ます。9 個と、9 個（C-02）。子どもたちを疑わなくて済みます。

私は、きちんとした記録を後で書くより、短い 1 行をその場で書くほうが、店番を替わる店には合っていると考えます。次の人が知りたいのは、今、棚にいくつあるはずかだからです。

これなら、明日の店でもできそうだと思いませんか。

（削るとき: 「書くのは 1 行、次の人を呼ぶ前。これなら、明日の店でもできそうだと思いませんか」。次に「明日、最初に店番を替わるまで、売れたその場で 1 行書こう」のページを開く）
-->

---

# 明日、最初に店番を替わるまで、<wbr />売れたその場で&nbsp;1&nbsp;行書こう

<div class="fig-cols fig-cols--three">
  <div class="fig-card">
    <div class="fig-head">いつまで</div>
    <div class="fig-text">店を開けてから、<wbr />最初に店番を<wbr />替わるまで</div>
  </div>
  <div class="fig-card fig-card--yes">
    <div class="fig-head">書くこと</div>
    <div class="fig-text">品名と個数</div>
    <div class="fig-text">例: ラムネ 3</div>
  </div>
  <div class="fig-card">
    <div class="fig-head">使うもの</div>
    <div class="fig-text">いつものノートを、<wbr />手の届く所に<wbr />開いておく</div>
  </div>
</div>

<p class="fig-big">書いていない販売は、次の店番には見えない</p>

<!--
場面: S-04

お願いは 1 つだけです。明日、店を開けてから最初に店番を替わるまで、売れるたびに「品名と個数」を 1 行書いてください。

1 日中でなくて構いません。新しい道具も要りません。いつものノートを、手の届く所に開いておくだけです。

そうすれば、替わる時にこう言えます。「さっき売れた分も、もう書いてあるよ」。

書いていない販売は、次の店番には見えません。明日の最初の 1 個から、その場で 1 行、書いてみてください。
-->

---

# 補足: 数え間違いと渡し間違いの差は、残る

<div class="fig-cols">
  <div class="fig-card fig-card--yes">
    <div class="fig-head">○ 無くせる差</div>
    <div class="fig-text">書く前に店番が替わって<wbr />出る差</div>
  </div>
  <div class="fig-card fig-card--no">
    <div class="fig-head">× 残る差</div>
    <ul>
      <li>数え間違い</li>
      <li>渡し間違い</li>
    </ul>
  </div>
</div>

<div class="fig-source">無くせる差の計算は、「売れたその場で書けば、差は 0&nbsp;個になる」のページの表にある</div>

<!--
場面: なし（補足）

「その場で書けば、数はいつも合うようになりますか」と聞かれたときに見せる。

いいえ。無くせるのは、書く前に店番が替わって出る差です（C-01、C-02）。数え間違いや渡し間違いの差は残ります。どの差が無くなるかは、書く時機を比べた表で確かめられます。
-->

---

# 補足: 1&nbsp;行書くのにかかる時間は、まだ測っていない

<div class="fig-cols">
  <div class="fig-card fig-card--no">
    <div class="fig-head">？ 今は分からない</div>
    <div class="fig-text">1&nbsp;行にかかる時間</div>
    <div class="fig-text">測ったら、資料に書き足す</div>
  </div>
  <div class="fig-card fig-card--yes">
    <div class="fig-head">○ 明日、確かめられる</div>
    <div class="fig-text">最初の交代まで書いて、<wbr />自分の店で<wbr />続けられそうか</div>
  </div>
</div>

<!--
場面: なし（補足）

「1 行書くのに、どのくらい時間がかかりますか」と聞かれたときに見せる。

まだ測っていないので、分かりません。測ったら、公開する資料の、書く 1 行を見せたページに書き足します。明日は、最初に店番を替わるまでの間だけ書いて、ご自分の店で続けられそうか見てください。
-->
