---
specdojo:
  id: prj-0001:pjr-7d61-regrade-fix-round2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T00:15:12Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: product
---

# PJR-7D61 流れ・設計・完成例の、採点と確かめで残った指摘を直す

## 1. 概要

直した文書の採点と確かめで残った 7 件の指摘（完了の参照先、並行実行の要件、検証のコマンド、判定の時刻など）を直す

## 2. 入力

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる
- `bac-task-completion` F005・F010（82 点）: BAC-06 の期待結果に PO の差し戻しの記録と `ready` にしないことが無い。verdict が条件に届かないときに完了を止める処理が確かめられない範囲まで「確認済み」としている
- `bps-register-response` F004・F010（87 点）: 登録項目の完了を、登録項目を対象外とする `bps-task-completion` に委ねている
- `cdfd-deprecation` F002（89 点）: 後継の無い廃止の完了条件に、廃止の理由・代わりの手段・時期が無い
- `sf-task-execution` F003・F013（87 点）: 並行実行の要件と受入の観点が無い
- `sysd-index` F004・F009・F011・F012・F013（80 点）: `cli` の `npm run validate:catalog`・`npm run validate:schema` はプロジェクトのリポジトリのカタログと `.specdojo/exec-defaults.yaml` を見ない。agent の定義の正本が一覧に無い。CDFD との照合が、対象に含めていない PJR-Y2X4 を追跡先にしている
- GO1（最終棚卸の終わり）の時刻が、`cop-sample` は閉店の 70 分後、`cop-index-sample` は T-13:00（閉店の 2 時間後）で食い違う

## 3. 完了条件

- 「入力」の 7 件を、`cli` の実装と参照先の文書で確かめてから直す。確かめて指摘が当たらないものは直さず、理由を対応結果に書く。
- `bac-task-completion` の BAC-06 の期待結果に、PO の差し戻しの記録（対象タスク・判断者・理由）が残ることと、成果物の `status` を `ready` にしないことがある。
- `bac-task-completion` の BAC-05・BAC-06 の「確認状況」は、`src/exec/` の実装と既存のテストで確かめられた範囲だけを確認済みとする。完了の条件に届かない verdict で完了を止める処理が確かめられなければ、確認待ちとし、追跡先を [[prj-0001:pjr-9t1p-task-completion-acceptance-check]] にする。
- `bps-register-response` の登録項目の完了の参照先が、登録項目を対象外とする `bps-task-completion` ではなく、[[cdfd-exec-cycle]] の「対象別の適用」と [[stsd-register-entry]] を指す。Schedule のタスクの説明は変えない。
- `cdfd-deprecation` の `P-13-01` の完了条件に、後継の無い廃止で残す情報（廃止の理由・代わりの手段・廃止した時期）がある。書く場所は、[[specdojo:document-metadata-standard]] と廃止のガイドの決まりに合わせ、新しい frontmatter の項目を作らない。
- `sf-task-execution` に、[[bps-parallel-required]] の `S-01`〜`S-06` に当たる要件（合流の受け付け・変更範囲の推定と予約・重なる対象の待ち・枠の上限と繰り延べ）と、その受入の観点がある。実装に無い動きは書かない。
- `sysd-index` の SSOT 一覧に、agent の定義の正本（利用リポジトリの `.specdojo/agent-members.yaml`）がある。
- `sysd-index` の「変更の入口」で、プロジェクトのカタログと `.specdojo/exec-defaults.yaml` を検証するコマンドが、実際にそのファイルを見るもの（プロジェクトのリポジトリで流すもの）になっている。書いたコマンドは手元で流して確かめる。
- `sysd-index` の CDFD との境界・用語の照合は、この項目で実際に照合する。小さな食い違いは `sysd-index` を直し、方針の判断が要るものは `_UNDECIDED_` とし、対応結果に案を書く。照合の対象に含めていない PJR-Y2X4 を追跡先にしない。
- `cop-sample` と `cop-index-sample` の GO1 の時刻が合う。きぬやの閉店・棚卸の所要時間を書いた文書に合わせ、選んだ理由を対応結果に書く。`mip-index-sample`・`mtp-sample` など、同じ時刻を書く完成例とも合う。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 文書の `status` は変えない。`CHANGELOG.md` は変えず、利用者に見える変更があれば対応結果の「CHANGELOG に書く事項」に区分と文案を書く。保護された設定と実装は変えない。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の直し: [[prj-0001:pjr-mfs4-regrade-fix-flows]]
- GO1 の時刻の食い違いの記録: [[prj-0001:pjr-fx4b-regrade-fix-samples-cutover]]
