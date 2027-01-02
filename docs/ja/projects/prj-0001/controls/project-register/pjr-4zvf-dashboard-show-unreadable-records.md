---
specdojo:
  id: prj-0001:pjr-4zvf-dashboard-show-unreadable-records
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T00:26:58Z"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-M6XM
---

# PJR-4ZVF 要対応の元になる記録を読めないとき、ダッシュボードに欠落を示す

## 1. 概要

要対応の一覧を作るときに記録を読めないと、空の一覧として表示し、該当なしと見分けられない。読めなかったことを表示に示す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/dashboard/action-required.ts などの catch で、読めない記録を空として扱っている
- 業務の文書（bps-reporting-monitoring-detection・cdfd-schedule）は別の項目が直すので、ここでは変えない

## 3. 完了条件

- 要対応の元になる記録がある（ファイルやフォルダが存在する）のに読めない・解釈できないとき、ダッシュボードの該当の節に、読めなかった記録のパスが出る。「該当なし」とは表示しない。
- 記録がまだ無い（ファイルやフォルダが存在しない）ときは、今までどおり該当なしと表示し、欠落とは示さない。
- 読めない記録が 1 件あっても、ほかの記録の表示と生成は続く。
- 表示は日本語と英語の両方にある。上の 3 つをテストで確かめている。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 読めない場合と無い場合を分けて表示する | DEV  | open | -    |
| 2   | テストを足す                           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
