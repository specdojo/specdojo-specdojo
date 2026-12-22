---
specdojo:
  id: prj-0001:pjr-yt7b-i18n-ready-translate-02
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
  registered_at: "2026-12-22T16:28:01Z"
  completed_at: "2026-12-22T20:23:44Z"
  conclusion: 第 02 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-YT7B ready の文書と型を英訳する（第 2 組／12）

## 1. 概要

全件の英訳のうち第 2 組の 2 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 2 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/guides/exec-config-guide.md`
  - `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                          | 担当     | 状態 | メモ                                             |
| --- | ----------------------------- | -------- | ---- | ------------------------------------------------ |
| 1   | `exec-config-guide` の英訳    | executor | done | 原文の `source_hash` を記録し、`status` は draft |
| 2   | `exec-worktree-guide` の英訳  | executor | done | 同上                                             |
| 3   | 構造の検査・整形・lint の確認 | executor | done | 用語の warning の一覧は未確認（対応結果を参照）  |

## 5. 対応結果

- 成果物: `cli:docs/en/specdojo/guides/exec-config-guide.md` と `cli:docs/en/specdojo/guides/exec-worktree-guide.md` を新しく作った。日本語は残っていない。
- 検査: `translations.test.ts`、Prettier、markdownlint が通った。`specdojo-docs-lint translation-structure` は executor の権限で動かせず、用語の warning の一覧は見ていない。
- 既存の英語版が引用している見出し（“Difficulty routing of register”、“Policy for passing evidence and logs”、“Distribution and scaffolding of provider settings”、“Two-part structure of the agent rosters and migration”、“merge”）は、同じ文字列にした。

用語集に無く、訳して使った語は次のとおり。

| 語           | 訳                   | 場所                                                          |
| ------------ | -------------------- | ------------------------------------------------------------- |
| 分割コマンド | split commands       | `exec-worktree-guide` の全体                                  |
| 実体         | entity               | `exec-config-guide` の “Defining agents” と、名簿の移行の章   |
| 合流         | join                 | `exec-config-guide` の “Settings for the whole run” など      |
| 枠           | slot                 | 同上                                                          |
| 手当て       | remedy               | `exec-config-guide` の “Remedies of the watch”                |
| 止まり       | stop                 | 同上と “Diagnosing stops that need a decision”                |
| 無人実行     | unattended execution | `exec-config-guide` の権限の章                                |
| 秘匿処理     | masking              | `exec-config-guide` の “Policy for passing evidence and logs” |
| 合成コマンド | composite command    | `exec-config-guide` の “Judging validation results”           |
| 畳む         | fold                 | `exec-worktree-guide` の “Merge in automatic execution”       |

参照先の英語版がまだ無いものは次のとおり。見出しを挙げた箇所は仮の訳なので、英語版ができたら文字列をそろえる。

| 参照先                                                                                                                                 | 仮に訳した見出し                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `multi-repository-guide`                                                                                                               | “Worktrees of multiple repositories and the order of integration”、“Failure and resumption of integrating multiple repositories” |
| `schedule-operation-guide`                                                                                                             | “Recording execution records”                                                                                                    |
| `schedule-design-guide`                                                                                                                | `executor / reporter pipeline`                                                                                                   |
| `exec-watch-guide`                                                                                                                     | “Applying remedies to stopped executions”、“Proposed diagnosis of stops that need a decision”                                    |
| `specdojo-config-reference`                                                                                                            | “Keys of `run`”                                                                                                                  |
| `template-authoring-standard`                                                                                                          | `When to use other placeholder notations`                                                                                        |
| `approach-reference`、`git-branching-standard`、`command-reference-exec`、`command-reference-grade`、`sysd-antigravity-agent-settings` | なし（文書名だけを参照）                                                                                                         |

残課題: 作業用の下書き 2 件（project の `tmp/assemble.mjs` と `tmp/exec-worktree-guide.draft.md`）は、executor に削除の権限が無く task worktree に残っている。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]
- [[specdojo:translation-standard|翻訳標準]]
