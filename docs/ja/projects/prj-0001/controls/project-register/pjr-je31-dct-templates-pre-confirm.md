---
specdojo:
  id: prj-0001:pjr-je31-dct-templates-pre-confirm
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:36Z"
  completed_at: "2026-12-29T05:12:17Z"
  conclusion: 成果物カタログの template 25 種を型と照らして直した。25 種とも確定してよいと判断し、確定は indie に伺う。
---

# PJR-JE31 成果物カタログの template 25 種を、確定の前に確かめる

## 1. 概要

使われているが draft のままの dct-*-template を、いまの型と規則に照らして直す。0.23.0 に入れる

## 2. 入力

- 対象は `docs/{ja,en}/specdojo/templates/dct-*-template.*` の draft の 25 種（廃止した cld を除く）
- 英語版の `dct-architecture-template` は、翻訳元のハッシュが古い
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 載せている成果物の種類・`rulebook`・`based_on`・置き場が、いまの rulebook・成果物リファレンス・`template-authoring-standard` と合う。廃止した型を指していない
- 新しい型（契約テスト、`imp-*`、`clis`、`sysd` など）で、載せるべきなのに抜けているものが無い。載せない判断をしたものは理由を書く
- `size` の印と、done_criteria の役割が、成果物の中身と合う
- 日本語版と英語版で、項目の数と ID が同じ
- 見つけた問題を直してある。利用者が既に書いた文書の直しが要る変更（章・列・ID の決まりの変更など）は、直さずに案と影響を対応結果に挙げる
- 対応結果に、対象ごとの「確定してよい / 直しが残る」の判断と根拠、「CHANGELOG に書く事項」がある
- 英語版があるものは中身と翻訳元のハッシュを合わせる
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                         |
| --- | -------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | 25 種を rulebook・成果物リファレンス・規模の表と照合した     |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | 8 種の中身と、`dct-architecture-template` の英訳の版を直した |

## 5. 対応結果

25 種とも、親の検証が通れば確定してよいと判断した。`status` は変えていない（確定は indie が決める）。test・lint・schema の検査は executor では流していない。

### 5.1. 直したこと

- `dct-glossary-template`: 用語集の `path` を `.md` から `.yaml` に直した。`gl-rulebook` の形式とファイル名に合わせた。
- `dct-impact-analysis-template`: `imp-business` の `depends_on` に `prj-scope` を入れた。
- `dct-project-definition-template`: 抜けていた `prj-fact-ledger` を足し、`prj-overview` の `depends_on` に入れた。
- `dct-project-management-template`: 抜けていた `pm-orchestrator-playbook` を足した。
- `dct-data-flow-template`: 抜けていた `cdfd-uc-_TOPIC_` を足した。
- `dct-user-interface-model-template`: 抜けていた `clis-_COMMAND_GROUP_` を足した。
- `dct-system-design-template`: 抜けていた `sysd-_TERM_` と `dss-common` を足した。コーディング規約を載せない理由と足し方をコメントに書いた。
- `dct-migration-planning-template`: 抜けていた `mtp-_REHEARSAL_TARGET_`・`cop-_CUTOVER_TARGET_`・`otp-_OPERATIONS_TARGET_` を足した。`dmd-_TERM_` の説明を、いまの命名の決まりに直した。
- 英語版も同じ中身に直し、`docs/en/translated-from.yaml` のハッシュを合わせた。`dct-architecture-template` は中身が一致していたので、古いハッシュと日付だけを直した。
- `deliverables-reference`（日英）: C4 コンテナ図の推奨ファイル名を、`cnd-rulebook` に合わせて `cnd-<context>` に直した。
- `tests/src/catalog/catalog-sizes.test.ts`: 足した項目を、`full` で入るものと名前の決定待ちのものの期待値に加えた。

足した項目はどれも `min_size` を付けず、`full` だけに入る。変数を他の項目と分けたのは、同じ `--var` の指定で意図しない文書まで増えるのを防ぐため。

### 5.2. 対象ごとの判断

