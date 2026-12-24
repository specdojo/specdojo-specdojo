---
specdojo:
  id: prj-0001:pjr-fb0g-trace-slash-and-size-headings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T22:15:56Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: trace touched が末尾の / や ./ 付きの根拠の配下の変更を見落とす問題を、再現テストを先に足して直した。大きさの指標は、完了条件が PJR-P0GT の indie の決定（数え方は変えず、nfr の「測定・検証方法」も数える）と逆で、覆した記録も見つからないため、実装せず判断待ちとした。"
  derived_from:
    - PJR-10A1
  commit_type: fix
  commit_scope: grade
---

# PJR-FB0G trace touched の末尾の / と、採点の大きさの指標の章の数え違いを直す

## 1. 概要

根拠を末尾の / 付きで書くと変更を見落とすことと、template の無い型で本体の章を運用の章に数えることを直す

## 2. 入力

- 2026-12-25 に indie が、昼まで自律的に進めることを指示した。起票の候補のうち、方針の判断が要らない不具合として扱う
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- 根拠（`evidence_refs`）のパスを `lib/` のように末尾の `/` 付きで書いても、`trace touched` がその配下の変更を警告する。末尾の `/` の有無で、根拠のハッシュと `trace stale` の結果は変わらない。
- 採点の大きさの指標（`cli:src/grade/size-metrics.ts` の `resolveBodyHeadings`）で、template の無い型の必須の章（非機能要件の「測定・検証方法」など）を、文書の運用・検証の章として数えない。どこから本体の章を引くか（rulebook の本文の要件など）を決め、理由と、判断できないときの扱いを対応結果に書く。
- 指標の直しで、今ある文書の判定がどう変わるかを、代表の 5 文書以上で前後を比べて対応結果に書く。本当に運用の章が大きい文書の指摘は残る。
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

- 元の項目: [[prj-0001:pjr-10a1-evidence-exclude-generated]]
