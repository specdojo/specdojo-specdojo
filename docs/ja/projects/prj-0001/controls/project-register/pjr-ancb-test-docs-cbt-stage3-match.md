---
specdojo:
  id: prj-0001:pjr-ancb-test-docs-cbt-stage3-match
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T13:08:32Z"
  due_on: null
  completed_at: "2026-12-16T14:52:14Z"
  conclusion: テストの一覧を契約一覧・道筋・要求と照合し、診断を返す処理を cli の develop に入れた
  derived_from:
    - PJR-6FRM
  commit_type: feat
  commit_scope: test-docs
---

# PJR-ANCB test-docs の CBT 向けの派生レポートの段 3（照合と診断）を実装する

## 1. 概要

テストの一覧を契約一覧・道筋の表・要求と照合し、対応のない契約やテストを診断として示す

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した

## 3. 完了条件

- PJR-6FRM の設計の段 3（照合と診断）を cli の `src/test-docs/cbt/` に実装している: 収集一覧のテストを、契約一覧・道筋の表・要求（母集団を含む）と照合し、設計の「照合と診断」の種別の診断を返す。
- 設計の診断の表の種別のうち、結果に関わる `duplicate-result`・`uncollected-test` を除く各種別に、当たる例と当たらない例のテストがある。契約と道筋が互いの表に影響しないことのテストがある。
- 母集団の表にも、母集団から外す表にもない要求の項目（検討漏れ）を、新しい種別 `requirement-unlisted` として示す。既定では失敗にしない。当たる例と当たらない例のテストがある。
- 置き場が入れ子の行（`tests/a/` と `tests/a/b/`）に同じ契約名があるときは、両方に当たるテストを `ambiguous-contract` とし、推測で片方に結ばない。
- 母集団の表の文書 ID（`specdojo.id` の全体）と、tag の短縮 ID を、要求文書の `fullId` と `docId` で結ぶ。短縮 ID が衝突するときは検査不能とし、別名の付け方を案内する。
- 段・頻度と `suites` を結び、結べない行を `no-suite`、`in_scope: false` の行を「この run の対象外」、`evidence: external` の行を「別の検査」として区別して返す。どれも合格に数えない。
- 設計の受入の例 E1〜E6 をテストにしている。E5 は照合の側（`uncollected-file`）だけを見る。
- 並びを、契約と道筋は文書の順、テストはファイル・行・名前の順に固定する。
- 結果の読み取り・出力・`--fail-on` の引数は段 4・段 5 で作る。`generate` の今の止まり方、コマンドリファレンス、`CHANGELOG.md`、`src/test-docs/command.ts` は変えない。段 2（収集）が同時に進むため、`collect` に関わるファイルを作らない。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ                                                         |
| --- | ------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------ |
| 1   | 完了条件の機能を実装する                          | DEV                | done | `cbt/match.ts`・`cbt/match-context.ts`                       |
| 2   | 完了条件のテストを書く                            | DEV                | done | executor は流していない。合否は親の検証で決まる              |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | done | 実物の入力で確かめ、cli の develop へ取り込んだ（`6d02c8a`） |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli にあり、コードは `src/`、テストは `tests/src/test-docs/cbt/` に置いた。

- `matchCbt`（`cbt/match.ts`）が、収集一覧のテストを契約一覧・道筋の表・要求と照合し、行ごとの対応と診断を返す。ファイルは読まない。
- `loadMatchContext`（`cbt/match-context.ts`）が、照合に要るリポジトリの事実（`test_files` に合うファイル、文書の ID、人が行うテストの記録）を集める。
- 診断の種別に `requirement-unlisted` を足した。既定では失敗にしない。
- 診断の `at.line` は null を取れる。収集一覧にないファイルには行がないため。
- 文書の索引の `extractTopLevelId`（`docs/doc-index.ts`）を公開し、YAML の文書の ID の読取に使った。処理は変えていない。
- テストは種別ごとの例と E1〜E6 に加え、`cbt-contracts-sample` と `cbt-smoke-sample` の全行の照合を置いた。

どのコマンドからもまだ呼んでいない。つなぐのは段 5 で行う。

この run では executor が途中で替わった。後の executor が、前の executor の実装とテストを引き継いで見直し、次を直した。

- YAML の I/F 仕様を正本とする行が、誤って `unknown-source` になっていた。
- `test_files` が `**/*.test.ts` のように広いと、`node_modules` のテストが `uncollected-file` になっていた。
- テストの期待値 3 か所が、診断の並び順と `requirement-untested` の条件に合っていなかった。実装は設計どおりのため、期待値を直した。

### 5.2. 設計に足したこと

| 足したこと                                                                               | 理由                                                                   |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 行の状態 `no_suite`                                                                      | 設計の 4 つの状態では、`suites` に結べない行を表せない                 |
| 合格に数えるかを示す `counted`                                                           | 人が行うテストの記録は、結果の読み方を決めるまで合格に数えない         |
| 記録のファイルがない行は `contract-untested`、どの行も指さない記録は `unlisted-test`     | K-01 の記録を、テストと同じ種別で示す                                  |
| `internal_tests` の下のテストは契約とも道筋とも結ばない。要求 tag は `req-tag-misplaced` | K-07 の置き場は照合の外で、要求 tag はシナリオの契約のテストだけに付く |
| 母集団の表の文書が `requirements` にない、項目が文書にないときは検査不能                 | 母集団が決まらず、要求の診断が正しく出せない                           |
| 契約の側で行に結べなかったテストの要求 tag は、`req-tag-misplaced` にしない              | 段が分からない。`unlisted-test` などで先に示している                   |

### 5.3. 残課題と申し送り

- 確かめること: 正本が未確定で、その文書のファイルもない行は、`undecided-source` と `unknown-source` の両方になり、後者で失敗する。設計の表のとおりだが、`cbt-contracts-sample` の「商品マスタの取得の要求・応答」が当たる。未確定の行を `unknown-source` から除くかを、段 5 の前に決める。
- 段 4: `counted` が真でも、正本が未確定の行を含む。`all_passed` に数えるかは段 4 で決める。
- 段 4: 道筋の行は、頻度のない導通テストの `suites` にだけ結ぶ。道筋の表に頻度の列がないため。
- 段 5: 入れ子の置き場の `ambiguous-contract` では、テストをどちらの行にも結ばない。内側の行にほかのテストがなければ `contract-untested` も出る。

### 5.4. オーケストレーターの確認（2026-12-16）

- 見本の契約一覧・道筋と、cli 自身の実物の一覧（6,971 件）を照合し、一覧にない `describe`、同じ名前のテスト 41 件、収集されていないファイル 2 件を示した。
- 申し送りの判断: 正本が未確定の行は `unknown-source` にせず（段 5 で直す）、`all_passed` にも数えない（段 4）。
- cli の develop へ取り込み（`6d02c8a`）、型検査と関係するテストが通った。

## 6. 関連ドキュメント

- 設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 先行: [[prj-0001:pjr-m6vj-test-docs-cbt-stage1|PJR-M6VJ（段 1）]]、[[prj-0001:pjr-dz5q-test-docs-cbt-stage2-collect|PJR-DZ5Q（段 2）]]
