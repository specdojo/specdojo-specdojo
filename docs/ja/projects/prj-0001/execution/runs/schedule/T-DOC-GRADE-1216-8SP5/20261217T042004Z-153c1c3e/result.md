---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-8sp5-20261217t042004z-153c1c3e
  type: exec-result
  task_id: T-DOC-GRADE-1216-8SP5
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-8SP5/20261217T042004Z-153c1c3e/plan.md
  started_at: "2026-12-17T04:20:21.792Z"
  completed_at: "2026-12-17T12:25:01.742Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/command-reference.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。`cli:docs/ja/specdojo/references/command-reference.md` を対象に、次の 3 コマンドを最初と verdict の直前の 2 回実行し、どれも出力は空でした。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/references/command-reference.md --changed-only` - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/references/command-reference.md --dependency-changed` - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/references/command-reference.md --incomplete` 対象文書の sha256（`c9d594c891863f342232b20508596411077b4aa94e4627b541f634989440c894`）はサイドカーの `content_hash` と一致し、review 中の変更はありません。 grade の結果（`graded_at` 2026-12-17T10:01:12.986Z）は、`verdict` が `needs-work`、`score` が 82、finding が blocker 0 件、major 4 件、minor 15 件、note 0 件です。

## 2. 判断根拠

- 完了条件 4 件のうち、充足と判断したのは DC-003 だけで、DC-001・DC-002・DC-004 は未充足です。DC-001 には finding の F005 と F018、DC-004 には F004 と F005 が関わります。
- DC-002（実装・schema・ほかの正本との一致）は満たしていません。F002 の `commit_type`・`commit_scope` を exec に反映しないとする記述は、`src/exec/product-branches.ts` と `src/exec/register-product-message.ts` が値を反映する実装と逆です。F010 の `link`・`estimate`・`note` と `migrate` は削除済みで、`src/exec/commands.ts` と `CHANGELOG.md` の 0.10.0 の記述で確認しました。
- 前の段 `T-DOC-GRADE-1216-72HN` は指摘 21 件中 20 件を直しています。抜き取りで確かめた箇所（doctor の agy、devcontainer の antigravity、`orch:agy`・`orch:copilot`、`--sync routine`、difficulty の routing）は実装と一致し、読んだ差分の範囲で決まりの意味の変更は見当たりません。
- 情報の欠けが 1 点あります。通常の `--commit` の同期が拒まれたときの再 push の上限（最大 3 回）が本書から外れ、参照先の `register-operation-guide` の「専用ブランチへの同期」にも回数の記述がありません。
- 直し残しの指摘の分類は次のとおりです。直し漏れは F001・F002・F004・F005・F006・F008〜F018、判断が要るものは F007（文書の分割・移設）と F003（`exec-operation-guide` の修正）、誤検出は F019 です。
- 対象文書は変更していません。runner の検査は、適用された `lint:md:changed`、`lint:fm:changed`、`validate:schema` が passed で、残りは変更の種類により `not_applicable` でした。
- 確認できなかった範囲があります。cli リポジトリの git 履歴は承認が必要で読めなかったため、直す前の版の代わりに `node_modules` の 0.18.0 の版と比べました。この差分には前の段の報告にない変更も混じり、前の段だけの差分は厳密に切り分けられていません。実装との照合は抜き取りです。verdict は、この範囲に依存しない未充足事項（DC-002 の食い違いなど）に基づきます。

## 3. 未充足事項・改善指示

- 再計画では `cli:docs/ja/specdojo/references/command-reference.md` を修正する段をもう一度置き、その後に再評価してください。
- 直し漏れ（major）の F002 は、`commit_type`・`commit_scope` を「この段階では exec の commit メッセージやブランチ名には反映しません」とする文を削り、`branch_template`・`commit_subject_template` の `{type}`・`{scope}` で使われることを書いてください。
- 直し漏れ（major）の F010・F009 は、状態イベントの `--msg` の表から `link`・`estimate`・`note` を、`register` の `--dry-run` の対象から `migrate` を外してください。
- 評価結果への疑義があります。同じ `content_hash` の 1 回目の採点にあった次の 3 点は 2 回目で消えましたが、本文に残り実装と食い違います。DC-002 の修正対象に含め、再評価で確かめてください。 - job の章の「`--worktree` との併用は未対応です」という記述。`src/exec/run/register-command.ts` と `src/job/definition.ts` は併用を扱います。 - grade の章の「現行の評価対象は Markdown です」と YAML をエラーにする記述。`src/grade/targets.ts` は Markdown と YAML を受け付けます。 - 安定度の表の `night-orchestrator`。実際の入口は `orchestrator night` で、正本の `src/shared/command-stability.ts` とあわせた見直しが必要です。
- 直し漏れ（minor）も直してください。 - F001: JSEY の名と実在の PJR-ID の例 - F004・F005・F006: 重複と設計の経緯 - F008: 本体だけにある routine の説明 - F011: `exec stop` の表にある `grade run` の止め方 - F012・F013: オプションの表の不足 - F014: 0.4.4 の期限の記述 - F015・F016・F017: 段落・表・小見出し - F018: 文体の混在
- 判断が要る F007（`tools/grade/run-per-document.sh` の節）の選択肢は次の 3 つです。 1. 本体開発者向けの文書を新設してカタログに加え、本書はリンクだけにする。 2. 既存の本体開発者向け文書へ移す。 3. 本体開発者向けと明記して残す。
- 判断が要る F003 は、`exec stop --grade` が実装（`src/grade/interruption.ts`）では評価中の agent を中断するのに対し、`exec-operation-guide` の「走っている自動実行を区切りで止める」は評価中の文書を終えてから抜けると書いています。ガイドの修正を別タスクで行うか、次の修正の段の対象に加えてください。
- F019 は誤検出です。本文の目印はすべてインラインコードの中にあります。cli の `src/grade/plan.ts` はコードを除いて数えますが、project の `node_modules/specdojo`（0.18.0）の dist にはその処理がなく、旧い CLI で採点したためとみられます。成果物は直さず、現在の CLI で再評価してください。
- 再 push の上限（最大 3 回）の記述は、本書か `register-operation-guide` のどちらか 1 か所に戻してください。
- 完了条件の詳細 `command-reference-9f7234ff11-done-criteria.yaml` は `graded_at` が 1 回目の採点（2026-12-17T04:20:02.251Z）のままで、DC-002 の理由が最新の finding とそろっていません。再評価の後に更新されるかを確かめてください。

## 4. approach に応じた確認

`fully-guided` の review として、評価結果・前の段の実行記録・実装を照合し、対象文書は変更していません。前の段の磨き込みは指摘 21 件中 20 件について行われていますが、DC-001・DC-002・DC-004 の未充足が残っています。plan では rulebook・recipe・sample がいずれも `_MISSING_` です。照合の限界として、直す前の版との比較は 0.18.0 の版で代用し、実装との照合は抜き取りです。

## 5. decision

- verdict: incomplete
