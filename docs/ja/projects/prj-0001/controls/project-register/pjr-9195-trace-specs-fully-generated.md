---
specdojo:
  id: prj-0001:pjr-9195-trace-specs-fully-generated
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:16:01Z"
  due_on: null
  commit_type: feat
  commit_scope: trace
---

# PJR-9195 specdojo trace specs の対応表から手で書く章をなくし、全体を自動生成にする

## 1. 概要

生成する対応表に残る手書きの3章（目的と適用範囲・ギャップと対応方針・変更履歴と更新ルール）をなくし、設定と文書だけから作る

## 2. 入力

- 今の実装は PJR-9937。目的と範囲は生成の設定、ギャップへの対応は登録簿へ移す方針を indie が承認した
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close までを承認した。push とリリースは含まない

## 3. 完了条件

- `specdojo trace specs` が生成する `trc-requirements-to-specs` に、手で書く章がない。すべての章を、要求文書・仕様の文書・生成の設定だけから作り、出力先の前の版を入力に使わない。前の版を消してから生成しても、残したまま生成しても、結果が同じになる。
- 「目的と適用範囲」は生成の設定から作る。設定に、目的と、対象外とその理由を書く項目を足す。書かなければ、対象の要求文書と仕様の範囲から定型の文を作り、`_TODO_` を出さない。
- 「ギャップと対応方針」は「ギャップ」に改め、充足していない要求ごとに、状況と理由（対応する仕様がない、仕様が `ready` でない、未決が残るなど）を生成する。直し方・担当・期限は登録簿の項目で管理することを、生成する文で示す。
- 「変更履歴と更新ルール」の章はなくす。履歴は Git、更新の決まりは rulebook が正本とする。
- frontmatter の `status` も設定で指定し、書かなければ `draft` とする。
- 出力先に、前の形の手書きの章（`_TODO_` だけの章は除く）が残る文書があるときは、上書きせずに終了コード 2 で止め、移す先（目的と対象外は設定、対応方針は登録簿）と、移した後に前の文書の章を消して流し直すことを案内する。黙って消さない。`--check` でも同じ案内を出す。
- 検査の種別、`--fail-on` の既定、充足状況の判定、マトリクスの列は変えない。
- 上の動きのテストがある（前の版の有無で結果が同じ、設定の目的と対象外、既定の文、ギャップの理由、手書きの章での停止）。期待値を変えた既存のテストは、変えた理由を対応結果に書く。
- `trc-requirements-to-specs-rulebook` と sample、コマンドリファレンスの `trace specs` の節が、新しい形に揃っている。sample は、設定の例から生成した結果と食い違わない。
- 非推奨の `trc-requirements-to-tests` の型と、`src/test-docs/` は変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、区分と利用者向けの行の文案を書いている。
- 英語の翻訳（`docs/en/`）、依存、`package.json` は変えない。試行のファイルを残さない。
- 上に挙げた範囲の外を直す必要が出たら、直さずに対応結果へ書く。決めていないことが要るなら、推測で決めずに止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade は run の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ                                                   |
| --- | ---------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------ |
| 1   | 完了条件の内容を直す                                 | DEV                | done | 決めたことは「対応結果」。テストの実行は親の検証が行う |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | open | run の後の作業のため、executor は実行しない            |

## 5. 対応結果

`specdojo trace specs` が作る `trc-requirements-to-specs` から手で書く章をなくし、要求文書・仕様の文書・生成の設定だけから全体を作るようにした。変更はすべて cli リポジトリにある。

- 生成（`src/trace/specs-render.ts`・`specs-generate.ts`・`specs-config.ts`・`specs-types.ts`）: 設定に `purpose`・`out_of_scope`（`target` と `reason`）・`status` を足した。「ギャップと対応方針」を「ギャップ」に改め、`充足` でない要求ごとの充足状況と理由、直し方・担当・期限を登録簿で管理する旨の文を出す。「変更履歴と更新ルール」はなくした。
- 停止（`src/trace/specs-handwritten.ts`・`command.ts`）: 出力先に手書きの章が残っていれば、`--check` の有無によらず、書き込まずに終了コード 2 で止め、章ごとの移す先と流し直す手順を標準エラー出力に出す。
- 型と文書: `trc-requirements-to-specs` の rulebook と sample、コマンドリファレンスの `trace specs` の節を新しい形に揃えた。
- 検査の種別、`--fail-on` の既定、充足状況の判定、マトリクスの列は変えていない。

