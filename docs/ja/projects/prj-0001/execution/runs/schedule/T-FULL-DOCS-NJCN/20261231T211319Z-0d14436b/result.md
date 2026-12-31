---
specdojo:
  id: prj-0001:xer-t-full-docs-njcn-20261231t211319z-0d14436b
  type: exec-result
  task_id: T-FULL-DOCS-NJCN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-NJCN/20261231T211319Z-0d14436b/plan.md
  started_at: "2026-12-31T21:13:33.651Z"
  completed_at: "2026-12-31T21:29:01.487Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（登録簿ライフサイクル）`bac-register-lifecycle` を新規に下書きした（`status: draft`）。
- 内容は BAC-01〜09（起票、根拠不足、仕分け、対応結果の引き渡し、待機、終了判断、再開、中断実行の再開、監査と ID 復旧）、実装との対応表、未決事項である。
- 受入の試行は未実施で、本書の確定は試行の合格を意味しない。
- runner の検査では、`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` のうち実行対象となったものが成功した。そのほかは変更種別により非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md`: 新規の下書き。起票から対応・終了判断・再開、監査と ID 復旧までの受入シナリオ BAC-01〜09、実装との対応表、未決事項を記述した。`based_on` には `bps-register-required`、`bps-register-response`、`bps-register-resume-audit`、`prj-0001:prj-success-criteria-and-acceptance-criteria` を指定した。

## 3. 申し送り

- 対象成果物の frontmatter の `status` は `draft` であり、`ready` への昇格は人が行う。
- 未決: 承認・証跡・理由を CLI で強制するか（`stsd-register-entry` の `M-01`）。方針の判断者は未定で、PM が登録簿へ起票して定める。登録簿は未起票。
- 未決: ID が重複したときにどちらを移すか（`bps-register-resume-audit` の `U-01`）。
- 受入の試行は未実施。実装との対応表はテストを実行せず、記述とテスト名を読んで照合したもの。BAC-02 の保存・共有失敗の全経路と、BAC-03 の AI Agent の案の拒否は未照合。
- 型の気づき: `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-template`。カタログの `done_criteria` は「システム実装が受入条件を満たせる設計になっていること」を求めるが、型には実装との対応を書く場所と書き方が無い。先行の `bac-task-completion` に倣って「実装との対応」の小節を足した。直し方の案は、任意の章として対応表（シナリオ ID、主な実装、照合の結果、照合日）を rulebook と template に定めるか、この観点を設計の review に移すこと。
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の成果物は変更していない（変更は `cli` リポジトリの product 文書 1 件のみ））

## 4. 進め方と型の適用

任された範囲は、`depends_on` の BPS 3 本と成功基準の AC-01・AC-02・AC-04 に基づく下書きである。外部調査と提案値の選定はしていない。参照した型は bac の rulebook・recipe・sample・template である。状態と遷移は `stsd-register-entry`、現在動作は `cli` の `src/register/`・`src/exec/` とテスト名で照合した。テストは実行していない。本文へ反映する `_CONTEXT_` の指示は無かった。未決事項は、承認・証跡・理由を CLI で強制するか（`stsd-register-entry` の `M-01`）と、ID が重複したときにどちらを移すか（`bps-register-resume-audit` の `U-01`）である。型には実装との対応を書く場所が無かったため、先行の `bac-task-completion` に倣って「実装との対応」の小節を追加した。
