---
specdojo:
  id: prj-0001:pjr-g1z3-quick-start-and-setup-guide-corrections
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T20:39:21Z"
  due_on: null
  commit_type: fix
  commit_scope: docs
---

# PJR-G1Z3 クイックスタートと環境の準備ガイドの、手順の誤りと抜けを直す

## 1. 概要

採点で、コマンドの順番・commit の時点・矛盾する説明などの指摘が出た。

## 2. 入力

- 由来: 採点 `gd-night-1228`（2026-12-28）の指摘。どちらの文書も合格だが、手順の誤りと抜けがある
- 指摘の全文: project の `docs/ja/projects/prj-0001/execution/grade/results/cli/` の `specdojo.quick-start-guide.yaml` と `specdojo.environment-setup-guide.yaml`
- 入れる版: 0.23.0

## 3. 完了条件

- クイックスタートの次の指摘を、実際のコマンドの動きを確かめて直す。指摘が誤りなら、直さない理由を対応結果に書く。
  - agent が作った strategy を `--force` の生成で上書きしうるコードブロックの並び。
  - 起票・close・個票の記入を commit する時点が無い。
  - `schedule build` の案内が、ほかのガイドの案内と違う。
  - `project list` で repos を確かめるという説明と、表示されないという説明の矛盾。
  - 毎日の確認の依頼に、平日だけの cron の例を示している。
  - 実行が失敗・待機で止まったときの参照先が無い。
- 環境の準備ガイドの次の指摘を直す。
  - CLI の表に Copilot と Antigravity が無い。Dev Container で自動で入る CLI の説明が、copilot を選んだ場合に合わない。
  - 読む章の順番と、Dev Container の章へ戻る案内。
  - Windows で WSL が要るかの説明の食い違いと、「ID の短縮」の説明の不足。
- 上に無い指摘（章の移動や言い直しなど）は直さない。本文を増やしすぎず、同じ説明は参照にする。
- 日本語版と英語版をそろえ、英語版の翻訳元のハッシュを更新する。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
