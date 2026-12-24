---
specdojo:
  id: prj-0001:pjr-g546-regrade-fix-guides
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
  registered_at: "2026-12-24T22:09:06Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T23:01:22Z"
  conclusion: ガイドとコマンドリファレンスの 12 件を、照合で決めた案どおりに直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: docs
---

# PJR-G546 採点の指摘の直し: ガイド・リファレンス・標準

## 1. 概要

実装と違う手順やコマンドの説明、分割したコマンドリファレンスの決まりなど、照合で当たっていた誤りを直す

## 2. 入力

- 2026-12-25 に indie が、直しの一覧を見た上で、型・仕様とガイド・完成例の順に直すことと、PJR-GVMG の Q-08・Q-09・Q-15 を除く問いをお勧めの案で進めることを承認した
- cli の変更は feature/regrade-1225-fixes に入れる

## 3. 完了条件

- [[prj-0001:pjr-gvmg-tza8-triage-docs]] の「直しの一覧」の R-01・R-02・R-04・R-05・R-06・R-07・R-08・R-09・R-10・R-37・R-39 を、書いてあるとおりに直してある。
- [[prj-0001:pjr-gvmg-tza8-triage-docs]] の「判断が要るもの」の Q-11 を、「お勧めと理由」の案で直してある。
- R-39 は `command-reference-grade` と `command-reference-register` の分だけを直す。
- 直す前に、指摘の箇所を今の本文・参照先・実装ともう一度照らしてある。もう直っているもの、前提が変わったものは直さず、理由を対応結果に書く。
- 一覧にない直しをしない。事実を新しく決めない。一覧の案どおりに直せないときは、直さずに理由と案を対応結果に書く。
- `ready` の文書を直すことは、一覧の範囲に限り indie が承認している。`status` は変えない。
- 実装は変えない。文書や型の内容を固定したテストが直しで落ちるときだけ、そのテストを合わせてある。
- 英語版がある日本語の文書を変えたら、同じ箇所の英語版も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 1 件ごとに、番号・直した文書と章・結果（直した・一部・見送り）を対応結果の表に書いてある。「CHANGELOG に書く事項」の小節に、利用者に配る型やガイドの変更の行の文案を書く。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`pm-members.yaml` など）と `CHANGELOG.md` は変えない。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                                            |
| --- | ------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 直す箇所を今の本文・参照先と照らし直す           | DEV  | done | 12 件とも今も当たっていた                                                       |
| 2   | 番号ごとに直し、英語版と関係するテストをそろえる | DEV  | done | 日本語 14 件と英語版 14 件、`.remarkrc.yaml` を直した。テストの変更は不要だった |
| 3   | 検証し、対応結果の表にまとめる                   | DEV  | done | 古い翻訳 0 件、変えた範囲の lint と文書テストが通った                           |

## 5. 対応結果

対象の 12 件を今の本文・参照先・実装と照らし、すべて直した。もう直っていたものと、前提が変わって見送ったものは無い。どれも日本語版と英語版の同じ箇所を直し、`translated_from` を更新した。`status` と実装は変えていない。

### 5.1. 番号ごとの結果

