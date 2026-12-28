---
specdojo:
  id: prj-0001:pjr-kcdx-fewer-sync-merge-commits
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
  registered_at: "2026-12-28T05:17:40Z"
  due_on: "2026-12-29"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/next-0230: docs/en/specdojo/references/command-reference-exec.md, …"
---

# PJR-KCDX 登録簿の記帳の取り込みと応答の公開の commit を減らす

## 1. 概要

記帳の取り込みの merge と応答の公開の commit が、履歴の 4 分の 1 を占める。要る取り込みだけにし、応答の公開を遷移の記帳と 1 件にする。

## 2. 入力

- indie の承認（2026-12-28、案 C と D）。2026-12-10 以降の 8,216 件のうち、取り込みの merge が 1,523 件、応答の公開が 508 件、登録簿の記帳が 3,812 件だった。PJR-SX7G の残課題に、応答の公開をまとめる案がある。入れる版は 0.23.0

## 3. 完了条件

- 登録簿の専用ブランチを統合先へ取り込む merge commit を、必要なときだけ作る。いつ取り込みが要るか（個票を統合先から読む処理、run の開始、統合、人の `branch-merge` など）を洗い出し、要らない取り込みをなくすか、まとめてある
- 取り込みを遅らせても、run が古い個票を読まない、記帳が失われない、統合先で一覧を読む人に遅れがあることが今までどおり示される
- 応答の公開（`exec(register): publish response ...`）を、確認待ちなどの遷移の記帳と同じ 1 件の commit にする。途中で失敗したときに、応答だけ・遷移だけが残らない。PJR-SX7G の残課題の案を読み、採るかを決めてある
- 並行に流す複数の run と、別の PC からの記帳が重なっても、記帳が失われず、push が拒まれ続けない
- 同じ流れ（登録簿の項目を 3 件並べて流し、close する）で、直す前と後の commit の件数を種類ごとに比べてある
- 途中で落ちた run の再開、二重の着手の防止、統合済みの判定、`register history`・`register log`・`exec status` などの読み取りが、まとめた後も、前からある履歴でも、同じ結果になる
- 履歴を書き換えない。push 済みの commit を変えない。登録簿の専用ブランチを使う設定と使わない設定の両方で確かめてある
- 使い捨てのリポジトリで実際に流し、直す前と後の commit の件数と題名を表にしてある。場合分けをテストで確かめてある
- 関係するガイド・リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 今の commit を作る場所と件数を調べる | DEV  | open | -    |
| 2   | 直してテストを足す                   | DEV  | open | -    |
| 3   | 前と後を比べ、対応結果にまとめる     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
