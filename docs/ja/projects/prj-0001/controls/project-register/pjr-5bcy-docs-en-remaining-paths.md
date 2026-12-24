---
specdojo:
  id: prj-0001:pjr-5bcy-docs-en-remaining-paths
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
  registered_at: "2026-12-24T22:15:34Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-8B9E
  commit_type: fix
  commit_scope: docs
---

# PJR-5BCY docs/en に置いた project で、docs/ja に固定されている残りの箇所を直す

## 1. 概要

採点者の参考資料、reporter の検証、成果物の移動、参照の書き換え、サイトのメニューが docs/ja だけを見るのを直す

## 2. 入力

- 2026-12-25 に indie が、昼まで自律的に進めることを指示した。起票の候補のうち、方針の判断が要らない不具合として扱う
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- PJR-8B9E の対応結果の「ほかに置き場を固定している箇所」で「直す必要」が「あり」の行を、`base_path` の言語の階層か設定から引く形に直してある。対象は、採点者の参考資料と書き方の標準（`cli:src/grade/targets.ts`）、reporter の検証の適用範囲（`cli:src/exec/reporter-validation-applicability.ts`）、executor への指示の文（`cli:src/exec/run/agent.ts`）、成果物の移動（`cli:src/deliverable/`）、個票の ID や topic を変えるときの参照の書き換え（`cli:src/register/core.ts`・`cli:src/register/renumber.ts`）、文書サイトの project のメニュー（`cli:packages/docs-site/.vitepress/`）である。
- PJR-8B9E で作った引き方（`cli:src/grade/kata-paths.ts` など）を使い回し、同じ処理を増やさない。
- `docs/ja/projects/` に置いた project の動きは変わらない。設定が無い・読めないときも今までどおりである。
- `cli:src/init/init.ts` が新しい project を置く場所は変えない。
- 直す範囲の外で見つけたものは直さず、対応結果に挙げる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある日本語の文書を直したら、対応する英語版も同じ箇所を訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。
- 保護された設定の変更が要るときは、書き換えずに案を対応結果に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-8b9e-project-base-path-locale]]