| 番号 | 直した文書と章                                                                                                                                                                              | 結果   | 内容                                                                                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| R-01 | [[specdojo:exec-operation-guide\|exec 運用ガイド]] の、個票の `approach` と `targets` の説明                                                                                                | 直した | 対象が 1 件だけという決まりの例外として、`cross-deliverable-check` は既存の文書を 2 件以上指定することを足した                |
| R-02 | [[specdojo:docs-editing-guide\|ドキュメント編集ガイド]] の、表の整形の使い分け・「この機能で何が起きるか」・「注意事項」                                                                    | 直した | 今の実装は `\|` を列の区切りとして扱わないため、使わないでくださいという注意と対象外の記述を外した                            |
| R-04 | [[specdojo:command-reference-register\|コマンドリファレンス（register）]] の `--approach` の説明                                                                                            | 直した | `--target` の件数を進め方ごとの表にし、「1 件だけ」と書いた重複の段落を外した                                                 |
| R-05 | [[specdojo:command-reference-grade\|コマンドリファレンス（grade）]] のネイティブ経路の説明                                                                                                  | 直した | 終了コード 1 と言い切る文を外し、「grade run」の混在時の説明への参照にした                                                    |
| R-06 | [[specdojo:use-case-guide\|ユースケースガイド]] の `register close` の例                                                                                                                    | 直した | todo と decision の 2 例に `--by` と、渡す nickname の説明を足した                                                            |
| R-07 | [[specdojo:multi-repository-guide\|複数リポジトリの運用ガイド]] の、扱わないことの一覧                                                                                                      | 直した | `targets` の外は commit しないという説明を、runner が実際に commit する範囲と止まる条件に替えた                               |
| R-08 | 同ガイドの、統合の失敗と再開の表と箇条書き                                                                                                                                                  | 直した | 登録項目（`waiting`）と schedule のタスク（`blocked`）の状態と、それぞれの再開のコマンドを書き分けた                          |
| R-09 | [[specdojo:command-reference-orchestrator\|コマンドリファレンス（orchestrator）]] の、待ち受けの見分け方                                                                                    | 直した | `codex` と `opencode` の承認の確認の型は実機で未確認で、避けたいときは `--no-notify` を使うことを足した                       |
| R-10 | [[specdojo:schema-versioning-standard\|Schema 版管理標準]] の、版の宣言と「`$schema` の参照の書き替え」                                                                                     | 直した | modeline に公開 URL も使えることと、`v2` へ書き替える対象に公開 URL を含めることを足した                                      |
| R-37 | [[specdojo:coordinator-orchestrator-guide\|統括オーケストレーター設計ガイド]] の、画面の型の説明と残りの表                                                                                  | 直した | 完了済みの PJR-DAD0 を、残りの確かめを持つ PJR-DKMN に替えた。PJR-DKMN の完了条件に無い「人の手でのキー操作」は残りから外した |
| R-39 | コマンドリファレンスの register（`--approach`・`--from`）と grade（ネイティブ経路・前回の指摘）                                                                                             | 直した | この 2 文書の分だけ。長い段落を箇条書きと表に分け、重複した説明を 1 か所にまとめた                                            |
| Q-11 | 分割したコマンドリファレンス 6 件の導入、[[specdojo:reference-authoring-standard\|リファレンス作成標準]] の適用範囲と frontmatter、`reference-content.schema.yaml` の説明、`.remarkrc.yaml` | 直した | 案 (a)。標準の対象に分割版を含め、6 件に導入ブロックを足し、本文構成の検査の対象にも加えた                                    |

`--from` の表では、`register build` が自己参照でもエラーで止まることを実装で確かめて書いた。

### 5.2. CHANGELOG に書く事項

- リファレンス作成標準と本文構成の schema の対象に、分割版のリファレンス（`*-reference-<区分>.md`）を加えた。分割した CLI コマンドリファレンス 6 件に「対象範囲」「ここで引けるもの」「詳細の参照先」を足した。
- schema の版の標準に、YAML の modeline で公開 URL を使う場合の扱いと、`v2` への書き替え方を加えた。
- ガイドとコマンドリファレンスの説明を今の実装に合わせた。`cross-deliverable-check` の対象の件数、`grade run` の終了コード、`register close` の `--by`、複数リポジトリの runner が commit する範囲と再開のコマンド、表の整形での `\|` の扱い、`codex` と `opencode` の通知の制約が対象。

### 5.3. 検証

- `index stale-translations`: 466 件中、古い翻訳は 0 件。
- 変えた文書の整形、`lint:md:changed`、`lint:fm:changed`: 通った。
- `test:docs`: 24 ファイル・609 件が通った。

### 5.4. 申し送り

- 「人の手でのキー操作」の確かめは、PJR-DKMN の完了条件に無い。必要なら完了条件に足すかを人が決める。
- 全件のテストは親の検証、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
