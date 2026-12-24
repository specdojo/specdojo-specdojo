---
specdojo:
  id: prj-0001:pjr-s6mj-document-set-check-improvements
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
  registered_at: "2026-12-24T13:20:27Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-PXTA
  commit_type: docs
  commit_scope: kata
---

# PJR-S6MJ 文書一式の突き合わせを、条件の表と別の agent で確かめる形に直す（K-01・K-02・K-04）

## 1. 概要

2 回目の試行で突き合わせが逃した食い違いを、次から見つけられるように、突き合わせの指示・台帳の recipe・ガイドを直す

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-PXTA の直す案のうち K-01・K-04・K-02 を先に行う
- 試行で作った 10 文書は develop に入れず、ブランチに記録として残す

## 3. 完了条件

- K-01: 突き合わせの段（`approach` の `cross-deliverable-check`）で agent に渡す指示に、台帳の「条件と例外」と「対象の種類と状態」を 1 行ずつ取り、それを使う文書のどこに出るかを示す表を作る手順がある。状態定義の共通条件も、業務フローの例外と 1 件ずつ照らす。表に、出ていない条件と、出なくてよい理由を書く欄がある。
- K-02: `cli:docs/ja/specdojo/recipes/` の `prj-fact-ledger-recipe` に、値ごとに、書く処理・消す処理・触らない処理の 3 つを数える手順がある。欄が無いときと空のときの読み方も聞く。
- K-04: `cli:docs/ja/specdojo/guides/document-set-guide.md` に、突き合わせは文書を書いた agent と別の agent に任せること、台帳へ戻す直しを段 1 からやり直さずその場で行えるかの決まりがある。
- 3 つの直しが、互いの文書で同じ言葉・同じ順番になっている。台帳が無い一式で突き合わせるときの扱いも読み取れる。
- 効くかを机上で確かめる: 2 回目の試行で突き合わせが逃した食い違い 7 件を 1 件ずつ取り上げ、直した後の指示のどの手順で見つかるか、見つからないかを対応結果に表で書く。材料は PJR-PXTA の個票とする。試行の文書は変えない。
- K-03 と K-05〜K-09 は、この項目では行わない。
- 指示の文書を参照する型・sample・テストがあれば合わせて直す。型の合否（grade）は統合の後にオーケストレーターが確かめる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-pxta-document-set-trial-2]] の「効いた点と直す案」と「採点の結果」
