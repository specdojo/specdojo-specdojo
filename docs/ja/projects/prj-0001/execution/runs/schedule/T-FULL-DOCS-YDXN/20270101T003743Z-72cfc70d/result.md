---
specdojo:
  id: prj-0001:xer-t-full-docs-ydxn-20270101t003743z-72cfc70d
  type: exec-result
  task_id: T-FULL-DOCS-YDXN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-YDXN/20270101T003743Z-72cfc70d/plan.md
  started_at: "2027-01-01T00:37:57.139Z"
  completed_at: "2027-01-01T00:43:59.252Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（並行処理）の採点指摘のうち、F002 と F004 を解消しました。
- F003 は一部対応です。設計との対応が未確認であることと解消条件を追記しましたが、設計の正本への参照は書いていません。
- F001 は受入範囲の判断が必要なため、本文の受入範囲を変えずに申し送ります。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md`: BAC-03 に、成功する別タスクの前提・期待結果・照合対象を追加しました。BAC-01 の前提と期待結果を直し、BAC-01 と BAC-03 に登録項目の状態（完了は審査待ち、中断は待機中）を併記しました。「メモ / 将来課題」には、受入条件を満たせる設計かが未確認であることと解消条件を `_TODO_` として追記しました。

## 3. 申し送り

- 判断が要る指摘 F001: 受入範囲の両端（project develop の作成、main 昇格）の受入条件は、宣言された依存文書から期待結果を確定できない。範囲を限定すると成果物カタログの `overview` と受入の意味が変わるため、本文は変えていない。次のアクション: PO が範囲と根拠となる業務仕様を決め、BA がシナリオを追加するか、カタログと合意して範囲を限定する。
- F003 は一部対応: 設計の正本は今回の参照範囲に宣言されていないため、対応参照は書かず、`_TODO_` として未確認の事項と解消条件をメモ / 将来課題に追記した。次のアクション: ARC が受入テスト設計の前に対応する設計を示し、不足を記録する。
- 進め方と型の適用: F002 は BAC-03 に成功する別タスクの前提・期待結果・照合対象を追加して解消した。根拠は `bps-parallel-sync-integration` の `E-03` の停止範囲と、`bps-parallel-main-promotion` の「成功と失敗が混ざった終わり」。作業の異常終了と検査失敗は再開先が競合と異なるため、BAC-03 のケースには混ぜず、別シナリオも追加していない。
- 進め方と型の適用: F004 は BAC-01 の前提と期待結果を直して解消した。あわせて BAC-01 と BAC-03 に、登録項目の状態（完了は審査待ち、中断は待機中）を BPS に合わせて併記した。rulebook・recipe を基準に既存の章構成と見出しを保ち、sample の業務内容は転記していない。
- 型の気づき: なし
- 適用外の検証: `npm run validate:catalog`（変更はプロダクトリポジトリ cli の文書だけで、`docs/ja/projects/` 配下には及ばない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

rulebook と recipe を基準に、既存の章構成と見出しを保って指摘箇所を直しました。sample の業務内容は転記していません。 - F001（未解消）: `project develop` の作成と main 昇格の受入条件は、宣言された依存文書から期待結果を確定できません。受入範囲を限定すると成果物カタログの `overview` と受入の意味が変わるため、本文は変えていません。次は PO が範囲と根拠となる業務仕様を決め、BA がシナリオを追加するか、カタログと合意して範囲を限定します。 - F002（解消）: BAC-03 に、成功する別タスクの前提・期待結果・照合対象を追加しました。根拠は `bps-parallel-sync-integration` の `E-03` の停止範囲と、`bps-parallel-main-promotion` の「成功と失敗が混ざった終わり」です。作業の異常終了と検査失敗は、再開先が競合と異なるため BAC-03 のケースには混ぜず、別シナリオも追加していません。 - F003（一部対応）: 設計の正本は今回の参照範囲に宣言されていないため、対応参照は書かず、未確認の事項と解消条件を「メモ / 将来課題」に追記しました。次は ARC が受入テスト設計の前に対応する設計を示し、不足があれば記録します。 - F004（解消）: BAC-01 の前提と期待結果を直しました。あわせて BAC-01 と BAC-03 の登録項目の状態を BPS に合わせて併記しました。 - 型の気づき: なし
