---
specdojo:
  id: prj-0001:pjr-m6vj-test-docs-cbt-stage1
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
  registered_at: "2026-12-15T10:03:32Z"
  completed_at: "2026-12-15T15:51:06Z"
  conclusion: test-docs の CBT 向けの入力の形と読み手（段 1）を実装し、cli の develop へ取り込んだ（未リリース）。レポートの出力は段 5 まで作らない
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-HGPJ
---

# PJR-M6VJ test-docs の CBT 向けの派生レポートの段 1（入力の形と読み手）を実装する

## 1. 概要

PJR-6FRM の設計の段 1。新しい設定と旧形式の区別、契約一覧・道筋の表の読み取り、収集一覧と実行の記録の schema を test-docs に実装する

## 2. 入力

- 2026-12-15、indie が PJR-6FRM の D1〜D7 を推奨どおり承認: D1 段 5 の版で非推奨の案内を出し 2 つ以上後のマイナー版で外す・手動ケースは自動で消さない、D2 test-docs collect と stamp を足す、D3 初めは JUnit XML だけで retry 0、D4 cbt-smoke の置き場に最上位の describe 名を必須、D5 通常は CI の既定・リリースの run だけ配置の記録と同じ場所に残す、D6 夜間などは commit ごとのレポートに混ぜない、D7 検査不能は終了コード 2

## 3. 完了条件

- PJR-6FRM の設計（個票の対応結果）の「実装の段」の段 1（入力の形と読み手）を cli の `src/test-docs/` に実装している: 設定の `kind` の振り分け（旧形式と CBT 向けを明示的に区別し、既存の設定を新しい意味で解釈しない）、新しい設定、契約一覧（cbt-contracts）と道筋の表（cbt-smoke）の読み取り、収集一覧と実行の記録の schema、共通部品の切り出し。
- 受入: `cbt-contracts-sample`・`cbt-smoke-sample` の全行を読める。誤った設定と表は、直す場所を示して止まる。旧形式の既存テスト（`tests/src/test-docs/`）が期待値を変えずに通る。設計の受入の例 E2・E9 をテストにしている。
- 検査不能は終了コード 2 とし、旧形式は今の 1 のままにする（D7）。
- PJR-6RTB・PJR-HGPJ で CBT の型に足した要求の母集団（K-08）・人が行うテストの記録（K-01）・照合の外の置き場（K-07）を、設定と schema で表せる形にしている。表せないものは対応結果に書く。
- 新しい形はコマンドリファレンスにまだ載せない（段 5 で載せる）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                 |
| --- | ---------------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 設定の `kind` の振り分けと、新しい設定の読み手を作る | DEV  | done | `config-kind.ts`、`cbt/config.ts`                    |
| 2   | 契約一覧・母集団・道筋の表の読み手を作る             | DEV  | done | `cbt/contracts.ts`、`cbt/smoke.ts`                   |
| 3   | 収集一覧と実行の記録の schema と読み手を作る         | DEV  | done | `test-inventory.schema.yaml`、`test-run.schema.yaml` |
| 4   | 旧形式との共通部品を切り出す                         | DEV  | done | 旧形式の既存テストは変えていない                     |
| 5   | テストを書く（sample の全行、誤りの場所、E2・E9）    | DEV  | done | executor は流していない。合否は親の検証で決まる      |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli にあり、コードは `src/test-docs/`、テストは `tests/src/test-docs/` に置いた。

- 設定: `kind` がなければ旧形式、`kind: cbt-report` と `version: 1` なら CBT 向けとして読む。ほかの `kind`・`version`、`catalogs`・`trace` との混在、未知のキーは、直すキーを示して止める。
- 表: 列を見出しの名前で探し、誤りはファイルと行を示して止める。空行で表から切れた行も、読み飛ばさずに止める。表から分かる `ambiguous-contract`・`undecided-source`・`journey-name-missing` は診断として返す。
- 収集一覧と実行の記録: `docs/specdojo/schemas/v1/` に schema を 2 つ足した。commit は短縮形を認めない。
- 終了コード: CBT 向けの設定の検査不能は 2、旧形式は 1 のまま（D7）。
- 共通部品: 表の H3 と行番号、Playwright の project ごとの結果、JUnit の件数の突き合わせ、短縮 ID の衝突の検査、置き場の一致の判定を切り出した。
- 今の `test-docs generate` は、CBT 向けの設定では入力を読んだ後、レポートをまだ作れないと示して終了コード 2 で止まり、何も書かない。段 5 で出力に置き換える。

### 5.2. CBT の型に足した要求の表し方

| 要求                      | 表し方                                                                                              | 表せないもの                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| K-08 要求の母集団         | 契約一覧の「概要」の表を正本として読む。設定の `requirements` には `population`・`items` を書けない | -                                                                                   |
| K-01 人が行うテストの記録 | 設定の `manual_records`。この下を置き場とする契約の行は、記録のファイル 1 つを指す                  | 対象の版と結果（`合格` など）。型は残す項目だけを決め、機械で読む書式を決めていない |
| K-07 照合の外の置き場     | 設定の `internal_tests`。契約・道筋の置き場と重なれば止める                                         | テストの実装の文書にある同じ置き場の行とは突き合わせない                            |

設計の「`requirements` は旧形式と同じ項目」は、K-08 で正本が表に移ったため、`path`・`id`・`item_pattern` だけに変えた。

### 5.3. 残課題と申し送り

- 段 3: 母集団の表の文書 ID は `specdojo.id` の全体（例: `specdojo:bac-sample`）で持つ。tag の短縮 ID とは、要求文書の `fullId` と `docId` で結ぶ。母集団にも外すにもない項目（検討漏れ）の診断の種別は設計にないため、足すかを決める。
- 段 3: 置き場が入れ子の行（`tests/a/` と `tests/a/b/`）に同じ契約名があるときの `ambiguous-contract` は、テストと結ぶときに判定する。
- 段 4: 実行の記録は schema と読み手だけを作った。`suites` の名前・環境との突き合わせ、導通テストでの `deployed_version` の必須、SHA-256 の確認は段 4 で行う。
- 段 4 の前に決めること: 人が行うテストの記録の結果を読むか。読むなら、`cbt-test-code` の型で「実施ごとの結果」の表の列を決める。決めるまでは、記録のファイルの有無だけを示し、合格に数えない。
- 段 5: コマンドリファレンスと CHANGELOG に載せる。
- 後始末: executor が誤って project の worktree に `tmp/ticket-placeholder.txt`（空行だけ）を作り、削除は権限で止まった。commit には入らない。worktree を片付けるときに消す。

## 6. 関連ドキュメント

- 設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 先行: [[prj-0001:pjr-hgpj-cbt-k08-k04-k07|PJR-HGPJ]]、[[prj-0001:pjr-6rtb-cbt-k01-k02|PJR-6RTB]]
- 読み取る型: [[specdojo:cbt-contracts-rulebook|契約一覧]]、[[specdojo:cbt-smoke-rulebook|導通テスト]]、[[specdojo:cbt-test-code-rulebook|テストの実装]]