### 5.1. 決めたこと

- 「目的と適用範囲」は前の形と章の名前が同じため、章の冒頭に必ず置く定型の文（「本書は `specdojo trace specs` が…から作る」）で、生成した章と手書きの章を見分ける。設定の `purpose` を変えたときに、前の生成物を手書きと誤らないためである。
- 前の形の仮置き（`_TODO_` で始まる行、未記入のギャップの表、`なし`）だけの章は、手書きとみなさず上書きする。ギャップの表は、1 行でも書き換えた列があれば手書きとして止める。
- 停止の案内には、前の版の `status` が設定の値と違うときだけ、その旨も出す。手書きの章がなく `status` だけが違う文書は止めず、設定の値（既定は `draft`）になる。
- 設定に `out_of_scope` を書かないときは「対象外の指定はない」と出し、母集団外の項目があれば「トレース対象の前提」を参照させる。
- どの要求項目にも対応しない仕様は要求ではないため「ギャップ」には出さず、「トレースマトリクス」の 2 つ目の表に残した。

### 5.2. テスト

- `tests/src/trace/specs-generate.test.ts`: 前の版の有無で結果が同じこと、設定の目的・対象外・`status`、既定の文、ギャップの理由、手書きの章での停止（`--check` と終了コード 2 を含む）、仮置きだけの前の版の上書き、設定の誤りを足した。
- `tests/src/trace/specs-sample.test.ts`（新規）: コマンドリファレンスの設定の例から生成した結果と sample が、`id` を除いて一致することを確かめる。文書を読むため `vitest.docs.config.ts` の対象にも足した。
- 期待値を変えた既存のテスト: 「手書きの章と `status` を前の版から引き継ぐ」ことを期待する 1 件をやめ、前の版に影響されないことを確かめるテストに置き換えた。引き継ぎをなくしたため。

### 5.3. 残課題

- executor の環境では CLI とテストを実行していない。動きは親の検証（unit・docs）と、作業内容の 2 で確かめる。
- 範囲の外のため直していない点: prj-0001 のカタログ `dct-test-specs.yaml` の `trc-requirements-to-specs` は `kind: work` のままである。手で書く章がなくなったため、`generated` に改めるかを判断する。
- 型の grade は run の後にオーケストレーターが流す。
- 作業用の `tmp/docs.py`・`tmp/trial.mjs` は、削除に承認が要り project の worktree に残った。commit の対象外で、worktree と一緒に消える。

### 5.4. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: `specdojo trace specs` は、要求から仕様へのトレース（`trc-requirements-to-specs`）の全体を、要求文書・仕様の文書・設定だけから生成します。前の版の章と `status` は引き継ぎません。目的は設定の `purpose`、対象外とその理由は `out_of_scope`、状態は `status`（既定は `draft`）に書きます。「ギャップと対応方針」は、充足していない要求の理由を示す「ギャップ」に変わり、「変更履歴と更新ルール」はなくなりました。出力先に手で書いた章が残っているときは、書き込まずに終了コード 2 で止まり、移す先を示します（PJR-9195）。
- 区分: Changed
- 行の文案: `trc-requirements-to-specs` の rulebook と sample を、手で書く章のない形に改めました（PJR-9195）。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-9937-trc-specs-generated|PJR-9937 要求→仕様のトレースを、仕様の文書の relations.satisfies から生成できるようにする]]
- 影響先: [[specdojo:trc-requirements-to-specs-rulebook|トレーサビリティ（要求→仕様）作成ルール]]、[[specdojo:trc-requirements-to-specs-sample|駄菓子屋きぬや 要求と仕様の対応（初期リリース）]]、[[specdojo:command-reference|CLIコマンドリファレンス]]
