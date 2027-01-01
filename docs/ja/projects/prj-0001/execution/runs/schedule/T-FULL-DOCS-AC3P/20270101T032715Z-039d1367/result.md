---
specdojo:
  id: prj-0001:xer-t-full-docs-ac3p-20270101t032715z-039d1367
  type: exec-result
  task_id: T-FULL-DOCS-AC3P
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-AC3P/20270101T032715Z-039d1367/plan.md
  started_at: "2027-01-01T03:27:30.502Z"
  completed_at: "2027-01-01T03:36:42.749Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:prj-fact-ledger
---

# Edit Result

## 1. 実施内容

- 事実の台帳を更新し、採点指摘への対応と未確認事項を記録した。既存のID・frontmatter・見出しは維持した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/020-project-definition/prj-fact-ledger.md`: 初期公開範囲と第1回 GO / Not GO の判断日を未決事項として追加し、質問の追跡先や `gh` 起動の記述、GO 判定時の例外の扱いを補正した。重複説明を整理し、出どころの明確化、条件の分割、表現の修正を行った。

## 3. 申し送り

- result の「進め方と型の適用」へ記録すること: 対象成果物、プロジェクトコンテキストの prj-overview、指定された rulebook・recipe・sample、共通規約2件を読んだ。rulebook を必須構造・出どころ・未確認事項の扱いの基準、recipe を問いと追跡先の基準に使い、sample は形式のみ参照した。既存の8章構成を維持し、磨き込みの指示に従って template は読んでいない。型間の矛盾による構成変更はない。
- 変更ファイルは docs/ja/projects/prj-0001/020-project-definition/prj-fact-ledger.md のみ。既存ID、frontmatter、status、見出しを維持した。他文書、grade result、result、リポジトリ設定は編集していない。
- F001・F013: 初期公開範囲を M-17、第1回 GO / Not GO の判断日を M-18 として追加した。F-14 の未決事項は M のIDで参照する形にした。範囲・日付は決めていない。M-18 の決める人と期限は参照資料から確定できず、未確認として残した。PO側で担当と期限を確認し、候補の質問を起票すること。
- F002: M-02・M-03 の追跡先を「候補」に変更した。PJR-MJC2 は決める時期の既存決定として章冒頭に残し、未回答の質問の追跡先と区別した。質問の起票は行っていない。
- F003・F005: M-12 は plan に展開された指摘に基づき、cxd-specdojo と実装が起動する側、ifx-cmd-github-cli と ifx-index が起動しない側へ補正した。原典の再確認が必要であることも本文へ明記した。これらの文書と実装は今回の宣言済み参照範囲外であり、現行内容や実装へ合わせる承認根拠は確認していない。対象文書・実装を参照範囲へ追加した後、ARC が確認すること。
- F004: F-45 の未達時の扱いを、plan が示す「是正または期限付き例外を記録し、PO が判断する」に補正した。S-02 の成功基準・PM計画は宣言済み参照範囲外なので再読していない。例外の対象・条件・期限は具体化しておらず、原典との照合を次の確認へ残す。
- F006・F007・F008・F013: F-19 の認証説明を削除して F-12 に集約し、F-17 の文書間不一致の説明を M-12 参照へ置換した。F-14 の成功基準の数値再掲は S-02 参照に、F-35 の公開済み版の扱いは F-47 参照に置換した。F-13 の用語説明は S-01 参照とし、M-01・M-04〜M-07・M-09・M-10 の問いは選択肢・推奨理由を保持して圧縮した。F008 の sample 比1.5倍以内の達成は確認しておらず、部分対応として扱うこと。
- F009・F010 は根拠不足で未解消。S-14 の文書別の該当章と事実の対応を M-19 に追加し、S-14 に未確認の印を付けた。cdfd-overview、stsd-register-entry、stsd-task-execution、stsd-deliverable、stsd-routine-run、stsd-job-run、br-execution-result-judgment、specdojo:exec-operation-guide、prj-0001:pm-comprehension-debt-trial-plan は今回の宣言済み参照範囲外のため読んでいない。これらを参照範囲に追加し、章と対応を実際に確認した後、既存IDを保持して文書別の出どころIDを追加し、各事実から結ぶこと。章名や対応は推測で補わなかった。
- F011: 出どころ冒頭で、S-09 の docs/ja/specdojo/defaults/pm-review-viewpoints.yaml も specdojo-cli に属することを明記した。根拠は plan に示された所在の指摘であり、当該実装ファイルを追加参照してはいない。F012: F-04 は既存の F-03 の作業範囲と型の不備の扱い、F-05 は参照済み prj-overview の協働支援と人間の判断責任を理由として補った。
- F014: F-47 は起点と4条件を分け、手動起動時のタグ照合の例外を例外欄へ移した。条件と公開済み版の扱いは保持した。F015: 名簿の人数の表現を「2件」から「2人」へ修正した。
- カタログ検証は終了コード0。変更範囲外の未作成文書の参照と廃止文書への参照について警告が出た。親 runner に指定された検証コマンドは実行していない。
- 型の気づき: なし。

## 4. 進め方と型の適用

宣言済みの参照範囲と plan に展開された指摘を根拠に、事実の台帳の該当箇所を更新した。S-14 の章と事実の対応は根拠資料が範囲外のため未確認として M-19 に残した。`gh` 起動と GO 判定の補正も原典との照合を要する。結果の詳細な申し送りと型の気づきは executor evidence に記録されている。
