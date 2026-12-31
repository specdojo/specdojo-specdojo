---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-policy-020-20261231t162001z-b03bd3d0
  type: exec-result
  task_id: T-FULL-DOCS-cbt-policy-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-policy-020/20261231T162001Z-b03bd3d0/plan.md
  started_at: "2026-12-31T16:20:46.069Z"
  completed_at: "2026-12-31T16:38:19.228Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-policy.md
---

# Edit Result

## 1. 実施内容

- テスト方針 `cli:docs/ja/product/080-test-specs/cbt-policy.md` を `draft` として新規に下書きした。
- 契約を 4 階層と、自分・相手 3 者（AI provider CLI・Git CLI・GitHub CLI）で分けた。5 段の関門の条件・道具・頻度、例外の扱い、テストダブルと環境、人が確かめるもの、未決事項を書いた。
- 親 runner が実行した検査のうち、適用対象の Markdown・frontmatter・Mermaid・D2・schema の検査は通った。コードのテストと型検査は、対象となる変更が無いため非適用だった。
- 人の判断が要る提案と未決事項が残る。内容は申し送りに記載した。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: テスト方針を新規に下書きした。契約の分け方、5 段の関門の条件・道具・頻度、例外の扱い、テストダブルと環境、人が確かめるもの、未決事項を記載した。`based_on` は空にし、契約の正本は本文からリンクした。

## 3. 申し送り

- 進め方と型の適用: rulebook の章立てに従い、cbt-policy-template の骨組みで書いた。成果物は未作成で、人が記入した `_CONTEXT_` は無かったため、調査・選定の委任は無いものとして扱った。反映した元の指示は無し。外部の Web 情報は使っていない。任意の章「提出する試験の記録」は、記録を求める相手が確認できないため置いていない。
- 根拠: 受入条件と非機能要件は bac-task-completion・sac-security-safety・nfr-security-safety・nfr-index、I/F 仕様は ifx-index・ifx-cmd-ai-provider-cli・ifx-cmd-git-cli・ifx-cmd-github-cli・ifx-file-agent-evidence。段・道具・頻度は cli の package.json・vitest の設定・.github/workflows（ci・onboarding・publish-specdojo・deploy）・lefthook.yml・tools/release/publish.mjs・tools/run-checks-parallel.mjs、rtn-nightly-integration-tests。人の確認と記録の置き場は skill prj-0001-release、運用メモ、リリースの個票（PJR-HGS7・PJR-24MP・PJR-AC8A）、PJR-S3VZ。
- 成果物で提案として書いたもの（人の確認が要る）: (1) 例外を認めるのは、非機能要件の「例外運用」に理由・代替統制・期限・承認者がそろう要件だけとする案（本文に `_ASSUMPTION_`。`PO` が決める）。理由は、承認者と代替統制を持つ正本が既にそこにあるため。(2) AI provider CLI の更新の後に `exec smoke` を流す案（本文に `_ASSUMPTION_`。`OPS` が決める）。理由は、opr-agent-cli-update の合格条件が版の表示と起動だけで、報告の形を確かめていないため。(3) 公開の条件に `wait-checks` の実行の記録と SAC の判定の記録を加える案。今の公開の手順は求めていない。(4) 人が確かめるものの役割の割り当て。BAC の試行は PJR-S3VZ、公開後の導入はリリースの個票に根拠があるが、SAC の判定を `QE`、実物の実行を `DEV` とした割り当ては提案である。
- 次の行動（`PO`）: 5 段の関門を公開の条件にし始める版を決める。決まるまで、足りない記録は「未確認」として件数を示す扱いにした。
- 次の行動（`PO`）: 例外 `nfr-sec-ex-001` の期限を日付か版で決める。正本は PJR-MTKX を見て決めるとしており、期限がそろわないため、本書の例外の条件を満たさず `SAC-SEC-04` は不合格のままになる。
- 未決事項（本文の「メモ / 将来課題」に記載）: Git・GitHub の I/F 仕様の未決、未作成の `bac-*`・`sac-*`・`nfr-*`、人が行うテストの記録をファイルに分けるか、JUnit XML を保存するか、`npm run test:agent` と WSL の導入確認の位置づけ、探索的テストの場面・時間・担当。
- ほかの文書の食い違い（本タスクでは直していない）: (1) nfr-index は `sac-*` と `cbt-policy` を未作成と書いているが、sac-security-safety は存在し、cbt-policy も本タスクで作った。(2) ifx-index は「SpecDojo は gh を起動しない」と書き、ifx-cmd-git-cli の注記も同じだが、ifx-cmd-github-cli と `src/git/github-checks.ts` では `guarded-push --wait-checks` と `wait-checks` が gh を起動する。実装と詳細仕様に合わせて前者を直す必要がある。
- 気づき: `tests/repo/vscode-fixture-sync.test.ts` は、VS Code 拡張を別リポジトリに分けた後は常に skip になり、fixture の写しのずれを確かめていない。拡張との契約をどこで確かめるかを、cbt-contracts か cbt-consistency で決める必要がある。
- 気づき: `packages/update` などが使う npm registry は、ifx-index の対象外で I/F 仕様が無い。相手の契約に加えるかを、`ARC` が cbt-contracts の作成時に決める必要がある。
- 型の気づき 1: specdojo:cbt-policy-rulebook の「推奨 Frontmatter 項目」と、prj-0001 の dct-test-specs の cbt-policy の行。rulebook は `based_on` に契約の正本を書くよう勧めるが、カタログの `depends_on` が空のため、共通規約により何も書けない。`based_on` は空にし、正本は本文からリンクした。直し方の案: カタログの行に、契約の正本（bac-task-completion・sac-security-safety・nfr-security-safety・ifx-index）を `depends_on` として足す。雛形 dct-test-specs-template にも、正本を足す案内を書く。
- 型の気づき 2: specdojo:cbt-policy-rulebook の「段と関門」。既に版を公開している製品で、受入条件の一部だけが作成済みのときの扱いが無い。シナリオの段の「対象のシナリオ」をどう数えるか、関門をいつから適用するかを本文の未決事項で補った。直し方の案: 正本が未作成の領域は合格に数えず件数を分けて示すことと、適用を始める版を決めることを、rulebook に 1 項目足す。
- 型の気づき 3: specdojo:cbt-policy-rulebook の「段と関門」の例外の扱い。非機能要件の「例外運用」と、登録簿の `decision` に残す例外の関係が書かれておらず、二重の承認に見える。直し方の案: 非機能要件で承認済みの例外は `decision` から参照するだけでよいかを明記する。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に変更が無い。）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票・plan・result）を変更していない。）

