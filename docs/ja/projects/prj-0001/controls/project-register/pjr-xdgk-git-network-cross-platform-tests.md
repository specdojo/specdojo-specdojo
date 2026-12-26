---
specdojo:
  id: prj-0001:pjr-xdgk-git-network-cross-platform-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T07:10:42Z"
  due_on: "2027-01-05"
  block_reason: "parent validation failed: cli:typecheck"
  derived_from:
    - PJR-N6Q2
  commit_type: test
  commit_scope: sync
---

# PJR-XDGK 同期の通信の監視を、Windows と macOS でも試せるようにする

## 1. 概要

時間の上限と子のプロセスの停止は、Windows と macOS で別の経路を通るが、CI のどこでも動いていない

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.6。Windows は taskkill、macOS は ps での代替の経路を使う
- GitHub の検査の設定は保護された設定のため、案だけを書き、反映は indie の承認の後に行う

## 3. 完了条件

- 同期の通信の監視（時間の上限、子のプロセスごとの停止、認証の入力を求めないこと）のうち、Windows と macOS で確かめられるものを、そこで動くテストにしてある。確かめられないものは理由を書いてある。
- Linux で今あるテストは減らさない。環境ごとに飛ばすテストは、飛ばす理由が書いてある。
- GitHub の Windows と macOS の検査でこのテストだけを流す案を、差分の形で対応結果に書く。増える時間の見込みも書く。macOS は利用時間を多く使うため、流す範囲を絞る。
- 実際の Windows と macOS での合否は、検査の設定を承認の後に取り込んでから、オーケストレーターが確かめる。executor はここを未確認と書けばよく、未完了にはしない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
