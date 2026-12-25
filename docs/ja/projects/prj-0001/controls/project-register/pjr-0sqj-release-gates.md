---
specdojo:
  id: prj-0001:pjr-0sqj-release-gates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T21:59:37Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-N6Q2
  commit_type: ci
  commit_scope: release
---

# PJR-0SQJ リリースの手順に、公開前の関門を足す

## 1. 概要

検査が落ちた develop への候補の重ねと、文書サイトより先の npm の公開を、道具で防ぐ。英語の導入と翻訳の鮮度も公開前に確かめる

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- N6Q2 の指摘: 0.21.0 では、Onboarding が落ちている develop に公開の候補を重ねた。直近 12 回のうち 6 回が失敗で、6 回とも windows-git-bash を含む
- `tools/release/publish.mjs` は npm の承認が段 8、文書サイトの公開の確かめが段 9 で、決めた順番と逆である。0.21.0 では npm が 4 分 25 秒早く公開された
- `index stale-translations --strict` は `check:release` などのどこからも呼ばれない。Onboarding の検査に英語の指定の組が無い

## 3. 完了条件

- `tools/release/publish.mjs` は、そのタグの文書サイトの公開の成功と、CLI が案内する日英の URL が開けることを確かめてから、npm の承認へ案内する。待っても終わらないときは、理由を出して止まる。
- 公開の候補を進める前に、develop の先頭の commit の ci と Onboarding が成功していることを確かめ、失敗・取り消し・未完了なら止まる。取り消しを成功とみなさない。
- `check:release` で古い翻訳があると失敗する。`package.json` は保護された設定なので、要るなら案を書く。
- Onboarding に、英語の指定で `init` してから `register add` までを確かめる組を足す案と、feature ブランチで Windows の単体テストを手動で流せるようにする案を書く。`.github/workflows/` を変えられないときは、差分の形で対応結果に書く。
- 段の順・止まる条件のテストがあり、リリースの手順の文書が道具と合う。実際の公開・push・タグ付けはしない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば `docs/en` も同じ内容に直し、翻訳元のハッシュを更新する。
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

- 元の項目: [[prj-0001:pjr-n6q2-release-review-0210]]
