---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-g047-20261217t043454z-a5af6563
  type: exec-result
  task_id: T-DOC-GRADE-1216-G047
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-G047/20261217T043454Z-a5af6563/plan.md
  started_at: "2026-12-17T04:35:06.613Z"
  completed_at: "2026-12-17T10:38:08.978Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-worktree-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果サイドカーは `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.exec-worktree-guide.yaml` です。 評価対象 `cli:docs/ja/specdojo/guides/exec-worktree-guide.md` について、次のコマンドを実行しました。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/exec-worktree-guide.md --changed-only`: 開始時と判断の前の 2 回とも出力なし - 同じ指定の `--dependency-changed`: 開始時と判断の前の 2 回とも出力なし - 同じ指定の `--incomplete`: 開始時の 1 回で出力なし 対象文書の sha256 はサイドカーの `content_hash` と一致し、評価結果は最新です。 grade の `verdict` は `pass`、`score` は 90 です。finding は blocker 0、major 0、minor 12、note 0 です。`done_criteria` は 4 件中 2 件が充足し、DC-002 と DC-004 が未充足です。 plan の「評価結果」章は再開前の内容（`needs-work`、82）のため判定に使わず、再開の前に runner が確認した評価結果を使いました。

## 2. 判断根拠

- 完了条件 4 件のうち DC-002（実装・schema・ほかの正本との一致）と DC-004（同じ説明を 2 か所に持たない）が、最新の grade で未充足と判定されています。
- 直す前の版（`node_modules/specdojo` にある同じ文書で、sha256 が旧サイドカーの `content_hash` と一致するもの）と今の版を比較しました。旧 major の F001・F010・F011 は解消しています。ベースブランチの取り込みは Git の手順と `specdojo build` になり、`npm run worktree:sync`、`SPECDOJO_WORKTREE_BASE_BRANCH`、本体の再生成コマンドは本体の開発向けに分けられ、branch-workflow-guide と一致します。
- 旧 minor のうち F002・F004〜F006・F008・F009・F012〜F017・F019・F020 の反映を差分で確かめました。旧 F018 は一部が残り（現 F011）、旧 F007 は小見出しの分割だけで移設していません（現 F005）。旧 F003 が指摘した schedule-operation-guide との食い違いは解消しています。
- 直した記述のうち、`agent`・`commit` の実行場所の制限、保護設定・Git 状態の変更を検知したときの終了コード 1 と申し送り、既存 worktree の再利用で `npm ci` を実行しないこと（`resumeCheckpoint` のときだけ実行）、手動の merge が commit を畳まず task の状態を変えないこと、記帳の競合を exec branch 側で解決する処理が手動と自動の両方にあることは、実装を読んで一致を確かめました。
- 参照に置き換えた許可リストと再開条件は、exec-config-guide の「commit 対象の許可リスト」と exec-operation-guide の「blockedタスクの復帰」「register実行の再開」に同じ情報があります。`worktree:sync` のオプション表は `--help` の参照になりました。
- 既存の決まりの意味を意図して変えた箇所は見つかりません。ただし、標準手順に加わった「`complete` が書いたイベントは、実行した人が commit します」には適用条件がなく、同期を使う project の正本と食い違います（F008）。
- 文書の ID と `status` は変わらず、既存の見出し名も変わっていません（merge の下に小見出し 3 件、詳細の章に 1 節を追加）。前の段の変更は対象文書 1 件だけで、適用された検査はすべて成功しています。この review の runner 検査も適用分はすべて成功し、成果物は変更していません。
- DC-002 の未充足に関わる指摘は F001・F007・F008・F009 です。F009 は grade の DC-002 の説明に名指しがありませんが、同じ観点 `vp-qe-omissions-consistency` の指摘として含めました。F001・F008 は register-operation-guide の「操作ごとの記帳先とロック」「日々の取り込みと更新」との食い違いを確かめ、F009 は `partitionCommitTargets` と `assertCommitScope` を読んで、対象 run 以外の記録が停止の対象になることを確かめました。
- DC-004 の未充足に関わる指摘は F002・F004・F007 です。F003 も同じ簡潔さの指摘です。
- 指摘の分類は、直し漏れが F001・F002・F003・F004・F006・F007・F008・F009・F010・F011・F012、判断が要るものが F005、誤検出はありません。
- 確認できなかった範囲: cli リポジトリの Git 履歴と作業ツリーの状態は確認していません（`git -C` に承認が必要だったため、変更範囲は前の段の evidence と版の比較で確かめました）。install 失敗後の撤去とやり直し、競合解消などの手順は実行せず、コードの読み取りまでです。前の段で prettier の後に 1 文を追記した版の、prettier の再確認もしていません。いずれも verdict には影響しません。
- 参照範囲は、フェーズ説明の「実装・正本と合うこと」に従い、cli の実装と関係する guide まで読み取り専用で広げました。

