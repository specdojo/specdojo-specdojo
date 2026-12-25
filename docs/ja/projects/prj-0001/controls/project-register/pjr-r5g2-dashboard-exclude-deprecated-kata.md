---
specdojo:
  id: prj-0001:pjr-r5g2-dashboard-exclude-deprecated-kata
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
  registered_at: "2026-12-25T03:26:34Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T04:06:25Z"
  conclusion: ダッシュボードの採点の集計から、非推奨の型の結果を外し、外した件数を 1 行で示すようにした
  derived_from:
    - PJR-0S6X
  commit_type: feat
  commit_scope: dashboard
---

# PJR-R5G2 ダッシュボードの採点の集計から、非推奨の型を外す

## 1. 概要

直さないと決めた非推奨の型が、要修正の件数や最低スコアに残るため、集計から外して件数だけを示す

## 2. 入力

- indie が 2026-12-25 に、この項目を進めることを承認した。変更は `cli` の feature ブランチに入れる
- PJR-0S6X で、型をまとめて採点するときは非推奨の文書を外した。ダッシュボード（`src/dashboard/dashboard.ts`）は保存済みの結果をすべて読み、文書の `status` を見ない

## 3. 完了条件

- ダッシュボードの「Grade」の集計（verdict 別の件数・要再確認・最低スコア・全件の表）に、いま `status: deprecated` の型（`target` が `kata`。YAML の型を含む）の結果が入らない。
- 外した件数が、ダッシュボードの本文に 1 行で分かる。0 件なら何も出さない。日英の文がある。
- 保存済みの採点の結果のファイルは変えない。成果物（`deliverable`）の集計と、文書が見つからない結果の扱いは変わらない。
- 非推奨かどうかの判定は、`grade` の対象の選び方（[[prj-0001:pjr-0s6x-grade-kata-exclude-deprecated]]）と同じ決まりを使い、同じ処理を重ねて持たない。
- 再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある文書を日英とも合わせ、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と文案を書く。保護された設定は変えない。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- 2 回目（オーケストレーターの確かめで追加）: 記録の種類（`target`）に関係なく、型の置き場（`docs/<locale>/specdojo/` の rulebooks・recipes・samples・templates など、`grade` が型として扱う置き場）にある非推奨の文書の結果を、すべて集計から外す。1 つ目の条件の「`target` が `kata`」はこの条件で置き換える。prj-0001 には `target` が `deliverable` の非推奨の型の結果が 14 件ある（`atc-sample` など）。
- 2 回目: 型の置き場の外にある非推奨の成果物の結果（prj-0001 に 7 件）は、今までどおり集計に残る。外れないことのテストがある。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                           |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `grade` の対象の選び方の判定 `isDeprecatedDocument` を共用する |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 再現するテストを先に足した                                     |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテスト・lint・型検査は親の検証、`docs:build` は統合の後  |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/dashboard/dashboard.ts`: 「Grade」の章で、型の置き場にあり、いまの `status` が `deprecated` の文書の結果を、記録の `target` に関係なく集計の前に外す（2 回目で、`target` が `kata` のものだけを外す形から改めた）。verdict 別件数・要再確認・点の低い 5 件・全体の表のどれにも入らない。
- 外した件数を 1 行で示し、0 件なら出さない（`cli:src/dashboard/messages/ja.ts`・`en.ts`）。残る結果が 0 件のときは、「ありません」の代わりにこの行を出す。
- `cli:src/grade/target-discovery.ts`: 判定の `isDeprecatedDocument` を公開し、ダッシュボードから使う。文書が見つからないか、メタ情報を読めない結果は、これまでどおり集計に残る。
- `cli:src/grade/targets.ts`: 型の置き場（`rulebooks`・`recipes`・`samples`・`templates`）かどうかの判定を、既存の処理から `gradeKataDirectory` として切り出し、`grade` とダッシュボードで共用する。
- 保存済みの結果は読むだけで、型の置き場の外にある成果物（非推奨のガイド・標準を含む）の集計は変えていない。
- コマンドリファレンス（成果物と計画）の「build --only dashboard」を日英とも合わせた。`index stale-translations` は stale 0 件（467 件すべて fresh）。

### 5.2. テスト

`cli:tests/src/dashboard/dashboard-locale.test.ts` に 4 件を足した。直す前は 3 件が落ち（残る 1 件は、非推奨の成果物と文書が見つからない型の扱いが変わらないことの確かめで、直す前から通る）、直した後は 4 件とも通った。ダッシュボード・型の選び方・文の表の単体テストも通った。

2 回目は、4 つの置き場にある `target` が `deliverable` の非推奨の型が外れることのテストを 1 件足し、直す前に落ちて直した後に通った。型の置き場の外の非推奨の成果物が残ることのテストには、`docs/ja/specdojo/guides/` のガイドを足した（直す前から通る）。`tests/src/dashboard` と `tests/src/grade` は 538 件すべて通った。

### 5.3. 残課題

- prj-0001 の実物の採点の結果では、直した版のダッシュボードを作って確かめていない（executor の環境で、開発版の実行に承認が要ったため）。統合の後に `build --only dashboard --project prj-0001` を流し、`atc-index-sample`・`atc-sample`・`imp-test-sample` が「Grade」の章に出ないことと、外した件数の行を確かめる。採点の結果の `path` と文書の `status` を検索で突き合わせた見込みは 43 件（`target` が `kata` と `deliverable` の合計）。
- `docs:build` は、統合の後にオーケストレーターが確かめる。

### 5.4. CHANGELOG に書く事項

区分は「変更」とする。

- ダッシュボードの「Grade」の集計（verdict 別件数・要再確認・点の低い 5 件・全体の表）から、非推奨（`status: deprecated`）の型の結果を、採点の `target` に関係なく外し、外した件数だけを表示するようにしました。保存済みの採点の結果は変わりません（PJR-R5G2）。

## 6. 関連ドキュメント

- 関係する直し: [[prj-0001:pjr-0s6x-grade-kata-exclude-deprecated]]
