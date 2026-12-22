---
specdojo:
  id: prj-0001:pjr-480w-i18n-cross-agent-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T15:49:26Z"
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-MKCJ
---

# PJR-480W 直した英語版を、訳した agent と別の種類の agent がレビューする

## 1. 概要

codex が英語版 4 件を原文と 1 文ずつ突き合わせ、英語だけでも通し読みして直し、全件の英訳で使うレビューの進め方の案を出す

## 2. 入力

- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

訳した agent（claude）とは別の種類の agent（codex）が行う。先行の項目で直した英語版が対象で、cli の `feature/v0.20.0-i18n` で行う。

対象: `cli:docs/en/specdojo/` の `guides/ryu-guide.md`・`rulebooks/cdfd-rulebook.md`・`guides/register-operation-guide.md`・`rulebooks/pjr-rulebook.md`（原文は `cli:docs/ja/specdojo/` の同じパス）

- 原文との突き合わせ: 4 件の全文を 1 文ずつ照合し、意味・規則の強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 英語だけでの通し読み: 原文を見ずに全文を読み、英語の読み手が意味を取れない・取り違える箇所を直してある。直した後に原文と照合し、意味が変わっていない。
- 参照: 文書の中で名前を挙げている章が、英語版のある参照先に同じ見出しである。参照先の英語版がまだ無いものは一覧にして対応結果に書く。
- 訳語が用語集の `englishName` と翻訳標準に合っている。
- 見つけた食い違いを、文書ごとの表で対応結果に書く（原文、直す前の訳、直した訳、種類）。直さなかった判断も理由を付けて書く。
- 同じ種類の誤りが 2 件以上の文書にあるときは、翻訳標準か用語集に足すとよい決まりの案を対応結果に書く。
- 全件の英訳で使うレビューの進め方の案（1 件ごとに確かめること、確かめる順番、かかった量の目安）を対応結果に書く。
- 日本語の原文・`CHANGELOG.md`・保護された設定は変えない。`status` は draft のままにする。
- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）・整形・lint が通る。全件のテストは報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ |
| --- | ---------------------------------------------- | ---- | ---- | ---- |
| 1   | 4 件を原文と 1 文ずつ突き合わせて直す          | DEV  | open | -    |
| 2   | 英語だけで通し読みして直す                     | DEV  | open | -    |
| 3   | 決まりの追加の案と、レビューの進め方の案を書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
