---
specdojo:
  id: prj-0001:pjr-crmq-register-sync-merge-consolidation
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
  registered_at: "2026-12-27T03:57:41Z"
  due_on: "2026-12-30"
  commit_type: feat
---

# PJR-CRMQ 記帳のブランチを develop へ取り込む merge を減らす

## 1. 概要

記帳のたびに増える取り込みの merge commit を、必要な時点だけにまとめる。

## 2. 入力

- 利用者の意見（2026-12-27）: プロジェクトリポジトリの commit は多く、細かすぎて追うのが大変。題名を分かりやすくし、回数を減らし、同じ commit はまとめたい。案を示して承認を得た
- 計測（2026-12-27、直近 7 日）: 3,830 件。sync の取り込みの merge 779、exec の結果と同じ題名の merge 709、start 404、review 309、対応結果の転記 307

## 3. 完了条件

- sync のブランチを develop へ取り込む merge commit（`chore(register): merge … into …`）を減らす。今どの操作が取り込みを起こすかを一覧にし、それぞれ「要る・まとめられる・要らない」を決めて理由を書く。
- run が sync のブランチの個票と記録を直接読めるなら、run のたびの取り込みをやめる。やめられないときは、中身の変化が無い取り込みと、記帳だけの取り込みをまとめる条件を決める。並行する run が古い個票を読んだり、統合で衝突したりしない。
- 送信・昇格・個票を読む生成物の作り直しなど、develop に最新の個票が要る時点では、取り込み忘れが分かるか、自動で取り込む。
- 取り込みの題名に、何の項目の記帳を取り込んだかが分かる。件数が多いときは要約する。
- 代表の流れ（3 項目を並行に実行して close するまで）で、変更の前後の commit の件数を数えて示す。
- 一方向の取り込みと祖先関係、`register branch-guard` を変えない。rebase・squash merge を使わない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。利用者の手順や連携が変わるときは「移行の注意」も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。迷った点は選んだ理由を対応結果に書く。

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
