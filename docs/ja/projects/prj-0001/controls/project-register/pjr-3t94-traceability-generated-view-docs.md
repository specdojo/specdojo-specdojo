---
specdojo:
  id: prj-0001:pjr-3t94-traceability-generated-view-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-16T14:15:44Z"
  due_on: null
  completed_at: "2026-12-16T15:53:38Z"
  conclusion: トレーサビリティの対応表が生成するビューであることと、推奨の置き場を文書の間で揃えた
  commit_type: docs
  commit_scope: docs
---

# PJR-3T94 トレーサビリティの対応表が自動生成であることと置き場の説明を、文書の間で揃える

## 1. 概要

対応表の置き場が成果物リファレンスとコマンドリファレンスで食い違うため、生成するビューであることと推奨の置き場を揃える

## 2. 入力

- 成果物リファレンスは controls/generated/traceability、コマンドリファレンスの例は docs/ja/specs/trace と書いている。indie は前者に揃える案を承認した
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close までを承認した。push とリリースは含まない

## 3. 完了条件

- 要求から仕様・テストへの対応表が、手で作る成果物ではなく生成するビューであることと、生成に使うコマンドが、成果物リファレンスのトレーサビリティの説明から読み取れる。要求→仕様は `specdojo trace specs`、要求→テストは Contract-Based Testing の型と派生レポートとする。
- 派生レポートはまだ実装の途中のため、今の版で使えない機能を使えるように書かない。非推奨の `trc-requirements-to-tests` を勧めない。
- 対応表の推奨の置き場が、成果物リファレンスの `controls/generated/traceability/`（プロジェクトの直下）に揃っている。コマンドリファレンスの `trace specs` の設定の例の `out`、`trc-requirements-to-specs-rulebook`、ディレクトリの配置の説明が食い違わない。出力先を設定の `out` で変えられることは残す。
- 生成した対応表の ID の決まり（プロジェクト固有なら `<project-id>:` を付ける）が、上の置き場と合っている。
- トラック設計ガイド、ドキュメント構成ガイド、ID・ファイル命名標準、全体概要ガイドを読み、対応表を手で編集する正本や独立したトラックのように読める記述があれば直している。なければ、確かめた文書を対応結果に書く。
- 直すのは文書だけとする。`src/` とテストは変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、区分と利用者向けの行の文案を書いている。
- 英語の翻訳（`docs/en/`）、依存、`package.json` は変えない。試行のファイルを残さない。
- 上に挙げた範囲の外を直す必要が出たら、直さずに対応結果へ書く。決めていないことが要るなら、推測で決めずに止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade は run の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ                                              |
| --- | ---------------------------------------------------- | ------------------ | ---- | ------------------------------------------------- |
| 1   | 完了条件の内容を直す                                 | DEV                | done | cli の文書 4 件を直した                           |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | done | 確かめて cli の develop へ取り込んだ（`16f27dd`） |

## 5. 対応結果

### 5.1. 実施内容

直した cli の文書は次の 4 件である。

- [[specdojo:deliverables-reference|成果物リファレンス]]: 対応表が手で作る成果物ではなく生成する派生ビューであることを明記した。要求→仕様は `specdojo trace specs`、要求→テストは Contract-Based Testing の型とし、派生レポートは実装中で今の版では生成できないと書いた。
- [[specdojo:command-reference|CLIコマンドリファレンス]]: `trace specs` の設定の例の `out` を `controls/generated/traceability/` に変え、`id` に `<project-id>:` を付けることと、`out` で出力先を変えられることを書いた。
- [[specdojo:trc-requirements-to-specs-rulebook|トレーサビリティ（要求→仕様）作成ルール]]: 推奨の置き場を足し、文書 ID の決まりを置き場に合わせた。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]: 「専用のサブディレクトリは作りません」が `traceability/` と食い違って読めたため、対象を旧 sch-assessment に限り、`traceability/` に置くことを書いた。

設定の例の `id` は YAML のコメントで示した。例から生成した結果を sample と照合するテスト（`tests/src/trace/specs-sample.test.ts`）が、`<project-id>:` の付かない既定の `id` を前提とするためである。

### 5.2. 確かめて変更しなかった文書

- [[specdojo:track-design-guide|トラック設計ガイド]]: 独立トラックとせず、派生ビューとして生成すると書いてある。
- [[specdojo:id-and-file-naming-standard|ID・ファイル命名標準]]: トレース表を ID 参照から導出する派生ビューとし、手編集の SSOT にしないと書いてある。
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]: 対応表を手で編集する正本や独立トラックとする記述はない。
- [[specdojo:directory-layout-reference|ディレクトリ配置リファレンス]]: `controls/generated/traceability/` を生成する任意のビューの置き場としており、揃っている。
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]: 対応表を派生ビューとし、手編集の SSOT を作らないと書いてある。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: 要求から仕様・テストへの対応表が手で作る成果物ではなく生成するビューであることを成果物リファレンスに明記し、推奨の置き場を `controls/generated/traceability/` に揃えました。コマンドリファレンスの `trace specs` の設定の例と、`trc-requirements-to-specs` の rulebook の置き場・文書 ID の説明も合わせています。出力先は今までどおり設定の `out` で変えられ、コマンドの動作は変わりません（PJR-3T94）。

### 5.4. 残課題

次の 3 件は範囲の外のため直していない。

- prj-0001 の成果物カタログ（`dct-test-specs.yaml`）は、`trc-requirements-to-specs` を `080-test-specs/070-traceability/` の `kind: work` の成果物として宣言している（文書は未作成）。`out` をプロダクト仕様の置き場に変える形として rulebook では認められるが、推奨の置き場とは違う。宣言を外すか残すかを決める必要がある。
- コマンドリファレンスの `test-docs generate` の例の `trace.out` は `docs/ja/projects/prj-0001/trc-requirements-to-tests.md` のままである。非推奨の型の生成の例のため、派生レポートの実装のときに見直す。
- cli と本リポジトリの `.gitignore` は `docs/**/generated/*` を除外するため、推奨の置き場の対応表は Git に残らない。CI の新しい checkout で `trace specs --check` を使うなら、先に生成するか `out` を変える必要がある。対応表を追跡するかの決まりは、確かめた文書にはない。

### 5.5. オーケストレーターの確認（2026-12-17）

- 差分を完了条件と 1 つずつ照らした。範囲の外の 3 件（prj-0001 のカタログの宣言、`test-docs generate` の例、生成物が Git に残らないこと）は残課題のままとする。

## 6. 関連ドキュメント

- [[specdojo:cbt-test-code-rulebook|テストの実装（Contract-Based Testing）作成ルール]]
- [[specdojo:cbt-consistency-rulebook|契約の整合性の確認（Contract-Based Testing）作成ルール]]
