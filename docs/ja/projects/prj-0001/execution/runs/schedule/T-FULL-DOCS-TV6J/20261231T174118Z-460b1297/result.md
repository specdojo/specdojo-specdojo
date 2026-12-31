---
specdojo:
  id: prj-0001:xer-t-full-docs-tv6j-20261231t174118z-460b1297
  type: exec-result
  task_id: T-FULL-DOCS-TV6J
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-TV6J/20261231T174118Z-460b1297/plan.md
  started_at: "2026-12-31T17:41:32.401Z"
  completed_at: "2026-12-31T23:37:18.928Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-test-code.md
---

# Edit Result

## 1. 実施内容

- `cbt-test-code.md`（テストの実装の決まり）を新規に下書きした。テストの名前と契約の対応、ケースの選び方、代役、相手の契約の記録と実物の突き合わせ、止め方とレポート、人が行うテストの記録を決めた。`status` は `draft` のまま。
- 根拠は実装、CI の設定、`cbt-policy`、`cbt-contracts`、I/F 仕様。現状が決まりを満たさない点と未決事項は、成果物の「メモ / 将来課題」に扱いと担当を付けて残した。
- executor の報告では、前回の試行は利用上限で止まり、成果物の変更はなかった。
- runner が実行した検査のうち、適用されたものはすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-test-code.md`: 新規の下書き。`tests/` のテストコードと、`records/manual-tests/`（仮の置き場）に置く人が行うテストの記録の書き方を定めた。テスト名と契約の対応、ケースの選び方、代役、相手の契約の記録と実物の突き合わせ、状態の指定とレポートの出し方を含む。現状の不足と未決事項は「メモ / 将来課題」に担当を付けて記した。

## 3. 申し送り

- 進め方と型の適用: 新規作成のため template を骨組みにした。人の文脈（`_CONTEXT_`）の記入はなく、写す指示もない。外部の調査はしていない。根拠は vitest の設定 5 本、`tests/`、`ci.yml`・`onboarding.yml`、`src/test-docs/`、導入済みの vitest の JUnit レポーターの実装、`cbt-policy`、`cbt-contracts`、`ifx-cmd-*` の 3 仕様。
- QE の判断: 人が行うテストの記録を `records/manual-tests/` に置く案（`_ASSUMPTION_`）を採るか。採用したら `cbt-policy` と `cbt-contracts` の「メモ / 将来課題」の該当行も直す。決まるまでは登録簿の個票に残す。
- QE・DEV の判断: レポートを JUnit XML にし、照合に experimental の `test-docs` を使う案（`_ASSUMPTION_`）を採るか。採るなら DEV が `ci`・`Onboarding` に JUnit XML の保存と `collect`・`stamp`・`generate` を足し、段ごとの流し分け・設定ファイル・出力先・`.gitignore` を決める。workflow は本タスクで変更していない。
- DEV・QE の次の作業: 契約一覧の行のテストの最上位の `describe` を契約の名詞句に直し、どの行にも当たらないテストを、契約一覧に行を足すか `tests/internal/`（未作成）へ移すかに分ける。
- 見つけた問題（DEV）: `tests/src/exec/event-records.test.ts` と `tests/src/exec/move-events.test.ts` の `prj-0001 exec events` は、このリポジトリに `docs/ja/projects/` の記録がないため `skipIf` で外れ、流れていない。移すか消す。ほかの `skipIf` の多くも、名前に理由がない。
- ARC・PO の判断: Git CLI と AI provider CLI の対応する版の範囲（`command.version_constraint`）が未決。ARC・DEV の次の作業: 相手の契約の記録に、代役の応答を機械で照合できる例がない。形式を決めて足すまで、相手の契約の合格は実物の記録だけで決める。
- 型の気づき 1: `specdojo:cbt-test-code-rulebook` の「人が行うテストの記録」。行ごとに記録のファイルを 1 つ置くとあるが、`cbt-contracts` では AI provider CLI の 5 行と GitHub CLI の 3 行が同じファイルを指し、1 回の実行で複数の契約を確かめる。複数の行が 1 ファイルを共有してよいかが読み取れない。直し方の案: 共有を認め、契約ごとに節を分けると書く。本書はこの案で書いた。
- 型の気づき 2: `specdojo:cbt-test-code-rulebook` の「状態の指定とレポート」。理由と再開の条件を「テスト名か注記」に書くとあるが、vitest の JUnit XML の `&lt;skipped/&gt;` には理由が載らず、`ctx.skip` の注記は残らない。直し方の案: vitest はテスト名に書くと明記し、OS などの環境で外す `skipIf` の書き方と数え方も足す。
- 型の気づき 3: `specdojo:cbt-test-code-rulebook` と `specdojo:cbt-test-code-recipe` に、既に多数のテストがあるリポジトリへ後から当てる手順がない。最上位の `describe` の改名と `tests/internal/` への移動が一度に要り、検査をすぐ失敗にできない。直し方の案: `test-docs generate --fail-on none` で件数を示し、契約一覧の行から移して既定の種別に戻す手順を recipe に足す。

## 4. 進め方と型の適用

`draft` で進めた。新規作成のため template を骨組みにした。人の文脈（`_CONTEXT_`）の記入はなく、本文へ反映して消した指示はない。外部の調査はしていない。根拠は vitest の設定 5 本、`tests/`、`ci.yml`・`onboarding.yml`、`src/test-docs/`、導入済みの vitest の JUnit レポーターの実装、`cbt-policy`、`cbt-contracts`、`ifx-cmd-*` の 3 仕様である。人が行うテストの記録の置き場（`records/manual-tests/`）と、レポートを JUnit XML にして照合に experimental の `test-docs` を使う案は、`_ASSUMPTION_` であり `QE`・`DEV` の判断を待つ。対応する版の範囲、CI の成果物の保存期間、`cbt-smoke` の対応などの未決事項は、担当を付けて成果物に残した。
