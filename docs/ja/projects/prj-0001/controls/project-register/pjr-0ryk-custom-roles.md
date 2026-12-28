---
specdojo:
  id: prj-0001:pjr-0ryk-custom-roles
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T06:26:04Z"
  due_on: "2026-12-30"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/next-0230: docs/en/specdojo/rulebooks/dct-rulebook.md; integrated …"
  derived_from:
    - PJR-4S1A
---

# PJR-0RYK 標準の 8 つのほかに、独自のロールを足せるようにする

## 1. 概要

レビューガイドなどは独自のロールを使える前提で書いてあるが、schema と --owner は標準の 8 つしか受け付けない。pm-roles.yaml に書いたロールを使えるようにする。

## 2. 入力

- 利用者の決定（2026-12-28、PJR-4S1A の D-2）。標準の 8 つは残す。入れる版は 0.23.0
- 今の制限は `cli:docs/specdojo/schemas/v1/pm-roles.schema.yaml` の `code` の列挙と、`cli:src/exec/core.ts` の `--owner` の確認にある。ほかの場所は洗い出す

## 3. 完了条件

- `pm-roles.yaml` に独自の Role code を書くと、schema の検査に通り、名簿の `roles`、成果物カタログ・schedule・登録簿の `owner`、`--owner` で使える
- ロールを 8 つに限っている場所（schema・CLI・VS Code 拡張・文書）を洗い出し、変えた場所と変えなかった場所を対応結果に一覧で書いてある
- code の形（使える文字と長さ、標準の code との重なり、大文字小文字の違い）を決め、合わないときは、何が悪いかと直し方を示して止まる
- `pm-roles.yaml` に無い code を `owner` などに書いたときは、今までどおり見つけて示す。書き間違いを独自のロールとして通さない
- `pm-roles.yaml` が無い、または 8 つだけの既存のプロジェクトは、直さずに今までどおり動く
- 独自のロールの担当のタスクで、plan・agent と reviewer の選び方・レビュー観点・ダッシュボードが、落ちたり担当が空になったりしない
- 使い捨てのリポジトリで、独自のロールを足して起票し、schedule を作るところまで確かめた結果を書いてある。場合分けはテストで確かめてある
- 組織とメンバーの標準・rulebook・sample・ガイド・リファレンスを合わせ、英語版と翻訳元のハッシュも更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
