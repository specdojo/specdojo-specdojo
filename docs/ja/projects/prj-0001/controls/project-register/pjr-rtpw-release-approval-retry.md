---
specdojo:
  id: prj-0001:pjr-rtpw-release-approval-retry
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T12:13:17Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-C4KY
---

# PJR-RTPW publish.mjs が、npm の自動の確認を待って承認をやり直すようにする

## 1. 概要

npm の自動の確認が終わる前に承認すると E409 で失敗し、スクリプトは承認をやり直さずに反映だけを待つ。0.19.2 では specdojo の承認が npmjs.com で要った。待ってやり直し、1 つのコマンドで公開まで進むようにする

## 2. 入力

- 2026-12-23 の 0.19.2 の公開で、specdojo の stage approve が E409（自動の確認が終わっていない。数分後にやり直すようにという案内）で失敗した。docs-site と docs-lint は続けて承認できた。スクリプトは反映を 66 回確かめる間に承認をやり直さず、indie が npmjs.com で承認して最後まで進んだ
- 承認の段は cli の tools/release/publish.mjs の段 7 にある。承認は package ごとに 1 回だけ起動する
- 2026-12-23 に indie が起票を承認し、期限を 12/31 とした

## 3. 完了条件

- 承認が「npm の自動の確認がまだ終わっていない」（E409、`can't be approved yet because automated review hasn't finished`）で失敗したときは、その package を後回しにしてほかの package の承認へ進み、間を空けて承認をやり直す。利用者が npmjs.com で承認しなくても、公開まで進む。
- やり直しの前に毎回 `latest` を確かめ、npmjs.com や別の端末で先に承認されていれば、承認を呼ばずに続きへ進む。
- やり直しで 2FA の操作がもう一度要るかを npm の公式の文書で確かめ、結果を対応結果に書いている。要る場合は、利用者の操作が増えすぎない間隔と回数にする。
- 待っている間の表示で、「自動の確認を待っていて、自動でやり直す」のか「手動の承認が要る」のかが分かる。手動の承認が要るときは、承認のコマンドも示す。
- E409 以外の失敗、標準入出力が端末でない場合、stage の ID が取れない場合の動きは変えない。`@specdojo/update` を先に承認する順番も変えない。
- 2FA を迂回したり、token・OTP を引数・ログ・ファイルに残したりしない。
- テスト（`cli:tests/tools/release-publish.test.ts`）で、E409 の後にほかの package が先に承認されること、やり直しで承認されること、先に手動で承認されたときに二度呼ばないこと、上限まで失敗したときの案内を確かめる。実際の公開・承認・login はしない。
- `CHANGELOG.md` と保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                                  | 担当 | 状態 | メモ |
| --- | ----------------------------------------------------- | ---- | ---- | ---- |
| 1   | npm の承認のやり直しと 2FA の扱いを公式文書で確かめる | DEV  | open | -    |
| 2   | `cli:tools/release/publish.mjs` の承認の段を直す      | DEV  | open | -    |
| 3   | テストと説明を合わせる                                | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