## 3. 未充足事項・改善指示

- 直し漏れ（F001・F007・F008、DC-002。完了を妨げる）: 標準手順の「`complete` が書いたイベントは、実行した人が commit します」と、「complete / blockの記録」の同じ決まりに、専用ブランチへの同期を使わない project に限ると明記してください。同期を使う project ではコマンドが exec-events のブランチへ commit・push するため、[[specdojo:register-operation-guide]] の「操作ごとの記帳先とロック」を参照させてください。
- 直し漏れ（F009、DC-002。完了を妨げる）: commit の除外表で、除外するだけの項目と、残っていると agent の実行の commit と統合が止まる項目（対象 run 以外の `execution/runs/`）を区別してください。この表は exec-config-guide が除外の一覧の正本として参照しています。
- 直し漏れ（F002・F007、DC-004。完了を妨げる）: plan・result・claim event の複製を merge の直前に解放する説明は、prepare か merge の節の一方に残し、他方は参照にしてください。
- 直し漏れ（F004・F007、DC-004。完了を妨げる）: 既存の task worktree を再利用するときの動作（生成物は作り直し、`npm ci` は実行しない）を、prepare の節の一か所にまとめてください。
- 直し漏れ（F003）: 同期を有効にしたときの統合先の commit 件数の説明は、参照先に同じ情報があることを先に確かめたうえで、必要な一文と [[specdojo:command-reference]] への参照に縮めてください。
- 直し漏れ（F006）: remove の節に、commit 対象の未 commit 変更が残る場合と exec branch が現在の HEAD に未統合の場合は拒否すること、`--force` はこの検査を飛ばして未統合でも worktree を撤去することを加えてください。実装 `removeWorktree` でも同じ動作を確かめています。
- 直し漏れ（F012）: `specdojo build` の失敗と、checkpoint commit の hook の失敗からの復旧手順を加えてください。再実行しても既存の worktree を再利用するだけで、checkpoint commit は作られません。
- 直し漏れ（F010）: prepare の節の一段落を、準備時の停止条件と merge 時の動作に分けてください。F002 の一本化と合わせて直すと効率的です。
- 直し漏れ（F011）: 除外表の「root 側」「root と worktree の双方」と、自動実行の merge の「root の `wait` commit」を、定義済みの「統合先の作業ツリー」に揃えてください。
- 判断が要る（F005）: register 項目の競合解決と `waiting` 後の同期の説明の置き場所を決めてください。選択肢は、本書の「自動実行の merge」に残すか、[[specdojo:exec-operation-guide]] へ移して本書は参照だけにするかです。移設はほかの文書の本文を変えるため、別の作業として決めてください。
- 実装の改善候補（前の段からの継続）: `exec worktree prepare` が途中で失敗した後の再実行では、`npm ci` と checkpoint commit が行われません。対応は `src/exec/worktree-ops-lifecycle.ts` の `resumeCheckpoint` の扱いに関わります。
- 対象外の文書の追従候補: `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md` は、`exec worktree agent` が終了コードを「そのまま返す」と書いています。実装と今の対象文書では、保護設定・Git 状態の変更を検知すると終了コード 1 になります。
- 直した後は再採点し、DC-002 と DC-004 の充足を grade で確かめてから完了を判断してください。

## 4. approach に応じた確認

fully-guided のタスクです。rulebook・recipe・sample は `_MISSING_` で、guide-authoring-standard と既存の章構成を基準にしたことが前の段の result に記録されています。求められた磨き込みは行われ、以前の major はすべて直っています。ただし、最新の grade で DC-002 と DC-004 が未充足のため、完了条件は満たしていません。

## 5. decision

- verdict: incomplete
