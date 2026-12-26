---
specdojo:
  id: prj-0001:pjr-qw66-grade-target-mismatch-warning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T13:48:44Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T14:37:41Z"
  conclusion: 採点の種類が前回と違うときと、ガイドなどを型の種類で採点しようとしたとき、始める前に警告するようにした
  derived_from:
    - PJR-FCG1
  commit_type: feat
  commit_scope: grade
---

# PJR-QW66 採点の種類が前回と違うとき、始める前に警告する

## 1. 概要

ガイドやリファレンスを型の種類で採点してしまう誤りに、評価の前に気づけるようにする

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した
- 2026-12-26 に、オーケストレーターがガイドとリファレンス 13 件を誤って kata の種類で採点し、気づかないまま記録した

## 3. 完了条件

- `grade run` で文書を直に指定したとき、その文書の前回の評価結果と `--target`（成果物か型か）が違えば、評価を始める前に、前回と今回の種類を示して警告する。評価は止めない。前回の結果が無い文書は警告しない。
- 文書の置き場や種類から、明らかに合わない `--target` を見つけられるかを確かめ、確実に分かるものだけを警告に含める。誤った警告が出る条件は入れない。
- 警告の文が日英であり、テストとコマンドリファレンス（日英）を直してある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                            |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 今の動きを確かめ、直し方を決める       | DEV  | done | 確実に誤りと分かる条件を 1 つに絞った           |
| 2   | 直して、テストと文書（日英）をそろえる | DEV  | done | `cli` のソース・テスト・コマンドリファレンス    |
| 3   | 検証し、対応結果にまとめる             | DEV  | done | 全件のテスト・型検査・lint は親の検証で確かめる |

## 5. 対応結果

`grade run --path` で指定した文書の `--target` を、agent の起動前に確かめて警告するようにした。評価は止めず、`--dry-run` でも警告する。

- 前回の評価結果の `target` が今回と違うとき、前回の種類・日時と今回の種類を示す。前回の結果が無い文書では、この警告を出さない。
- `--target kata` で、`specdojo.type` が `guide`・`philosophy`・`standard`・`reference` の文書を指定したとき、型ではないことを示す。初回の誤りと、前回も誤って kata で採点した文書に気づける。
- 警告の文は `output_locale` に従い、日本語か英語で出す。

### 5.1. 変更ファイル

- `cli:src/grade/target-warning.ts`（新規）: 警告の判定
- `cli:src/grade/run.ts`: agent の起動前の呼び出し
- `cli:src/grade/messages/ja.ts`・`cli:src/grade/messages/en.ts`: 警告の文
- `cli:tests/src/grade/target-warning.test.ts`（新規）: 警告する条件・しない条件、日英の文、起動前に出ること
- `cli:docs/ja/specdojo/references/command-reference-grade.md` と英語版: 警告の条件。英語版は翻訳元のハッシュも更新した

### 5.2. 選んだ理由

- 型の置き場の文書を `--target deliverable` で採点する場合は、種類からは警告しない。`dct-kata.yaml` のように sample を成果物カタログに載せて評価する正しい使い方があるため。
- `rulebooks`・`recipes`・`samples`・`templates` の下の文書は、種類による警告から除く。見本やひな形は、示す文書の種類を `type` に持つことがあるため。
- 両方の条件に当たる文書は、前回との違いだけを示す。1 文書に 2 行出すと、件数の多い run で読みにくいため。
- 前回の結果を読めないときは警告せずに進める。読めない結果の扱いは、後の処理の今の動きに任せる。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: `grade run` の `--path` で指定した文書について、前回の評価と `--target` が違うときと、ガイド・思想・標準・リファレンスを `--target kata` で評価しようとしたときに、評価の前に警告するようにしました。評価は止めません（PJR-QW66）。

### 5.4. 検証と残課題

- `cli` の grade の単体テスト 25 ファイル・461 件が通った。変えたファイルを Prettier で整形した。
- 保護された設定の変更は不要。残課題はなし。

## 6. 関連ドキュメント

- [[prj-0001:pjr-fcg1-grade-plan-inapplicable-findings|PJR-FCG1]]: 起票の元の項目
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]: 警告の条件
