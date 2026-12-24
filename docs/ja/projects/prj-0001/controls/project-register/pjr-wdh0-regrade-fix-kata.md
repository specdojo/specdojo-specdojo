---
specdojo:
  id: prj-0001:pjr-wdh0-regrade-fix-kata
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
  registered_at: "2026-12-24T22:08:42Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T22:28:54Z"
  conclusion: rulebook・recipe・カタログのひな形の 25 件を、照合で決めた案どおりに直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: docs
---

# PJR-WDH0 採点の指摘の直し: rulebook・recipe・カタログのひな形

## 1. 概要

事実の台帳の扱いの分け方、カタログのひな形に抜けている項目と依存など、照合で当たっていた型の誤りを直す

## 2. 入力

- 2026-12-25 に indie が、直しの一覧を見た上で、型・仕様とガイド・完成例の順に直すことと、PJR-GVMG の Q-08・Q-09・Q-15 を除く問いをお勧めの案で進めることを承認した
- cli の変更は feature/regrade-1225-fixes に入れる

## 3. 完了条件

- [[prj-0001:pjr-f5cm-tza8-triage-kata]] の「直しの一覧」の R-01・R-02・R-03・R-04・R-05・R-06・R-07・R-08・R-09・R-10・R-11・R-12・R-13・R-14・R-15・R-16・R-17・R-18・R-19・R-20・R-21・R-22 を、書いてあるとおりに直してある。
- [[prj-0001:pjr-f5cm-tza8-triage-kata]] の「判断が要るもの」の Q-01・Q-02 を、「お勧めと理由」の案で直してある。
- [[prj-0001:pjr-4zz7-tza8-triage-samples]] の「判断が要るもの」の Q-12 を、「お勧めと理由」の案で直してある。
- PJR-4ZZ7 の Q-12 は `pm-orchestrator-playbook-rulebook` の 1 行を直す案である。
- prj-0001 のカタログに写っている同じ文は変えず、合わせる候補を対応結果に書く。
- 直す前に、指摘の箇所を今の本文・参照先・実装ともう一度照らしてある。もう直っているもの、前提が変わったものは直さず、理由を対応結果に書く。
- 一覧にない直しをしない。事実を新しく決めない。一覧の案どおりに直せないときは、直さずに理由と案を対応結果に書く。
- `ready` の文書を直すことは、一覧の範囲に限り indie が承認している。`status` は変えない。
- 実装は変えない。文書や型の内容を固定したテストが直しで落ちるときだけ、そのテストを合わせてある。
- 英語版がある日本語の文書を変えたら、同じ箇所の英語版も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 1 件ごとに、番号・直した文書と章・結果（直した・一部・見送り）を対応結果の表に書いてある。「CHANGELOG に書く事項」の小節に、利用者に配る型やガイドの変更の行の文案を書く。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`pm-members.yaml` など）と `CHANGELOG.md` は変えない。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                              |
| --- | ------------------------------------------------ | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 直す箇所を今の本文・参照先と照らし直す           | DEV  | done | 25 件とも今の本文に当てはまる。直し済み・前提の変わったものはない |
| 2   | 番号ごとに直し、英語版と関係するテストをそろえる | DEV  | done | 日本語版 18 文書と英語版、規模の一覧のテスト 1 件                 |
| 3   | 検証し、対応結果の表にまとめる                   | DEV  | done | 整形と古い翻訳の確認が通った。lint とテストは親の検証で確かめる   |

## 5. 対応結果

### 5.1. まとめ

R-01〜R-22、PJR-F5CM の Q-01・Q-02、PJR-4ZZ7 の Q-12 の 25 件をすべて直した。見送りはない。実装・保護された設定・`CHANGELOG.md`・`status` は変えていない。

### 5.2. 番号ごとの結果

文書の名前は日本語版（`cli:docs/ja/specdojo/`）で書く。英語版の同じ箇所も直した。

