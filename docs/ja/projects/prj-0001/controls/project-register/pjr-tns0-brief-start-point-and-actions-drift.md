---
specdojo:
  id: prj-0001:pjr-tns0-brief-start-point-and-actions-drift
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
  registered_at: "2026-12-26T15:24:04Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-2N4V
---

# PJR-TNS0 統合ブランチを作る案内の起点と、GitHub Actions だけの環境の更新の差分を直す

## 1. 概要

main に設定が無いのに main から統合ブランチを作る案内と、GitHub Actions だけの環境で検査のスクリプトの差分が出ない点を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `orchestrator brief` の段階 1 の案内は、今の commit が手元の `main` に含まれるときだけ `main` を起点にし、含まれないときは今の commit を起点にする。`develop` で `init` した環境で、案内に従っても `.specdojo` が消えないことを、使い捨てのリポジトリのテストで確かめてある。`init` の「次の手順」も同じ判断になる。
- `init` の `next.bootstrap` の 3 番目の番号の後に空白がある（日英）。`src/init/init.ts` の、`develop` で始めるという古いコメントが今の案内と合う。
- GitHub Actions だけを使う環境（`lefthook.yml` が無い）でも、`update --files-only` が `tools/specdojo-evidence-scan.mjs` の差分を示す。両方を使う環境で同じファイルを 2 度示さない。`--apply-unmodified` と「残す」記録も同じように働く。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
