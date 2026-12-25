---
specdojo:
  id: prj-0001:pjr-ggn8-size-metric-nfr-required-chapters
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T11:25:29Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T12:47:02Z"
  conclusion: template の無い型も、rulebook の本文要件の表が必須とする章を大きさの指標に数えないようにした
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                 |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | rulebook の「本文要件」の表から必須の章を引く方式に決めた            |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 実装、回帰テスト、grade のコマンドリファレンス（日英）を直した       |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 数え直しと記録を終えた。lint・型検査・単体テストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- template を宣言しない型では、rulebook の「本文要件」の章にある表から、必須（`○`・`必須`）の行の章名を本体の章として引き、運用・検証の章に数えない。読むのは、章名の列（`章タイトル`・`見出し`・`章`）と必須の列（`必須`・`必須・任意`・`必須/任意`）を持つ表だけとする。
- 条件付き・任意の章と、見直し・承認・未決事項・文書の検証などの語を含む章は、これまでどおり数える。template のある型の数え方としきい値は変えていない。宣言した template が見つからないときも、表は読まずに今までの数え方に戻る。
- 変更ファイル: `cli:src/grade/size-metrics.ts`、`cli:tests/src/grade/size-metrics.test.ts`、`cli:tests/docs/specdojo/english-docs-japanese.test.ts`（英語の文書に日本語の列名を残す理由の登録）、`cli:docs/ja/specdojo/references/command-reference-grade.md`、`cli:docs/en/specdojo/references/command-reference-grade.md`、当個票。

### 5.2. 必須の章の引き方の比較

| 案                                  | 判断   | 理由                                                                                         |
| ----------------------------------- | ------ | -------------------------------------------------------------------------------------------- |
| rulebook の「本文要件」の表から引く | 採用   | template の無い型の章立ての正本であり、型を増やしても例外を足さなくてよい                    |
| rulebook の「記述ガイド」の小見出し | 不採用 | 必須と条件付きを区別できない                                                                 |
| 完成例（sample）の見出し            | 不採用 | 任意の章や例だけの章も含み、必須の章の正本ではない                                           |
| 型ごとの除外の設定                  | 不採用 | 型を増やすたびに手で足すことになる                                                           |
| nfr に template を足す              | 不採用 | nfr の rulebook は `template: not-needed` と宣言しており、数え方のために型を変えることになる |

PJR-PNJ3 で見送った理由（表の書き方がそろっていない）への答え:

- 対象を template の無い型だけに絞った。型の書き方の標準は、この型の本文要件に必要な章と必須・任意を書くよう求めている。
- 章の名前は `本文要件` にそろっており、nfr の 9 つの rulebook はどれも上の列名の表を持つ。
- 書き方を推測しない。列名が違う表（観点の表など）、箇条書き、「章」の列が番号だけの表（`opd-index`・`opr-index`）は読まず、今までの数え方に戻る。template の無い 69 の型のうち、章を読めるのは 34、戻るのは 35。

### 5.3. 数え直し

CLI と project の `docs/` から `trash/`・`generated/`・`execution/` を除き、rulebook を宣言する Markdown 2,439 件を対象に、直す前と後を比べた。指標の判定が変わるのは次の 13 件。採点の結果そのものではなく、採点の記録は書き換えていない。

nfr の型（8 件、すべて完成例）。変わってよい理由は共通で、rulebook が必須とする本体の章「測定・検証方法」を外したため。残る割合は「未決事項」の章である。

| 文書                                    | 割合（旧 → 新） | 文字数（旧 → 新） | 指標の判定（旧 → 新） |
| --------------------------------------- | --------------- | ----------------- | --------------------- |
| [[specdojo:nfr-availability-sample]]    | 29% → 10%       | 1186 → 395        | minor → なし          |
| [[specdojo:nfr-integrity-sample]]       | 30% → 0%        | 1289 → 0          | major → なし          |
| [[specdojo:nfr-maintainability-sample]] | 25% → 0%        | 827 → 0           | minor → なし          |
| [[specdojo:nfr-operations-sample]]      | 25% → 0%        | 1334 → 0          | minor → なし          |
| [[specdojo:nfr-performance-sample]]     | 36% → 14%       | 1598 → 630        | major → なし          |
| [[specdojo:nfr-reliability-sample]]     | 25% → 0%        | 1069 → 0          | minor → なし          |
| [[specdojo:nfr-security-safety-sample]] | 27% → 0%        | 1313 → 0          | minor → なし          |
| [[specdojo:nfr-usability-sample]]       | 21% → 0%        | 813 → 0           | minor → なし          |

nfr 以外の型（5 件）。template の無い型に同じ規則を当てた結果で、外れるのはどれも rulebook が必須とする本体の章である。nfr だけに絞ると型ごとの例外になるため、絞らない。

| 文書                          | 割合（旧 → 新） | 文字数（旧 → 新） | 指標の判定（旧 → 新） | 外れる本体の章                               |
| ----------------------------- | --------------- | ----------------- | --------------------- | -------------------------------------------- |
| [[specdojo:atc-index-sample]] | 28% → 0%        | 1901 → 0          | minor → なし          | 受入テスト対象の括り方、受入観点の立て方など |
| [[cdsd-planning]]             | 33% → 5%        | 1249 → 176        | major → なし          | 関連仕様と検証                               |
| [[cdsd-sharing]]              | 39% → 8%        | 1446 → 291        | major → なし          | 関連仕様と検証                               |
| [[sf-task-execution]]         | 39% → 20%       | 4681 → 2376       | major → minor         | 検証・受入観点                               |
| [[specdojo:sf-sample]]        | 28% → 10%       | 1652 → 583        | minor → なし          | 検証・受入観点                               |

ほかに [[cdsd-execution]]・[[specdojo:cdsd-sample]]・[[sld-specdojo]]・[[specdojo:sld-sample]] の 4 件は、文字数がわずかに減るが判定は変わらない。

### 5.4. 検証

- `index stale-translations` は 467 件中、古い翻訳 0 件。変えたファイルを Prettier で整形した。
- 回帰テストに、nfr の必須の章（8 分冊）、nfr の文書の運用の章、章を読み取れない rulebook、template のある型を足した。テスト・lint・型検査は executor では流さず、親の検証で確かめる。
- nfr の採点し直しと `docs:build` は、統合の後にオーケストレーターが行う。

### 5.5. 残課題

- 英語の rulebook（`kata_locale: en`）の表は読まず、今までの数え方に戻る。数える語の既定は日本語だけのため、既定の設定では差が出ない。

### 5.6. CHANGELOG に書く事項

- 区分: 変更
- 文案: 採点の大きさの指標で、template の無い型（非機能要件など）も、rulebook の「本文要件」の表が必須とする章（「測定・検証方法」など）を、運用・検証の章に数えないようにしました（PJR-GGN8）。

### 5.7. 判断が要るもの

なし。保護された設定の変更も要らない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-p0gt-size-metric-nfr-measurement]]、[[prj-0001:pjr-pnj3-grade-size-metric-counts-required-chapters]]
