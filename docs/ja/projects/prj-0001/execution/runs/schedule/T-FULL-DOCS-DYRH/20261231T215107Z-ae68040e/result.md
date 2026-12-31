---
specdojo:
  id: prj-0001:xer-t-full-docs-dyrh-20261231t215107z-ae68040e
  type: exec-result
  task_id: T-FULL-DOCS-DYRH
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-DYRH/20261231T215107Z-ae68040e/plan.md
  started_at: "2026-12-31T21:51:20.362Z"
  completed_at: "2026-12-31T21:54:27.553Z"
  agent: terra-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml
---

# Edit Result

## 1. 実施内容

- 外部コマンド連携仕様を更新し、採点指摘のうち根拠を確認できた内容を反映しました。整形と schema 検証は成功しました。

## 2. 変更ファイル

- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 連携目的と通信範囲、`gh` の契約先、影響先、push 許可範囲、専用ブランチの説明を補いました。未決事項を整理し、再試行の重複説明を減らしました。

## 3. 申し送り

- 進め方と型の適用: rulebook を構造と必須項目の基準、recipe を連携目的・副作用・回復の確認、sample を形式の参考として読み、プロジェクト概要を判断文脈、ifx-index を連携目的・受入条件、exec 設定ガイドを既存の権限参照、指定された git.ts と git-environment.ts を現在動作の根拠として参照した。template と未宣言の文書・実装は参照していない。対象に `_CONTEXT_` はない。型の欠落や薄さ、rulebook と既存形式の矛盾は確認していない。
- F001、F003、F004、F007、F009、F010、F012、F013、F014、F017: 上位一覧の対象行への参照、通信範囲と専用ブランチの説明、gh の契約先、影響先、release の許可範囲、ロックの早期打ち切りと判定実装を明示した。release の範囲は本依頼の AGENTS.md にも明記される。再試行の適用範囲は `exit_codes` の説明に残し、retry 内の重複を除いた。
- F006: 冒頭の未決一覧は解消条件・分担・期限に集約し、現在動作の正本を各キーにした。中断時に人がロックを確認する扱いは `timeout_action` に移し、情報を保持した。
- F002: 起票担当の Role code と起票時点は根拠がなく、役割と期限の新規割当には判断が要る。既存の ARC 案・PO 承認と外部結合テスト着手前の期限を維持し、担当と時点を決めて登録簿へ起票することを申し送る。
- F005: Git 2.38 以上の条件を確認する実装は許可された `evidence_refs` に含まれず、適用範囲と承認根拠を確定できない。指定された根拠範囲を拡張した後に確認する。
- F008: ローカル操作とリモート操作の仕様分割は ID・参照・成果物カタログに影響する判断が要る指摘のため、既存の契約単位を維持した。関係者が分割の要否と移行先を判断する。
- F011: テストの場所や実行コマンドの正本は許可された参照範囲に含まれず、推測で追加しなかった。参照範囲を拡張して対象テストと実行方法を確認する。
- F015: 任意の引数が実行されるとの誤読を避ける表現に改めた。許可一覧・alias・全体オプションの拒否条件の実装は指定 `evidence_refs` に含まれないため、具体的な拒否条件は未確認として後続で照合する。
- F016: 起動失敗に終了コードがないという記述を共通の起動に限定した。専用ブランチ通信の 127・124 は指定 `evidence_refs` で確認できないため追記せず、監視役の実装と意図された契約の照合を申し送る。
- 型の気づき: ifx-cmd-git-cli の `error_handling.retry.max_attempts` は index.lock と所有権失敗の異なる上限を単一整数では表せない。型の maintenance で複数の再試行条件と各上限を表せる構造を検討する。

## 4. 進め方と型の適用

rulebook を構造と必須項目の基準、recipe を連携目的・副作用・回復の確認、sample を形式の参考として扱い、プロジェクト概要、ifx-index、exec 設定ガイド、指定された実装根拠を参照しました。根拠のない担当割当、Git バージョン条件、テスト入口、通信経路の終了コードは確定せず、担当・起票時点の決定、参照範囲の拡張、許可条件と監視役実装の照合を申し送ります。型の気づき: `error_handling.retry.max_attempts` では異なる再試行条件ごとの上限を表せないため、型の maintenance で構造を検討してください。
