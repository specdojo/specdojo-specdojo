---
specdojo:
  id: prj-0001:xer-pjr-kt96-20261229t051215z-d8bf3585
  type: exec-result
  task_id: PJR-KT96
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KT96/20261229T051215Z-d8bf3585/plan.md
  started_at: "2026-12-29T05:12:43.209Z"
  completed_at: "2026-12-29T05:23:33.564Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 業務とデータの型 7 種の template を日英で作り、rulebook の宣言・成果物リファレンス・翻訳元のハッシュ・個票を合わせた。deliverable scaffold での確認は実行の承認が得られず未実施で、個票の対応結果に記録した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bdd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bds-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bes-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdt-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bdd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bds-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdt-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/bdd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/bds-template.md`: 追加
- `cli:docs/en/specdojo/templates/bes-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/cdsd-template.md`: 追加
- `cli:docs/en/specdojo/templates/cdt-template.md`: 追加
- `cli:docs/en/specdojo/templates/dmd-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/gl-template.yaml`: 追加
- `cli:docs/ja/specdojo/templates/bdd-template.yaml`: 追加
- `cli:docs/ja/specdojo/templates/bds-template.md`: 追加
- `cli:docs/ja/specdojo/templates/bes-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/cdsd-template.md`: 追加
- `cli:docs/ja/specdojo/templates/cdt-template.md`: 追加
- `cli:docs/ja/specdojo/templates/dmd-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/gl-template.yaml`: 追加

## 3. 申し送り

- agent の外で、使い捨てのリポジトリで `deliverable scaffold` を流し、7 種の template が使われることを確かめる
- コードを読んだ範囲では `deliverable scaffold` が YAML のコメントと先頭の modeline を落とす。`bdd`・`gl` は作成後に modeline を足す必要があり、CLI の改善候補になる
- `ready` の rulebook が `draft` の template を指すため、template を確定するまで `index kata-column` が 7 種の分の警告を出す
- project の worktree に未実行の作業用ファイル `tmp/sync-kt96.mjs` が残っている（commit の対象外）。不要なので削除してよい
- 人の確認が必要: `specdojo deliverable scaffold`（--dry-run を 1 度試したが、agent の実行環境で承認が得られず動かせなかった。agent の外で、使い捨てのリポジトリで 7 種の template が使われることを確かめる必要がある）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KT96` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KT96` | `cli`      | `feature/next-0230` | `feature/templates-business-data` | merged    | not applicable | `2aeb2f0774302c441272d65852884a2b36b364f9` | 2026-12-29T05:38:31.833Z |
| `prj-0001:PJR-KT96` | `vscode`   | `develop`           | `feature/templates-business-data` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:38:31.833Z |

<!-- markdownlint-enable MD013 -->
