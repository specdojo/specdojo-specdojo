---
specdojo:
  id: prj-0001:pjr-esd2-register-update-commit-subject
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
  registered_at: "2026-12-28T05:26:32Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T17:21:34Z"
  conclusion: register update の commit の題名に、変えた章と欄の名前が入るようにした。0.23.0 に入る。
---

# PJR-ESD2 登録簿の update の題名に、変えた章と欄の名前を入れる

## 1. 概要

同じ項目を続けて直すと「update ＋項目の題」の同じ題名の commit が並び、何を変えたのかがわからない。

## 2. 入力

- 利用者の指摘（2026-12-28）
- 複数の章を 1 件の commit で直す機能は、PJR-1QEZ で入れた。この項目では、既定の題名だけを直す
- 入れる版は 0.23.0

## 3. 完了条件

- `register update --commit` の既定の題名から、変えた章（完了条件・作業内容・対応結果など）と欄（優先度・担当・期限・依存など）がわかる。例は「完了条件・作業内容を更新: ＋項目の題」
- 変えたものが多いときの省き方と、題名の長さの上限が、今ある題名の切り詰めの決まりに合っている。項目の題が切れても、変えたものの名前は残る
- 題名の言語が `output_locale` に従う。`--batch` と専用ブランチの設定でも同じになる
- 前の形の題名を読み取る処理（履歴・ログ・統合済みの判定など）が、前の形と新しい形の両方で動く。`-m` で渡した題名はそのまま使う
- 場合分けをテストで確かめてある。リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ                              |
| --- | ------------------------------------------------------------------ | ---- | ---- | --------------------------------- |
| 1   | `update` の既定の題名に変えた章と欄の名前を入れる                  | DEV  | done | `update-subject.ts`、日英の文の表 |
| 2   | 場合分けのテストを足し、既存の期待値を直す                         | DEV  | done | 全件の実行は親の検証              |
| 3   | リファレンスと運用ガイド（日英）を直し、翻訳元のハッシュを更新する | DEV  | done | -                                 |

## 5. 対応結果

`register update --commit` の既定の題名を `docs(register PJR-XXXX): 完了条件・作業内容を更新: <題>` の形にした（英語は `updated …: <題>`）。

- 名前は、本文が変わった章と、event の差分に出た欄から取る。トピックの変更は「トピック」と書く。章の名前は指定されたとおりに書き、`output_locale` で訳さない。欄の名前と文の形は `output_locale` に従う。
- 100 文字を超えるときは項目の題を末尾から切る。名前が入らないときは後ろを「ほか N 件」にまとめる。
- `--batch` は `docs(register): <名前>を更新: <ID の並び>`。`register log` が題名の ID が 1 つだと 1 項目の commit とみなすため、ID は 2 つ以上残す。
- 前の形を読む処理は変えていない。`register log` は ID と変えたパス、文書の履歴は以前の題名の型と `Register-Event:` の行で判定し、`update` の扱いは新旧で同じ。`-m` の扱いも変えていない。
- 型検査は通った。テストと lint の全件は親の検証で確かめる。

CHANGELOG に書く事項: `register update --commit` の既定の commit の題名に、変えた章と欄の名前が入る。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
