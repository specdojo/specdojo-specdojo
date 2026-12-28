---
specdojo:
  id: prj-0001:pjr-kwe8-grade-prune-stale-records
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T02:51:00Z"
  due_on: null
  block_reason: "executor reported incomplete: `grade prune`、`catalog validate` の廃止文書の警告、テスト、日英のリファレンス、個票を更新した。prj-0001 への `grade prune --dry-run` は、開発版の CLI の起動が権限で拒否されたため未実施。確認済み: 新しい `prune.integration.test.ts`（8 件…"
  derived_from:
    - PJR-2TWB
  commit_type: feat
  commit_scope: grade
---

# PJR-KWE8 対象が無くなった採点の記録を、コマンドで片付けられるようにする

## 1. 概要

廃止・改名した文書の採点の記録が残り、状態を誤って見せるのを、手作業なしで片付ける。

## 2. 入力

- 由来: PJR-2TWB。`grade` には、対象の文書が無くなった・廃止された採点の記録を片付けるコマンドが無く、手で探して消している
- prj-0001 には、そうした記録が 101 件、廃止した文書を指すカタログの項目が 15 件残っている。一覧は PJR-2TWB の対応結果にある
- 入れる版: 0.23.0。間に合わなければ次の版でよい

## 3. 完了条件

- 対象の文書が無い、または廃止された採点の記録を一覧で示し、確かめてから消せる。既定では一覧を示すだけで、消さない。名前と引数は、今あるコマンドに合わせて決め、理由を対応結果に書く。
- ほかの作業ツリーやブランチで名前が変わっただけの文書の記録を、誤って消さない。リポジトリが見つからないときは、その記録を対象にしない。
- 廃止した文書を指すカタログの項目は、`catalog validate` の警告でわかる。
- 使い捨てのリポジトリで動かして確かめてある。prj-0001 の記録は消さず、`--dry-run` の結果を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書き、英語版の翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。採点そのものも流さない。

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
