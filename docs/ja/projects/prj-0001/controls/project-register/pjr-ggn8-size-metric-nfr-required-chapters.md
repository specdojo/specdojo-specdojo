---
specdojo:
  id: prj-0001:pjr-ggn8-size-metric-nfr-required-chapters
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
  registered_at: "2026-12-25T11:25:29Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: template を宣言しない型では、rulebook の「本文要件」の表が必須とする章を運用・検証の章に数えないようにし、回帰テスト、grade の説明（日英）、個票をそろえた。指標の判定が変わるのは 13 件（nfr 8 件、nfr 以外 5 件）。一時ファイル cli:tests/tmp-ggn8-recount.test.ts を…"
  derived_from:
    - PJR-P0GT
  commit_type: fix
  commit_scope: grade
---

# PJR-GGN8 採点の大きさの指標で、nfr の必須の章を運用の章に数えない

## 1. 概要

PJR-PNJ3 で template のある型の必須の章を外したため、template の無い nfr だけ扱いが厳しい。nfr の必須の章も数えないようにする

## 2. 入力

- indie が 2026-12-25 の対話で、選択肢の表のお勧めの案を採ると決めた（「全ておすすめで進めてください。」）
- PJR-P0GT の 2026-12-16 の決定（案 C、数え方を変えない）を、indie が 2026-12-25 に案 A へ改めた。理由は、PJR-PNJ3 の後に型による不公平が生まれたこと

## 3. 完了条件

- 採点の大きさの指標「文書の運用・検証の章の割合」で、template の無い nfr の型の文書も、rulebook が必須とする本体の章（「測定・検証方法」など）を数えない。
- 必須の章の引き方は案を比べて決め、理由を対応結果に書く。型ごとの例外の一覧を手で足し続ける形にしない。PJR-PNJ3 で見送った理由（rulebook の表の書き方がそろっていない）への答えを含める。
- template のある型の数え方、しきい値、文書そのものの運用の章（見直しの時期・文書の品質の検査・承認の手順など）の扱いは変えない。章を読み取れない rulebook は、今までの数え方に戻る。
- 今の成果物と完成例を数え直し、指標の判定が変わる文書の一覧と、変わってよい理由を対応結果に書く。nfr 以外の型で変わるものがあれば分けて示す。採点の記録は書き換えない。
- 回帰テストで、nfr の必須の章、nfr の文書の運用の章、章を読み取れない rulebook、template のある型の 4 つを確かめる。
- 採点の説明の文書（日英）を直し、`index stale-translations` で古い翻訳が 0 件になる。変えた範囲の整形・lint・型検査・関係する単体テストが通る。nfr の採点し直しは、統合の後にオーケストレーターが行う。
- 全件のテストと `docs:build` は executor が流さない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。保護された設定は変えず、要るときは案を対応結果と報告の `handoff` に書く。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-p0gt-size-metric-nfr-measurement]]、[[prj-0001:pjr-pnj3-grade-size-metric-counts-required-chapters]]
