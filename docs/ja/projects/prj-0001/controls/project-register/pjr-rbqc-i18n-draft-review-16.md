---
specdojo:
  id: prj-0001:pjr-rbqc-i18n-draft-review-16
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T22:42:47Z"
  completed_at: "2026-12-23T06:56:42Z"
  conclusion: 第 16 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-RBQC draft の英語版を別の agent がレビューする（第 16 組／18）

## 1. 概要

opus が訳した第 16 組の 1 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 16 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 1 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/references/command-reference-exec.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                                      | 担当  | 状態 | メモ                             |
| --- | ------------------------------------------------------------------------- | ----- | ---- | -------------------------------- |
| 1   | 原文と英訳を 1 文ずつ（表はセルごと、コードは訳した行ごとに）照合して直す | fable | done | 全 6 章。意味の直し 5 件         |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す                      | fable | done | 読みやすさの直し 4 件            |
| 3   | 日本語の残り・章名・文書名・訳語を確かめる                                | fable | done | 章名 13 件・文書名 15 件が一致   |
| 4   | 整形・lint・構造の検査を流す                                              | fable | done | 結果は「検証と申し送り」に書いた |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した `cli:docs/en/specdojo/references/command-reference-exec.md`（英語 888 行、原文 886 行）の全文を、原文 `cli:docs/ja/specdojo/references/command-reference-exec.md` と照合した。本文は 1 文ずつ、表はセルごと、コードブロックは訳した行ごとに見た。その後、原文を見ずに英語だけで通読し、直した箇所を原文と照合し直した。

変更したのは英語版 1 件だけである。数値・条件・例外・コマンド・ID・構造は変えていない。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、保護された設定は変えていない。一時ファイルは作っていない。

### 5.2. 意味・強さ・範囲の直し

| 原文（場所・抜粋）                                                             | 直す前の訳                                                                  | 直した訳                                                                           | 種類・判断                                                                                                     |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 「実行する」の表 `exec stop`: 終わった評価を取り込んで止める                   | merges the finished evaluations, and stops                                  | takes in the finished evaluations, and stops                                       | 動作: merges は Git の merge に読める。評価の結果を取り込む意味に戻した                                        |
| 「exec run」の詳しい動き: 予約 lock のない古い予約を回収します                 | collects old reservations / the detailed rules on estimation and collection | reclaims old reservations / rules on estimating ranges and reclaiming reservations | 動作: collects は集めるだけに読め、予約を解いて空ける意味が落ちていた                                          |
| 「exec run」の詳しい動き: 指定のない段は run に記録された agent を引き継ぎます | a stage without a specification takes over the agent recorded in the run    | a stage without a specification reuses the agent recorded in the run               | 動作: takes over は段が agent を奪う読みになり、同じ文書の `--take-over`（claim の持ち主を替える）とも紛れる   |
| 「routine run」の詳しい動き: dashboard の「routine 実行状況（昨日・本日）」    | the routine execution status (yesterday and today) in the dashboard         | “routine execution status (yesterday and today)” in the dashboard                  | 範囲: 引用符が落ち、画面の節の名前でなく状態そのものを指す読みになっていた。翻訳標準の引用符の決まりに合わせた |
| 「exec smoke」の詳しい動き: 対象一覧を 1 か所用意してください                  | in exactly one place                                                        | in one place                                                                       | 足しすぎ: 原文に無い exactly を足していた                                                                      |

読みやすさだけの直しは 4 件である（「exec resume」の 2 文の take over の言い換え、「exec release」の `the operation of obtaining` を `the practice of obtaining` へ、「exec trial」の `Reflection in agent selection` を `Applying the comparisons to agent selection` へ）。

### 5.3. 日本語の残り・章名・訳語

- 日本語が残るのは「exec smoke」の `（PJR-XXXX・PJR-YYYY）のうち` の 1 か所だけである。CLI が読み取る日本語の書式そのもので、翻訳標準の「訳さないもの」のとおりバッククォートの中に残し、英語の説明が添えてある。直していない。
- 同じ章のコードブロックの `PJR-XXXX・PJR-YYYY` は `PJR-XXXX, PJR-YYYY` と訳してある。`cli:src/exec/smoke.ts` は目印の間の ID を区切りによらず読むため、動きは変わらない。直していない。
- 名前を挙げている章 13 件は、英語版の参照先の見出しと同じである。`Waiting in order for items whose ranges of changes overlap`、`Difficulty routing of register`、`Resuming a register execution`、`Choosing an execution path`、`Returning a blocked task`、`Comparing agents with the same plan`、`exec-defaults`、`Antigravity (agy) provider`、`Watching for stopped runs`、`Coexisting with an orchestrator that stays running`、`Migrating existing records`、`grade`、`merge` を確かめた。同じ文書の中の `exec queue`・`exec stop`・`exec watch` も見出しと同じである。
- 文書名 15 件は、英語版の H1 と同じである。英語版のない `specdojo:pm-review-viewpoints` の表示名 `Common Review Viewpoints` は、ほかの英語版 4 か所と同じである。
- 訳語は用語集と翻訳標準に合っている。「予約の列」は `exec queue`、「申し送り」は `handoff`、「記帳」は `recording`、「個票」は `ticket`、「統合先」は `integration destination`、「見張り」は `watch`、「完了条件」は `done criteria` である。強さの訳（`must`・`may`・`can`・`Required`）に食い違いは無い。
- 「区切り」の訳 `break` は英語だけでは少し取りにくいが、英語版の exec 運用ガイドの見出し `Stopping a running automatic execution at a break` と同じ語なので変えていない。

### 5.4. 原文の側の食い違い（直していない）

- 「exec run」の詳しい動きの wikilink の表示名が `exec worktree ガイド` で、参照先の題 `exec worktree運用ガイド`（同じ文書のほかの 2 か所の表示名）と違う。英語版は 3 か所とも `exec worktree Operation Guide` である。
- 実行の置き場のプレースホルダの書き方が `<execution_path>`・`<execution-path>`・山括弧なしの `execution_path/` の 3 通りある。英語版は原文のままにしてある。
- 同じ文書への参照に、wikilink と相対パスの Markdown リンクが混ざっている（exec 運用ガイド・exec 設定ガイド・登録簿運用ガイド・Job 定義標準）。
- 「段」が、予約の列の段・Job の `task.steps` の段・pipeline の段の 3 つを指す。英語版は前後の文脈で `stage` と `step` に分けている。
- 見出し「終了コードと安定度」の 3 つの節（exec watch・exec smoke・agent run）は、安定度に触れていない。

### 5.5. 決まりの案

この組は 1 件だけなので、2 件以上の文書にある同じ種類の誤りは無い。翻訳標準と用語集に足す決まりの案は無い。

### 5.6. 検証と申し送り

- 英語版と個票への Prettier と markdownlint は通った。project のカタログの検証は error が無い（対象外の sample の warning だけ）。
- 英語版への `specdojo-docs-lint translation-structure` は、executor の権限では流せなかった。直しは既存の行の中の語句だけで、見出し・表・コードブロック・リンク・行数（888 行）は変えていない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts`（`cli:test-docs`）と全体の lint は親の検証に、用語の警告の一覧は orchestrator に任せる。
- 残課題は、「原文の側の食い違い」の 5 件を日本語の側で直すかどうかの判断である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review]]: レビューの手順の出どころ
- [[prj-0001:pjr-9xyz-i18n-draft-translate-16]]: 同じ組の「英訳する」の項目
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 統括の項目
- [[specdojo:command-reference-exec]]: レビューした文書
- [[specdojo:translation-standard]]: 訳語・強さ・訳さないものの決まり
