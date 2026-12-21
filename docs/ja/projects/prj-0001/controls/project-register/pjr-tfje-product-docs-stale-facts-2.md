---
specdojo:
  id: prj-0001:pjr-tfje-product-docs-stale-facts-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-21T22:15:34Z"
  due_on: "2026-12-26"
---

# PJR-TFJE 製品の文書に残る、git の連携と job run の置き場の古い記述 4 件を直す

## 1. 概要

外部 I/F の索引・コンテキスト図・CDFD の全体概要・実行の CDSD に残る、直した連携仕様や置き場と合わない記述を直す

## 2. 入力

- PJR-H8HW が範囲の外で見つけた古い記述の申し送り（2026-12-22）
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`

直すこと（それぞれ、実装と、PJR-H8HW で直した文書を読んで確かめてから直す。当たらなければ直さず理由を書く）:

- 外部 I/F の索引: push・fetch を呼ぶ実装が無いとする記述を、git の連携仕様（`ifx-cmd-git-cli`）に合わせる。
- コンテキスト図: `ifx-cmd-git-cli` をローカルの操作だけの契約とする記述を直す。
- CDFD の全体概要: job run の置き場が `jobs/runs/` のままの記述を、今の置き場（`execution/runs/job/`）に合わせる。
- 実行の CDSD: `sld-specdojo` の追加候補を申し送っている記述が、PJR-H8HW で解消したことに合わせる。
- `cli:package.json` の `validate:schema:job-run` が旧配置だけを検査している件は、保護された設定のため変えない。直す案を対応結果に書く。
- 直した点ごとに、確かめた実装や文書の場所を対応結果に表で書く。人の判断が要る点は決めず、残課題に書く。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
