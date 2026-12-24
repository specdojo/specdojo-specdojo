---
specdojo:
  id: prj-0001:pjr-62w3-catalog-large-types
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:19:18Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T00:07:04Z"
  conclusion: 規模 large に契約一覧を足し、非推奨の型と移行用の型を full だけに移した
  derived_from:
    - PJR-AMVC
---

# PJR-62W3 カタログの規模 large から非推奨の型と移行用の型を外す

## 1. 概要

large の atc-index を後継の cbt-contracts に替え、dmd-index と mip-index を外す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が決めた。

- 規模 `large` に入る型が、`medium` の組に `sysd-index`・`ifx-index`・`cbt-policy`・`cbt-contracts`・`trc-requirements-to-specs` を足したものになる。`atc-index`・`dmd-index`・`mip-index` は `large` に入らず、`full` には残る。
- `cbt-contracts` をカタログの雛形に載せる場所と `depends_on` を rulebook に合わせて決め、理由を書く。`cbt-policy` に依存するなら、その順にする。
- 日本語版 `cli:docs/ja/specdojo/templates/dct-*-template.yaml` と英語版 `cli:docs/en/specdojo/templates/dct-*-template.yaml` の両方を直し、規模ごとの一覧を固定したテストを合わせる。作ったカタログが `catalog validate` を通る。
- 規模の説明の表（`cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`）と英語版を合わせる。移行があるときは移行計画とデータ移行設計を足す、と広げる目安に書く。
- コマンドの説明と画面の `small|medium|large` に `full` を足す。
- `CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せる。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                                               |
| --- | -------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------- |
| 1   | 日英の雛形の `min_size` を直し、`large` の組を入れ替える | DEV  | done | `cbt-contracts` を足し、`atc-index`・`dmd-index`・`mip-index` を `full` だけにした |
| 2   | 規模ごとの一覧を固定したテストを合わせる                 | DEV  | done | 実行は親の検証（`cli:test-unit` など）に任せる                                     |
| 3   | 規模の説明の表を日英で合わせる                           | DEV  | done | 英語版の `source_hash` も更新した                                                  |
| 4   | コマンドの説明と画面の規模に `full` を足す               | DEV  | done | `init --catalog` の説明と、カタログ作成の plan の文                                |

## 5. 対応結果

### 5.1. 実施内容

- 規模 `large` で加わる型を `sysd-index`・`ifx-index`・`cbt-policy`・`cbt-contracts`・`trc-requirements-to-specs` にした。`atc-index`・`dmd-index`・`mip-index` は `full` だけに残る。
- `cbt-contracts` は、テストの雛形（`dct-test-specs-template.yaml`）の「テスト（Contract-Based Testing）」の群で `cbt-policy` の次に置き、`depends_on` を `cbt-policy` とした。場所と依存は既存の宣言のままで、`min_size: large` を足した。理由は、rulebook が契約一覧をテスト方針に基づく文書とし、契約の分け方と段をテスト方針に従って書くと定めているため。
- `full` に残る `atc-index` の `depends_on` は `cbt-policy` のままとした。前提の `tsp-index` も非推奨で、雛形に載せていないため。
- 広げる目安に、移行があるときは移行計画とデータ移行設計を足す、と書いた。
- `init --catalog` の説明は、規模の定義（`PROJECT_SIZES`）から組み立てる形にした。

### 5.2. 変更ファイル

- `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`、`cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`
- `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`、`cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`
- `cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`、`cli:docs/en/specdojo/rulebooks/dct-index-rulebook.md`
- `cli:src/commands/init.ts`、`cli:src/shared/messages/ja.ts`、`cli:src/shared/messages/en.ts`
- `cli:tests/src/catalog/catalog-sizes.test.ts`

### 5.3. CHANGELOG に書く事項

- 変更: 成果物カタログの規模 `large` に契約一覧（`cbt-contracts`）を足し、非推奨の `atc-index` と、移行用の `mip-index`・`dmd-index` を外した。3 つは `full` に残る。移行があるときは `mip-index` と `dmd-index` を個別に足す（PJR-62W3）。
- 移行の注意: `large` で作ったカタログは自動では変わらない。`catalog scaffold --force` は、外した文書が消えるファイルを書き直さずエラーにする。
- 修正: `init --catalog` の説明と、カタログ作成の plan が示す規模に `full` を足した（PJR-62W3）。

### 5.4. 残課題

- 単体テスト（規模ごとの `catalog validate` を含む）・型検査・lint は executor では流していない。親の検証で確かめる。
- 一時ファイル `tmp/edit62w3.py`（project の worktree、commit の対象外）は、削除が許可されず残っている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-amvc-catalog-size-kata-presets|PJR-AMVC]]: 規模ごとの型の組を決めた項目
- [[specdojo:dct-index-rulebook|成果物カタログ（インデックス）作成ルール]]: 規模の説明の正本
- [[specdojo:cbt-contracts-rulebook|契約一覧（Contract-Based Testing）作成ルール]]: `depends_on` の根拠