## 4. 進め方と型の適用

rulebook の章立てに従い、`cbt-policy-template` を骨組みにした。人が記入した `_CONTEXT_` は無かったため、調査・選定の委任は無いものとして扱い、本文へ反映した元の指示も無い。外部の Web 情報は使っていない。任意の章「提出する試験の記録」は、記録を求める相手が確認できないため置いていない。 根拠は次のとおり。受入条件と非機能要件は `bac-task-completion`・`sac-security-safety`・`nfr-security-safety`・`nfr-index`。I/F 仕様は `ifx-index`・`ifx-cmd-ai-provider-cli`・`ifx-cmd-git-cli`・`ifx-cmd-github-cli`・`ifx-file-agent-evidence`。段・道具・頻度は cli の `package.json`、vitest の設定、`.github/workflows`、`lefthook.yml`、`tools/release/publish.mjs`、`tools/run-checks-parallel.mjs`、`rtn-nightly-integration-tests`。人の確認と記録の置き場は skill `prj-0001-release`、運用メモ、リリースの個票（PJR-HGS7・PJR-24MP・PJR-AC8A）、PJR-S3VZ。 提案として書いた内容と理由は次のとおりで、いずれも人の確認が要る。(1) 例外は、非機能要件の「例外運用」に理由・代替統制・期限・承認者がそろう要件だけに認める（本文に `_ASSUMPTION_`、決めるのは `PO`）。承認者と代替統制を持つ正本が既にそこにあるためである。(2) AI provider CLI の更新の後に `exec smoke` を流す（本文に `_ASSUMPTION_`、決めるのは `OPS`）。`opr-agent-cli-update` の合格条件は版の表示と起動だけで、報告の形を確かめていないためである。(3) 公開の条件に `wait-checks` の実行の記録と SAC の判定の記録を加える。今の公開の手順は求めていない。(4) 人が確かめるものの役割の割り当て。BAC の試行は PJR-S3VZ、公開後の導入はリリースの個票に根拠がある。SAC の判定を `QE`、実物の実行を `DEV` とした割り当ては提案である。 未決事項は本文の「メモ / 将来課題」にある。Git・GitHub の I/F 仕様の未決、未作成の `bac-*`・`sac-*`・`nfr-*`、人が行うテストの記録をファイルに分けるか、JUnit XML を保存するか、`npm run test:agent` と WSL の導入確認の位置づけ、探索的テストの場面・時間・担当である。
