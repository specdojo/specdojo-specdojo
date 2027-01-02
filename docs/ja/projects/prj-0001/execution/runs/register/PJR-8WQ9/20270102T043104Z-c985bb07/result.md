---
specdojo:
  id: prj-0001:xer-pjr-8wq9-20270102t043104z-c985bb07
  type: exec-result
  task_id: PJR-8WQ9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8WQ9/20270102T043104Z-c985bb07/plan.md
  started_at: "2027-01-02T04:31:31.021Z"
  completed_at: "2027-01-02T04:48:26.621Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 伝言の受信箱・宛先の部品と、設定 `coordinator.messages.enabled`（既定 `false`、試験的）を cli に作り、単体・結合テストと設定リファレンス（日本語・英語）を足した。コマンドと CHANGELOG は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/shared/coordinator-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/shared/coordinator-config.test.ts`: 変更
- `cli:src/orchestrator/message-address.ts`: 追加
- `cli:src/orchestrator/message-inbox.ts`: 追加
- `cli:tests/src/orchestrator/message-inbox.integration.test.ts`: 追加
- `cli:tests/src/orchestrator/message-inbox.test.ts`: 追加

## 3. 申し送り

- `_ASSUMPTION_:` `coordinator` と `coordinated_by` の両方を持つ project は、どちらの役割で送るかを決められないため伝言を断る（エラーの種類は `ambiguous`）。設計に無い点なので確認してほしい。
- `_ASSUMPTION_:` 統括の `manages` のラベルが `coordinator` だと統括自身と区別できないため伝言を断る。設定の読み込みは今までどおり通る。
- ホストとコンテナの間の mount での hard link と排他の作成は実機で確かめていない。この run の作業ツリーと一時ディレクトリはコンテナの中のファイルシステムにあるため。hard link の使えない場所の動きは、失敗を差し替えたテストで確かめた。統括のリポジトリの `.git` で、人かオーケストレーターが試す。
- 本文の長さ・往復の上限・期限・返事が 1 つであることの検査は、次のコマンドの作業で `appendMessage` に渡す関数に入れる。`prune` と 30 日の保存も次の作業に残した。
- 書きかけのまま壊れた伝言か、知らない版の伝言がある件には追記しない。往復の数や二重の返事を確かめられないため。壊れたまま残ったときは新しい件を始める。
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml` に `messages.enabled` の説明を 1 文足した（status は変えていない）。
- CHANGELOG は、個票の指示どおり develop へ取り込むときに書く。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8WQ9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | ---------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-8WQ9` | `cli`      | `feature/orchestrator-messages` | `feature/message-inbox-core` | merged    | not applicable | `012a9e84090032662cae5ea28b712753bf1a916d` | 2027-01-02T04:48:59.547Z |
| `prj-0001:PJR-8WQ9` | `vscode`   | `develop`                       | `feature/message-inbox-core` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T04:48:59.547Z |

<!-- markdownlint-enable MD013 -->
