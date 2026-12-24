---
specdojo:
  id: prj-0001:xer-pjr-10a1-20261224t161959z-fe116bf9
  type: exec-result
  task_id: PJR-10A1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-10A1/20261224T161959Z-fe116bf9/plan.md
  started_at: "2026-12-24T16:20:17.806Z"
  completed_at: "2026-12-24T16:32:13.191Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 設定 `projects.&lt;project-id&gt;.evidence.exclude` を足し、ディレクトリの根拠のハッシュと `trace touched` の対象から、利用者が決めた生成物の置き場を除けるようにした。設定しなければハッシュは変わらない（直す前のコードで取ったハッシュをテストに固定）。設定の検証・schema・日英のリファレンス・テスト・個票をそろえた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/shared/evidence-baseline.ts`: 変更
- `cli:src/shared/evidence-hash.ts`: 変更
- `cli:src/shared/repo-resolver.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/trace/touched.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:src/shared/evidence-exclude.ts`: 追加
- `cli:tests/src/shared/evidence-exclude.test.ts`: 追加

## 3. 申し送り

- CHANGELOG の文案（区分: 追加）: 設定 `projects.&lt;project-id&gt;.evidence.exclude` で、ディレクトリを指す根拠（`evidence_refs`）のハッシュと `trace touched` の対象から、`dist` などの生成物の置き場を除けるようにしました。設定しなければ、記録済みの baseline のハッシュは変わりません。設定を足す・変えると、除く範囲が変わった根拠の文書は `trace stale` に出るため、`trace confirm` で baseline を取り直してください。
- 設定の形の理由: `evidence_refs` のカタログと baseline が project の単位のため project の下に置き、`sync`・`coordinator` と同じオブジェクトにして中の知らないキーをエラーにした。値は `evidence_refs[].path` と同じパスで、glob はエラーにする。`evidence` というキー自体の書き誤りは、ほかの project のキーと同じくエラーにならない。
- `.specdojo/` の設定の変更は不要。prj-0001 のカタログでディレクトリを指す根拠（`cli:src/register`・`cli:packages/docs-site/.vitepress/theme`）は、除くべき生成物の置き場を含まない。
- 範囲外で見つけた既存の問題: プロジェクトリポジトリ側の根拠を `lib/` のように末尾の `/` 付きで書くと、`trace touched` がその配下の変更を警告しない（`trace stale` は正しく比べる）。直すなら別の項目に起票する。
- `docs:build` は個票の完了条件のとおり、統合の後にオーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-10A1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-10A1` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-10A1` | merged    | not applicable | `d2b86d568eccf2c3a5a7666a1c7f008abf5e3b9b` | 2026-12-24T16:32:53.709Z |
| `prj-0001:PJR-10A1` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-10A1` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T16:32:53.709Z |

<!-- markdownlint-enable MD013 -->
