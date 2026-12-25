---
specdojo:
  id: prj-0001:pjr-jn8f-drop-timeline-from-overview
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
  registered_at: "2026-12-25T03:26:09Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T03:34:29Z"
  conclusion: 全体概要の Schedule の保管先から旧来の timeline/ を外し、システム設計索引の未決を解消済みにした
  derived_from:
    - PJR-7D61
  commit_type: docs
  commit_scope: product
---

# PJR-JN8F 全体概要の保管先から、旧来の timeline/ を外す

## 1. 概要

非推奨で互換用の読み取りだけが残る timeline/ を、Schedule の保管先として書いている記述を外す

## 2. 入力

- indie が 2026-12-25 に、この項目を進めることを承認した。変更は `cli` の feature ブランチに入れる
- PJR-7D61 の「CDFD との照合」の案 A（`cdfd-overview` の保管先から `timeline/` を外す）を採る

## 3. 完了条件

- `cdfd-overview` の「Schedule（track）」の保管先に、旧来の `timeline/` が無い。
- 同じ種類の記述（`timeline/` を今の保管先や正本とするもの）が、ほかの product 文書に残っていない。互換用の読み取りの説明と、派生情報としての timeline（集計の出力）は残す。
- `sysd-index` の未決事項の行を、決まった内容に合わせて直し、`_UNDECIDED_` を外す。
- 文書の `status`・実装・保護された設定・`CHANGELOG.md` は変えない。`index stale-translations` で古い翻訳が 0 件になる。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                           |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 直す箇所は `cdfd-overview` と `sysd-index` の 2 か所           |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | product 文書に英訳は無い。実装を変えないためテストの変更も無い |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` は統合の後に確かめる      |

## 5. 対応結果

### 5.1. 実施内容

変更したのは `cli` の 2 文書で、`status`・実装・保護された設定・`CHANGELOG.md` は変えていない。

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: 「Schedule（track）」の主な保管先から `<project-id>/timeline/` を外した。
- `docs/ja/product/040-system-design/sysd-index.md`: 未決事項の「本書と現行 CDFD の境界・用語」を解消済みに改め、`_UNDECIDED_` と次アクションを外した。

### 5.2. ほかの product 文書の確認

`docs/ja/product/`（退避済みの `trash/` と生成物を除く）を `timeline`・`tml-`・`タイムライン` で検索した。`timeline/` を今の保管先や正本とする記述は、ほかに無い。次の記述は完了条件に従って残した。

- 互換用の読み取り: [[sysd-index]] の「プロジェクト計画・実行制御定義」の備考、[[cdfd-schedule]] の `E-09-01`（タイムラインの索引を読めないときの扱い）。
- 派生情報としての timeline: [[cdsd-sharing]]、[[cdsd-execution]]、[[bdd-exec-state]]、[[bps-reporting-monitoring-detection]]。

### 5.3. 検証結果

- 変えた文書の prettier と markdownlint: 通過。
- `index stale-translations`（`cli`）: 467 件のうち古い翻訳 0 件。
- `catalog validate`: エラー 0 件。
- 全件のテスト（親の検証）と `docs:build`（統合の後）はここでは流していない。

### 5.4. 残課題

- 統合の後に、オーケストレーターが `docs:build` を確かめる。

## 6. 関連ドキュメント

- 元の指摘: [[prj-0001:pjr-7d61-regrade-fix-round2]]