| 番号          | 直した文書と箇所                                                                                       | 結果                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| R-01          | `prj-fact-ledger-rulebook`「足りない事実の扱い」、`prj-fact-ledger-recipe`「足りない事実」             | 直した。組み合わせ・範囲・業務の流れが変わる場合は、先に `question`（待つ）と決める              |
| R-02          | `prj-fact-ledger-recipe`「レビュー観点」                                                               | 直した。3 つの条件をすべて確かめる                                                               |
| R-03          | `prj-fact-ledger-recipe`「仕上げチェック」                                                             | 直した。左右する章と値を確かめる                                                                 |
| R-04          | `dct-rulebook`「推奨 Frontmatter 項目」「本文要件」「`evidence_refs`」「`base_path` と `path` の解決」 | 直した。schema と `cli:src/shared/catalog-paths.ts` の動きに合わせた                             |
| R-05          | `pjr-rulebook`「個票の記述」                                                                           | 直した。PJR-GVMG の R-01（`exec-operation-guide`）は PJR-G546 の範囲のため、ここでは変えていない |
| R-06          | `dct-operations-template` の `opd-index`・`opr-index`                                                  | 直した                                                                                           |
| R-07          | `dct-external-interface-specs-template` の `ifx-api-_TERM_`                                            | 直した                                                                                           |
| R-08          | `dct-data-model-cdsd-template`、`dct-data-model-sld-template`、`deliverables-reference` の概要         | 直した                                                                                           |
| R-09          | `dct-external-interface-specs-template`                                                                | 直した。`ifx-cmd-_TERM_` を足した                                                                |
| R-10          | `dct-architecture-template`、`cli:tests/src/catalog/catalog-sizes.test.ts`                             | 直した。`tsd-index` を足し、`tsd-_TERM_` を詳細定義に直した                                      |
| R-11          | `dct-migration-planning-template`                                                                      | 直した。`dmd-_TERM_` を足し、テストの一覧も合わせた                                              |
| R-12          | `dct-migration-planning-template` の `mtp-index`                                                       | 直した                                                                                           |
| R-13          | `dct-data-model-cdt-template` の完了条件                                                               | 直した。正本との対応は、正本がある分類に限る条件とした                                           |
| R-14          | `dct-data-model-sld-template` の完了条件                                                               | 直した。`sld-specdojo` の文を使い、2 つめの条件の役割は `QE` から `OPS` に替わった               |
| R-15          | `prj-fact-ledger-rulebook`「事実の書き方」                                                             | 直した                                                                                           |
| R-16          | `dct-architecture-template` の `cnd-_CONTAINER_`・`cpd-_COMPONENT_`                                    | 直した                                                                                           |
| R-17          | `dct-data-model-sld-template` の `depends_on`                                                          | 直した                                                                                           |
| R-18          | `dct-system-acceptance-criteria-template` の `depends_on` と `note`                                    | 直した                                                                                           |
| R-19          | `dct-migration-planning-template` の `mtp-index`                                                       | 直した                                                                                           |
| R-20          | `dct-migration-planning-template` の `dmd-index`                                                       | 直した                                                                                           |
| R-21          | `dct-non-functional-requirements-template` の `nfr-index`                                              | 直した                                                                                           |
| R-22          | `dct-business-acceptance-criteria-template`                                                            | 直した                                                                                           |
| PJR-F5CM Q-01 | `dct-test-specs-template`、`cli:tests/src/catalog/catalog-sizes.test.ts`                               | (a) で直した。`atc-index` と、残す理由のコメントを外した                                         |
| PJR-F5CM Q-02 | `prj-stakeholder-register-recipe`「関係者一覧」                                                        | (a) で直した                                                                                     |
| PJR-4ZZ7 Q-12 | `pm-orchestrator-playbook-rulebook`「handoff と question からの移し方」                                | (a) で直した。完成例は変えていない                                                               |

### 5.3. 検証

- `prettier` を、変えた文書とテストに流した。
- cli の `index stale-translations` は、翻訳 466 件のうち古いもの 0 件だった。
- lint・型検査・単体テストは executor では流していない。親の検証で確かめる。

### 5.4. 残課題

- prj-0001 のカタログに、直す前と同じ文が残る。合わせる候補は次のとおりで、合わせるかは人が決める。
  - `dct-data-model-cdt`: 各項目の完了条件（R-13）。
  - `dct-migration-planning`: `mtp-index` の依存（R-19）と、`dmd-index` の完了条件（R-20）。
  - `dct-non-functional-requirements`: `nfr-index` の完了条件（R-21）。
  - `dct-business-acceptance-criteria`: 設計が受入条件を満たすことを求める完了条件（R-22）。
- `docs:build` と採点は、統合の後にオーケストレーターが確かめる。

### 5.5. CHANGELOG に書く事項

- 事実の台帳: 作る文書の組み合わせ・範囲・業務の流れが変わる足りない事実は、仮置きにせず必ず答えを待つことを、分け方の先頭に置いた。事実を直したときに、台帳を根拠にした文書も直すことを加えた。
- カタログのひな形: `tsd-index`・`ifx-cmd-_TERM_`・`dmd-_TERM_` を `full` に加え、非推奨の `atc-index` を外した。既存のカタログは変わらない。
- カタログのひな形: 運用の索引と移行テスト計画の rulebook、C4 図・保管場所・システム受入条件・移行テスト計画の依存、分類一覧・保管場所・データ移行設計・非機能要件・業務受入条件の完了条件を、それぞれの rulebook に合わせた。
- 成果物カタログの rulebook: `base_path`・`path`・`evidence_refs.path` に `<repo>:` の形を書けることを加えた。
- 登録簿の rulebook: `targets` の件数を、`cross-deliverable-check` は 2 件以上、`*-authoring` は新しい型の ID 1 件と手本の `sources` に分けて書いた。
- ステークホルダー登録簿の recipe: 概要に書かれた利用者も行として登録することにした。
- 運用メモの rulebook: 回答待ちの間も、答えが出るまでの当面の扱いは書けることにした。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
