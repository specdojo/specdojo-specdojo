---
specdojo:
  id: prj-0001:pjr-rtpw-release-approval-retry
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T12:13:17Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:31:46Z"
  conclusion: npm の自動の確認が終わらず承認が失敗したとき、後回しにして 3 分おきに 5 回までやり直す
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

| No  | 作業                                                  | 担当 | 状態 | メモ                             |
| --- | ----------------------------------------------------- | ---- | ---- | -------------------------------- |
| 1   | npm の承認のやり直しと 2FA の扱いを公式文書で確かめる | DEV  | done | 結果は対応結果の「2FA の扱い」   |
| 2   | `cli:tools/release/publish.mjs` の承認の段を直す      | DEV  | done | 3 分おき、5 回までやり直す       |
| 3   | テストと説明を合わせる                                | DEV  | done | テストの実行は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- `cli:tools/release/publish.mjs`: 承認が自動の確認待ちの E409 で失敗した package を後回しにし、同じ組のほかの package を承認してから、3 分おきに 5 回まで承認をやり直す。やり直しの直前に `latest` を確かめ、反映済みなら承認を呼ばない。上限に達したら手動の承認を案内し、反映を待ち続ける。
- 待つ間の表示を「自動の確認待ち」（自動でやり直す）と「手動の承認が必要」（承認のコマンド付き）に分けた。
- E409 の理由は npm の標準エラーで見分ける。標準エラーは端末へそのまま流し、判定のためにメモリーに持つだけで、ログやファイルには書かない。標準入力と標準出力は npm に直接つないだままで、2FA の入力は読まない。
- `cli:tools/release/publish.d.mts`・`cli:CONTRIBUTING.md`・`cli:tests/tools/release-publish.test.ts` を合わせた。

### 5.2. 2FA の扱い

- **やり直しでも 2FA が要る前提にした。** npm の公式の文書は、承認のたびに 2FA を求めると説明している（<https://docs.npmjs.com/staged-publishing>、<https://docs.npmjs.com/cli/v11/commands/npm-stage>）。E409 の後のやり直しで 2FA を省けるかは書かれていない。
- npm の実装（11.18.0 の `lib/utils/auth.js`）は、2FA を求められると、認証の後に同じ要求を送り直す。前の 2FA の結果は、次の起動へ引き継がない。E409 が 2FA の後に返ることは、ほかのプロジェクトの報告による（<https://github.com/navels/neal/pull/90>）。公式の文書には記載がない。
- 公開では、同じ IP と token の 2FA を 5 分間省ける（2022 年の告知 <https://github.blog/changelog/2022-07-26-general-availability-of-improved-2fa-experience-in-npm/>）。`stage approve` にも効くかは確かめられていない。
- `npm stage view` は確認中も `staged` のままという報告があり（<https://github.com/ErikBean/factory/pull/29>）、完了を事前に見分ける方法は見つからなかった。
- 確認は 1〜4 分から数分という報告に合わせ、5 分より短い 3 分の間隔とした。2FA の操作は、1 つの package につき最初の 1 回とやり直しの最大 5 回になる。

### 5.3. 残課題

- 実際の公開では確かめていない。次の公開で、やり直しの動きと、2FA を求められる回数を確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c4ky-release-script-update-package]]: 承認を起動する段の元の対応
- [[prj-0001:pjr-5kry-release-publish-script]]: 公開のスクリプトの最初の対応
