---
specdojo:
  id: prj-0001:pjr-gsj9-i18n-ready-translate-03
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
  registered_at: "2026-12-22T16:28:06Z"
  completed_at: "2026-12-22T20:24:25Z"
  conclusion: 第 03 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-GSJ9 ready の文書と型を英訳する（第 3 組／12）

## 1. 概要

全件の英訳のうち第 3 組の 5 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 5 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/guides/kata-guide.md`
  - `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`
  - `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
  - `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`
  - `cli:docs/ja/specdojo/guides/review-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                   | 担当   | 状態 | メモ                                                                                                        |
| --- | -------------------------------------- | ------ | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 5 件の英語版を作る                     | claude | done | `cli:docs/en/specdojo/guides/` の同じファイル名に置いた                                                     |
| 2   | 原文との構造の突き合わせと、整形・lint | claude | done | 見出し・表・リンク・コードブロックの数を照らした。構造の検査そのものは親の検証（`cli:test-docs`）で確かめる |

## 5. 対応結果

5 件の英語版を `status: draft` で新しく作った。原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えていない。`specdojo-docs-lint translation-structure` は executor の権限で起動できず、構造の検査は親の検証に任せた。用語の warning は見ていない。

### 5.1. 日本語を残した箇所

- `plan-result-lifecycle-guide.md` の「planテンプレート」の `共通規約`（3 か所）。CLI が plan に書き、読むときに照らす固定の文字列で、英語に変えると実物と合わないため。初出に英語の意味を添えた。

### 5.2. 用語集に無い語

| 語                             | 訳                                    | 場所                                                    |
| ------------------------------ | ------------------------------------- | ------------------------------------------------------- |
| 実行記録の印（パスの置き換え） | marker                                | `plan-result-lifecycle-guide.md`                        |
| 止めた記録                     | stop record                           | `plan-result-lifecycle-guide.md`                        |
| 出どころ                       | origin                                | `plan-result-lifecycle-guide.md`、`review-guide.md`     |
| 退避する（試行・作業）         | move aside                            | `plan-result-lifecycle-guide.md`                        |
| 移行の段                       | stage                                 | `plan-result-lifecycle-guide.md`                        |
| 共通規約                       | common conventions                    | `plan-result-lifecycle-guide.md`、`review-guide.md`     |
| 改善指示                       | instructions for improvement          | `review-guide.md`                                       |
| 判断根拠                       | basis for the decision                | `review-guide.md`                                       |
| 規準（判定の）                 | criterion                             | `review-guide.md`                                       |
| 大きさの指標                   | size metric（CLI の英語の表示と同じ） | `review-guide.md`                                       |
| 完了の狙い                     | aim of completion                     | `review-guide.md`                                       |
| 要判断                         | Decision needed                       | `kata-guide.md`                                         |
| 系統（rulebook・成果物の）     | family                                | `kata-guide.md`、`practice-system-composition-guide.md` |
| 指示本文                       | instruction body                      | `orchestrator-operation-guide.md`                       |
| 配布原本                       | distribution original                 | `orchestrator-operation-guide.md`                       |

### 5.3. 英語版がまだ無い参照先の章

次の章の名前は仮の訳である。参照先を訳すときに見出しをこれに合わせるか、参照の側を直す。

| 参照先                                    | 章の仮の訳                                                                                               |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `specdojo:specdojo-overview-guide`        | Roles of kata                                                                                            |
| `specdojo:id-and-file-naming-standard`    | IDs of kata documents                                                                                    |
| `specdojo:specdojo-philosophy`            | Matching conciseness and length to the responsibility                                                    |
| `specdojo:rulebook-authoring-standard`    | Maintenance rules                                                                                        |
| `specdojo:schedule-design-guide`          | executor / reporter pipeline                                                                             |
| `specdojo:waza-guide`                     | Representative flow、Project resolution order                                                            |
| `specdojo:exec-config-guide`              | Two-part structure of the agent rosters and migration、Distribution and scaffolding of provider settings |
| `specdojo:specdojo-config-reference`      | Keys of `references`                                                                                     |
| `specdojo:git-branching-standard`         | Push range of the interactive orchestrator                                                               |
| `specdojo:record-event-versioning-guide`  | Moving from the old location                                                                             |
| `specdojo:command-reference-register`     | register add                                                                                             |
| `specdojo:command-reference-setup`        | kata、devcontainer、`config scaffold --slidev`、`config scaffold --lefthook`                             |
| `specdojo:command-reference-orchestrator` | orchestrator、guarded-push (push that keeps within the range)                                            |
| `specdojo:command-reference-grade`        | grade、trace、When the location of a document has changed                                                |
| `specdojo:command-reference-deliverables` | catalog / deliverable                                                                                    |
| `sysd-orchestrator-agent-settings`        | npm scripts、Configuration file structure                                                                |
| `xrp-common-conventions-template.md`      | Decision procedure for review                                                                            |

### 5.4. 申し送り

- 「評価結果」と「予約の列」は用語集のとおり evaluation record・exec queue と訳した。先に訳した `exec-operation-guide.md` は evaluation results・scheduled queue としており、そろえるかどうかはレビューか統括で決める。
- 英語版の `quick-start-guide.md` は、今回訳した 2 件へのリンクに「(Japanese)」を付けたままである。範囲の外のため直していない。
- 用語集を読むために作った `tmp/gl.mjs` が project の task worktree に残っている。executor の権限では削除できなかった。`tmp/` は commit の対象外で、worktree を片付けると消える。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[gl-common|用語集（共通）]]
- [[gl-kata|用語集（型の記述）]]
