---
specdojo:
  id: prj-0001:xer-pjr-1j4s-20261228t005200z-4f22d901
  type: exec-result
  task_id: PJR-1J4S
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1J4S/20261228T005200Z-4f22d901/plan.md
  started_at: "2026-12-28T00:52:12.329Z"
  completed_at: "2026-12-28T01:03:13.880Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象の型 8 種（rulebook 8・template 1・sample 16、recipe は無し）を全文読み、型ごとの判定・型の要点・直すことの一覧・indie が決めることを個票の対応結果に記入した。判定は、確定してよい 3（opd-index・opd・opr-index）、直してから確定 1（opr）、indie が決める 4（cop-index・cop・otp-index・otp）。採点の fail（37 点）と needs-work（92 点）は、非推奨にして trash へ移した旧 sample（opd-sample・opr-sample）の古い採点結果で、今の型の 25 ファイルはすべて pass である。変更したのは個票 1 ファイルだけで、型のファイル・採点結果・`status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: 確定してよい = `opd-index`・`opd`・`opr-index`。直してから確定 = `opr`。indie が決める = `cop-index`・`cop`・`otp-index`・`otp`。詳細は個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-1j4s-kata-confirm-review-operations.md` の対応結果にある。
- 確定の前に直すこと（`opr`）: `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md` の 23・27・38〜40・64・93〜97・157 行と `cli:docs/ja/specdojo/templates/opr-template.md` の 20・97 行で、対象を `opr-&lt;term&gt;` だけにし、`opr-index` の記述基準は `opr-index-rulebook.md` を正本とすると書く（`opd-rulebook.md` の 24 行と同じ形）。今は 2 つの rulebook がどちらも `opr-index` を対象とし、成果物の `rulebook` の宣言と見出しが食い違う。あわせて `opr-rulebook.md` の 65〜67 行のファイル名の決まりを、`opr-index-rulebook.md` の 40 行（ID のローカル部と同名を推奨）にそろえる。英語版も合わせる。
- indie が決めること 1: 入口の型と分冊の型で章の見出しをそろえるか。`cop-index-rulebook.md` の 62・66・67 行と `cop-rulebook.md` の 60・64・65 行で 3 つの見出しの表記が違い、`otp-index-rulebook.md` の 78 行は「関連ドキュメント（必須）」、`otp-rulebook.md` の 63 行は「関連ドキュメント」である。お勧めは、`cop-index` を `cop` の表記に、`otp-index` を「関連ドキュメント」にそろえ、`opr` は変えない案。必須の章の名前は確定の後に変えると利用者の成果物の見出しが合わなくなる。
- indie が決めること 2: `opr-rulebook.md` は recipe の宣言が無く、`cop-rulebook.md` と `otp-rulebook.md` は recipe と template の宣言が無い。型の決まりでは省略は「必要だが未整備」を表す。お勧めは `not-needed` と宣言する案。
- 確定の後でよい直し: `opd-rulebook.md` の 36 行（`opr-index` の記述基準の正本を 2 つにする）、`cop-index-sample.md` の 45・55・143 行（`cop-sample.md` と実施者・分冊の記述をそろえる）、`otp-rulebook.md` の 63 行（分冊が無い場合の書き方の句を削る）、`opr` の分冊の sample 7 件の「移行・切替の計画は初期リリースで扱わない」の行（同じ題材に `mip-index`・`cop`・`otp` の sample がある）。
- 採点の fail と needs-work の原因と直し方の案: project の採点結果 `specdojo.opd-sample.yaml`・`specdojo.opr-sample.yaml` は、非推奨にして `cli:docs/ja/specdojo/trash/` へ移した旧 sample の古い結果である。project の `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml` の 739 行（`opd-sample`）と 782 行（`opr-sample`）にも旧 sample が残り、`specdojo catalog validate` が `opr-sample` の文書が見つからないと警告する。案: カタログの 2 件と採点結果 2 ファイルを削り、trash の 2 ファイルも削除する。本項目では行っていない。
- 見出しや宣言を直した型は採点結果の `content_hash` が変わるため、確定の前に変えたファイルだけ採点し直すかを決める必要がある。
- 個票の作業内容の表は、雛形の行（再現・テストの追加）が調査の作業に合わないため、実際に行った 4 つの作業に置き換え、すべて `done` にした。
- cli の作業ツリーの状態を見るコマンドは承認待ちで実行できなかった。cli に対しては読み取りだけを行い、ファイルは変えていない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1J4S` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-1J4S` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-operations` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:03:41.610Z |
| `prj-0001:PJR-1J4S` | `vscode`   | `develop`           | `feature/kata-confirm-review-operations` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:03:41.610Z |

<!-- markdownlint-enable MD013 -->
