---
specdojo:
  id: prj-0001:xer-t-full-docs-x23x-20261231t170814z-86747e6e
  type: exec-result
  task_id: T-FULL-DOCS-X23X
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-X23X/20261231T170814Z-86747e6e/plan.md
  started_at: "2026-12-31T17:08:27.152Z"
  completed_at: "2026-12-31T17:39:41.946Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-contracts.md
---

# Edit Result

## 1. 実施内容

- 契約一覧 `cbt-contracts` を `draft` の下書きとして作成した（8 節 95 行）。
- 再開後の今回の作業では、正本の箇所がずれていた「reporter からの再開」の行を直し、`sf-task-execution` の `V-08`・`V-09` の行を足し、行のない `V-*` を未確認としてメモに載せた。
- `tests/` の置き場のファイル名は実在する一覧と照合した。テストは実行しておらず、契約との対応はケース名・テストの中身・設計書から引いた。
- 未確認の契約と足りないテストが残っている。内容と担当は申し送りに示す。
- executor の Prettier と markdownlint の確認、runner の `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` は通過した。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: 契約一覧の下書きを新規に作成した。CLI が守る自分の契約と、AI provider CLI・Git CLI・GitHub CLI が守る相手の契約を、`cbt-policy` の分け方と段に沿って表に並べた。テストコードの置き場は `tests/`、人が行うテストの記録の置き場は仮の `records/manual-tests/` とし、未確認の事項はメモに載せた。

## 3. 申し送り

- 任された範囲と根拠: 契約一覧の新規の下書き。型は `specdojo:cbt-contracts-rulebook`・recipe・sample・template、根拠は `cbt-policy`、`bac-task-completion`、`nfr-security-safety`、`sac-security-safety`、`specdojo:command-reference`、`clis-exec-commands`、`ifx-*`、`sf-task-execution`、`sf-execution-guard`、`stsd-*` と、cli の `tests/` のファイル名・ケース名。外部の情報は使っていない。対象に `_CONTEXT_:` の指示は無い。
- 未実施の確認: `test-docs` の読み取り関数で契約一覧を機械で読む独自のスクリプトは、実行の許可が下りず流していない。plan が求める検査ではなく、`src/test-docs/cbt/contracts.ts` を読んで表の形を目視で照合した。次の行動: DEV か QE が一度流して確かめる。
- 提案（QE が決める）: 人が行うテストの記録の置き場を `records/manual-tests/` の契約ごとのファイルとした。未作成の仮置きで、決まるまでは `cbt-policy` のとおり登録簿の個票に残す。
- 提案（QE が確かめる）: `nfr-sec` の 18 行は、人がリリース前に証拠を見て判定する行とし、自動テストは「実行の守り」などの行に分けた。1 つの要件のテストが複数のファイルに散り、1 行に 1 つの置き場という型の決まりに合わないため。
- 提案（QE が確かめる）: AI provider CLI と GitHub CLI の相手の契約の行は、実物で確かめる人の記録だけを置き場にし、代役のテストは自分の契約の行に置いた。`cbt-policy` は代役のテストも相手の契約の段に数えており、読み方をそろえる必要がある。頻度の「発生時」も提案。
- 未確認の契約（QE）: `sf-task-execution` の `V-01`〜`V-04`・`V-12`・`V-13`・`V-15`・`V-18`〜`V-20` の全条件と、`V-08` の再利用・取り込みの後の再検証、`V-09` の記録の退避は行を置いていない。条件とテストを照合してから足す。
- 未決: `nfr-sec-004` の例外の期限は PO（PJR-MTKX を見て決める）。Git CLI・GitHub CLI の I/F 仕様の上限・認証は ARC が整理し PO が承認。agent の evidence の `OD-01`〜`OD-04` は、正本に決める役割がない。
- 足りないテスト（DEV）: 監視の時間切れの終了コードを照合するテストが見つからない。今の `watch-wait.test.ts` は時間切れの判定だけを見る。
- 隣接文書の更新の提案: `cbt-policy` などに `cbt-contracts` を未作成とする記述が残る（前回の試行では `nfr-security-safety`、`nfr-index`、`sac-security-safety`、`sysd-execution-security` も確認）。今回の対象外のため直していない。
- 隣接文書の食い違い（前回の試行で確認）: `ifx-index` の GitHub の行は `gh` を起動しないと書くが、`ifx-cmd-github-cli` は検査の待ち合わせで `gh` を起動する。どちらに合わせるかの確認が要る。
- 型の気づき 1: 文書 `specdojo:cbt-contracts-rulebook`、箇所「推奨 Frontmatter 項目」。困ったこと: 一覧に載せる正本を `based_on` に書くよう求めるが、カタログの `depends_on` は `cbt-policy` だけで、BAC・NFR・SAC・I/F 仕様を書けない。直し方の案: カタログの雛形で `depends_on` に正本を足すか、本文の参照で足りる場合を rulebook に書く。
- 型の気づき 2: 文書 `specdojo:cbt-contracts-rulebook` と recipe、箇所は検査の母集団の表。困ったこと: SAC が NFR の要件ごとの判定条件を 1 対 1 で持つときの扱いがない。直し方の案: 一方を母集団、他方を外す書き方と理由の例を足す。
- 型の気づき 3: 文書 `specdojo:cbt-contracts-rulebook` と recipe、箇所はテストの置き場の決まり。困ったこと: 既存のリポジトリで 1 つの要件のテストが複数のファイルに散るときの分け方がない。直し方の案: 機構の単位で自分の契約の行に分け、要件の行は証拠をまとめて判定する行にする例を足す。
- 後始末: 前回の試行で作った `cli/tmp/check-cbt-contracts.ts` が残っている。Git の対象外で成果に入らないため、消してよい。
- 適用外の検証: `npm run validate:schema:file`（YAML の成果物を変更していないため。）
- 適用外の検証: `npm run validate:history-links`（plan・result・個票などの履歴蓄積ファイルを変更していないため。）
- 適用外の検証: `npx specdojo catalog validate`（変更は cli の docs/ja/product/ だけで、docs/ja/projects/ の成果物を変更していないため。）

