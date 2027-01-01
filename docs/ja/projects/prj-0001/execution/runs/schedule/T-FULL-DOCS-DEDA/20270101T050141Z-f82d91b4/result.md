---
specdojo:
  id: prj-0001:xer-t-full-docs-deda-20270101t050141z-f82d91b4
  type: exec-result
  task_id: T-FULL-DOCS-DEDA
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-DEDA/20270101T050141Z-f82d91b4/plan.md
  started_at: "2027-01-01T05:01:54.813Z"
  completed_at: "2027-01-01T07:37:47.247Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md
---

# Edit Result

## 1. 実施内容

- 対象の業務イベント仕様について、本書だけで直せる採点指摘を直しました。`status` は `draft` のままです。
- F001: 完了済みの PJR-RHY2 への申し送りを外し、追跡する項目の起票が必要と明記しました。
- F004・F008 と、F007・F009 の一括要求の部分: 一回の要求に一件のイベントが対応するとし、場面表、相関の単位、対応例をそろえました。F006: 未判定の繰り返しを削除しました。
- F002: 更新起点の確認候補を示しました。要求が出される境界は `_UNDECIDED_` のままです。F005: データモデルなどの照合先の候補を示しました。要求者・要求時点を含む生成要求の照合先は未特定のままです。
- F007 と F009 の残り（両系統が重なる場合の発生回数と対応付け）は判断が要る指摘です。F003 は直す先が `bes-index` のため未対応です。
- runner の検査のうち、適用対象の Markdown・frontmatter・Mermaid・D2・schema の各検査は通りました。変更の種類に当たらない検査は `not_applicable` です。executor が対象文書に流した整形と `markdownlint` の確認も通りました。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md`: 完了済みの PJR-RHY2 への申し送りを起票が必要という記述に改め、更新起点の確認候補を追記しました。一括要求は一回の要求に一件のイベントとする扱いにして、場面表・相関の単位・対応例をそろえました。未判定の繰り返しを削り、事実データの照合先の候補と、照合先が未特定の範囲を示しました。

## 3. 申し送り

- F003（未対応）: `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md` の「個別仕様への詳細化」は `bes-derived-content-requested` を「未作成」としている。本タスクは他の文書の本文を変えないため、一覧側をリンクに替え、作成済みの個別仕様と双方向参照の注記も合わせる別タスクが必要。
- 判断が要る指摘（F007 と F009 の残り）: 同じ生成対象で正本の更新による要求と明示の要求が重なった場合の発生回数と対応付けは、BA と業務担当者の判断が要る。更新から要求が出される境界（F002）も同じ。`bes-index` と `bps-derived-project-scoped` でも未決である。
- 起票が必要: 上の確認を追跡する登録項目。PJR-RHY2 と PJR-EPYS はどちらも done で追跡先にならない。`bes-index` の「未決事項」と `bps-derived-project-scoped` の「未決事項」は、この 2 件を記録先・参照先としたままである。
- 確認を推奨: 一括要求（一つの要求で複数の生成対象）は一回と数えるように直した。以前の版では `_UNDECIDED_` だったため、BA に妥当性を確認してほしい。
- F005 の残り: 要求者・要求時点を含む生成要求を定義するデータモデル・schema の照合先は未特定で、担当の決定と起票が必要。
- 型の気づき: なし

## 4. 進め方と型の適用

executor は plan、rulebook、recipe、sample、`bes-index`、`bps-derived-project-scoped` などと照合しました。sample の内容は転記していません。修正は同じ run の前の試行で入っており、最後の試行では照合し直して、追加の編集は不要と判断しました。 一括要求を一回と数える根拠は、本書の既存の記述「各系統で要求が一回出されたときに一回」、`bes-index` の未決事項（未決は両系統の重なりだけ）、`bps-derived-project-scoped` の `T-01`（全体または区分を指定した生成要求）です。 指摘の照合のため、plan で宣言されていない資料も読み取り専用で確かめています。派生生成の BPS 3 件（うち 2 件は該当行の検索）、`ccd-sharing` の該当行、PJR-RHY2 と PJR-EPYS の状態です。executor の途中の記録には、`bdd-derived-view` の参照もあります。 解消しきれていない指摘と次の対応は次のとおりです。 - F002: 更新から要求が出される境界は、BA と業務担当者の判断が要るため `_UNDECIDED_` を残しました。 - F007・F009 の残り: 両系統が重なる場合の発生回数と対応付けは、同じく判断が要ります。 - F005: 生成要求の照合先が未特定で、担当の決定と起票が要ります。 - F003: 一覧側の `bes-index` を直す別タスクが要ります。
