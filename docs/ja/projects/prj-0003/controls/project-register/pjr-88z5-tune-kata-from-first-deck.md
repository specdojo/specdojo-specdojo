---
specdojo:
  id: prj-0003:pjr-88z5-tune-kata-from-first-deck
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T16:57:04Z"
  depends_on:
    - PJR-X4XJ
  approach: rulebook-maintenance
  targets:
    - biz:psd-slidev-rulebook
---

# PJR-88Z5 スライドとシナリオの型を、最初の資料で分かったことに合わせて直す

## 1. 概要

最初の資料を作って描いて分かった、外部への通信・余白・改行・図の作り方の決まりを、スライドの rulebook に足す。シナリオの rulebook の 2 点は案だけを書く。

## 2. 入力

- 元になる指摘は、PJR-PHYD の対応結果の「型を使って作りにくかった点」と、PJR-PHYD の入力の「直す 1」から「直す 4」にある。できた資料は `specdojo-presentations` の `presentations/specdojo-intro/` にある。
- オーケストレーターが描いて見て分かったこと。量の目安を守っても、中身がページの上に寄って下が大きく空いた。日本語は、語の途中で折れた。組み立ての確認では、どちらも見つからなかった。
- indie は最初の資料とシナリオをまだ見ていない。見た後の指摘は、別に直す。

## 3. 完了条件

- 外部への通信（文字の種類、favicon など）を止める設定が、必要になる理由と一緒に決まりか例にある。
- 中身がページの範囲をどれだけ使うかの目安と、日本語の改行の決まりと、その確かめ方がある。
- 図を HTML と CSS で作るときの決まりがある。`style.css` で最初に直す所の最小の例がある。
- 表紙の副題、削る順で「短く話すだけ」の場面のノートの書き方、シナリオの言い方と出典の文が違うときの扱いが決まっている。
- 今ある決まりと重ねず、長くしすぎない。最初の資料の題材・配色・ページ数を、すべての資料の決まりにしない。
- `biz:psc-rulebook` に足すとよい 2 点（質疑を会場が別に取るときの持ち時間、共通の問い合わせ先を章の頭に置くこと）は、本文を変えず、文案を対応結果に書く。
- `biz:psd-slidev-template` に合わせる所があれば、文案を対応結果に書く。
- `status` は `draft` のままにする。自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って直す | DEV  | open | -    |
| 2   | 実物を読んで確かめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