## 4. 進め方と型の適用

任された範囲は、契約一覧の新規の下書きである。型は `specdojo:cbt-contracts-rulebook` と recipe・sample・template を参照した。根拠には `cbt-policy`、`bac-task-completion`、`nfr-security-safety`、`sac-security-safety`、`specdojo:command-reference`、`clis-exec-commands`、`ifx-*`、`sf-task-execution`、`sf-execution-guard`、`stsd-*`、cli の `tests/` のファイル名とケース名を使った。外部の情報は使っていないため、外部出典はない。対象に `_CONTEXT_:` の指示はなく、反映した指示もない。 提案とその理由は次のとおり。(1) 人が行うテストの記録の置き場は `records/manual-tests/` の契約ごとのファイルとした。未作成の仮置きで、決まるまでは `cbt-policy` のとおり登録簿の個票に残す（QE が決める）。(2) `nfr-sec` の 18 行は、人がリリース前に証拠を見て判定する行とし、自動テストは「実行の守り」などの行に分けた。1 つの要件のテストが複数のファイルに散り、1 行に 1 つの置き場という型の決まりに合わないためである（QE が確かめる）。(3) AI provider CLI と GitHub CLI の相手の契約の行は、実物で確かめる人の記録だけを置き場にし、代役のテストは自分の契約の行に置いた。`cbt-policy` は代役のテストも相手の契約の段に数えているため、読み方をそろえる必要がある。頻度の「発生時」も提案である（QE が確かめる）。 未決事項: `nfr-sec-004` の例外の期限は PO が PJR-MTKX を見て決める。Git CLI・GitHub CLI の I/F 仕様の上限・認証は ARC が整理し PO が承認する。agent の evidence の `OD-01`〜`OD-04` は、正本に決める役割がない。
