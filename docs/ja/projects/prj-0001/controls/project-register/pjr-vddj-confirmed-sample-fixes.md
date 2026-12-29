---
specdojo:
  id: prj-0001:pjr-vddj-confirmed-sample-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-29T06:46:25Z"
  due_on: "2026-12-30"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/next-0230: docs/en/specdojo/samples/kinuya-accounting-bac-sample.m…"
---

# PJR-VDDJ 確定済みの見本と標準に残る食い違いを直す

## 1. 概要

会計連携とシステム設計のレビューで見つかった、確定済みの sample と rulebook の食い違い、古い説明、用語集と業務データの template の宣言行を日英で直す。

## 2. 入力

- 直す内容の一覧は、PJR-6JZY の対応結果の「確定済みの文書の側の食い違い」、PJR-YVPB の「直さずに残した案と影響」、PJR-2900 の「直さずに挙げる案」のうち pm-members-rulebook の 1 文である。どれも各項目の案のとおりに直す。
- 新しい事実を作らない。PJR-YVPB の 4 番（nfr-rel-002 と CLI の再送）は、今の見本の文から両立の扱いが決まらなければ、本文を変えず対応結果に理由を書く。
- bdd-template と gl-template は、生成の後に modeline を手で足す案内を持つ。PJR-0EF1 で足した `leading_comment_template` で、生成物の先頭に出るようにする。
- test-document-scope-standard は廃止済みで、対象にしない。

## 3. 完了条件

- 入力の一覧の項目ごとに、直した内容か直さない理由が対応結果にある
- bdd と gl の template から作った文書の先頭に、schema の宣言行が出る（同梱の template を展開する単体テストで確かめる）
- 直した文書の `status` は `ready` のまま。英語版と翻訳元のハッシュを合わせてある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:docs/ja/specdojo/samples/` と `cli:docs/en/specdojo/samples/` の食い違いを直す          | BA   | open | -    |
| 2   | `cli:docs/ja/specdojo/rulebooks/pm-members-rulebook.md` と英語版、bdd・gl の template を直す | BA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