| 対象                                        | 判断         | 根拠                                                          |
| ------------------------------------------- | ------------ | ------------------------------------------------------------- |
| `dct-architecture-template`                 | 確定してよい | 型と一致。英訳の版だけ直した                                  |
| `dct-business-acceptance-criteria-template` | 確定してよい | 型・置き場・規模（medium）と一致。直しなし                    |
| `dct-business-model-bes-template`           | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-business-model-bps-template`           | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-business-model-br-template`            | 確定してよい | 型・置き場・規模（small）と一致。直しなし                     |
| `dct-data-flow-template`                    | 確定してよい | ユースケース別の図を足した                                    |
| `dct-data-model-bdd-template`               | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-data-model-ccd-template`               | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-data-model-cdsd-template`              | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-data-model-cdt-template`               | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-data-model-sld-template`               | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-data-model-stsd-template`              | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-external-interface-specs-template`     | 確定してよい | 型・置き場・規模（large）と一致。直しなし                     |
| `dct-glossary-template`                     | 確定してよい | 拡張子を型に合わせた                                          |
| `dct-impact-analysis-template`              | 確定してよい | 廃止した `imp-test` を指さない。`imp-business` の依存を直した |
| `dct-migration-planning-template`           | 確定してよい | 対象別の計画を足し、命名の説明を直した                        |
| `dct-non-functional-requirements-template`  | 確定してよい | 型・置き場・規模（medium）と一致。直しなし                    |
| `dct-operations-template`                   | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-project-definition-template`           | 確定してよい | 事実台帳を足した。規模（small・medium）は表と一致             |
| `dct-project-management-template`           | 確定してよい | 運用メモを足した。登録簿の規模（small）は表と一致             |
| `dct-system-acceptance-criteria-template`   | 確定してよい | 型・置き場と一致。直しなし                                    |
| `dct-system-design-template`                | 確定してよい | 個別の設計とデザインを足した                                  |
| `dct-system-functions-template`             | 確定してよい | 型・置き場・規模（small・medium）と一致。直しなし             |
| `dct-test-specs-template`                   | 確定してよい | 契約テストの型（large）を載せ、廃止した工程別テストを指さない |
| `dct-user-interface-model-template`         | 確定してよい | コマンドの画面仕様を足した。規模（medium）は表と一致          |

全対象に共通して、次を確かめた。

- 参照する rulebook は実在し、廃止したものを指していない。
- 規模の印は `dct-index-rulebook` の表と合う。
- 日英で、項目・ID・役割・置き場などの行数が同じ。

### 5.3. 載せない判断と理由

- コーディング規約（`cdr`）: `local_id` が言語名で始まり、schema がプレースホルダで始まる値を受け付けない。言語が決まってから足す。
- レビュー観点（`pm-review-viewpoints`）: rulebook が無く、同梱の観点との差分があるときだけ作る。
- `dct-index` と `dct-plan-*`: 計画のコマンドが作る。
- 記法の rulebook（Mermaid・D2）: 成果物ではなく書き方の部品。
- 実行記録（`execution/`）: runner が管理する。
- 現状定義: 成果物リファレンスが、固定の template を提供しないとしている。
- 廃止した型: 工程別テスト、`imp-test`、`trc-requirements-to-tests`、`dec`、`tml`、`ntp`、`cstd`、`cld` など。
- `imp-change-request` は載せているが、領域ごとに型が変わり 1 つに決まらないため、`rulebook` を書いていない。

### 5.4. 利用者の文書への影響と案

- 作成済みのカタログは変わらない。用語集を `gl-*.md` としたカタログは、`path` を `.yaml` に直すとよい。
- 新しく `--size full` で作ると、`prj-fact-ledger`・`pm-orchestrator-playbook`・`dss-common` が増える。不要なら外す。
- 案: `cdr` を雛形に載せるなら、カタログの schema で `local_id` がプレースホルダで始まることを許す。検査が緩むため、今回は直していない。

### 5.5. CHANGELOG に書く事項

- 追加: 成果物カタログの雛形に、事実台帳、オーケストレーターの運用メモ、ユースケース別の概念データフロー図、コマンドの画面仕様、個別のシステム設計、共通のデザイン、対象別の移行テスト計画・切替計画・運用移行計画を足した（`full` だけ）。
- 修正: 用語集の雛形の `path` を `.yaml` に直した。前の雛形で作ったカタログは手で直す。
- 修正: 影響分析の雛形で、`imp-business` が `prj-scope` に依存するようにした。
- 修正: 成果物リファレンスの C4 コンテナ図の推奨ファイル名を `cnd-<context>` に直した。

### 5.6. 残課題

- `docs/ja/specdojo/standards/test-document-scope-standard.md` に、用語集の論理名キーで命名する古い説明が残る。対象外のため直していない。

## 6. 関連ドキュメント

- [[specdojo:dct-rulebook|成果物カタログの作成ルール]]
- [[specdojo:dct-index-rulebook|成果物カタログの索引の作成ルール]]
- [[specdojo:deliverables-reference|成果物リファレンス]]
- [[specdojo:template-authoring-standard|テンプレート作成標準]]
