---
specdojo:
  id: prj-0001:xer-pjr-km0z-20261231t125301z-b81b3a66
  type: exec-result
  task_id: PJR-KM0Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KM0Z/20261231T125301Z-b81b3a66/plan.md
  started_at: "2026-12-31T13:09:09.756Z"
  completed_at: "2026-12-31T13:27:54.913Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `init --exec --provider &lt;name&gt;` を後から流すと、選んだ provider の足りない agent・別名・起動の設定だけを、すでにある名簿と実行の設定に足すようにした。手直し・コメント・順序・`routing` は変えない。足せないときは何も書く前に理由と手で足す YAML を示して止まる。単体テストを足し、日英の文書を直した。ビルドは通った。単体テストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:src/init/exec-settings-update.ts`: 追加
- `cli:src/shared/yaml-additions.ts`: 追加
- `cli:tests/src/init/init-exec-add-provider.test.ts`: 追加
- `cli:tests/src/shared/yaml-additions.test.ts`: 追加

## 3. 申し送り

- 実物の CLI を別のリポジトリで流す確認（claude で `init --exec` した後に codex を足す）は、executor の権限で実行できず、していない。取り込みの前に 1 回流して確かめることを勧める。
- 名前で比べるため、利用者が名簿から消した agent は、同じ provider で `init --exec` を流し直すと戻る。使わない agent は、消さずに `disabled: true` にすると変わらない。
- `--provider` を省いた `init --yes --exec` は既定の codex を選ぶため、codex の agent も足される。
- develop の PJR-CFMZ は、同じ名前の `src/shared/yaml-additions.ts` とそのテストを持つため、取り込みで衝突する。こちらは、最後の項目に続く字下げしたコメントの後に差し込む点が違う。この違いを残して develop の `exec-settings.ts` にそろえる。
- 英語版のコマンドリファレンス（setup）の `source_hash` は、この変更の前から古かった（Copilot の直しのとき。日英の文は両方直っていることを差分で確かめた）。今の日本語版の値に合わせた。
- `CHANGELOG.md` の「不具合修正」の文案: `init --exec --provider &lt;name&gt;` を後から別の provider で流しても、agent の名簿と実行の設定に何も足されず、案内された agent を使えない問題を直しました。足りない agent・別名・起動の設定だけを足し、手直しとコメント、難しさごとの割り当て（`routing`）は変えません。足せないときは、何も書かずに手で足す内容を示して止まります。0.23.3 以前で足せていなかったリポジトリは、同じコマンドを流し直してください（PJR-KM0Z）。
- 作業用に作った `tmp/edit.mjs`（project の worktree の中。Git の管理外で、実行していない）は、削除の許可が下りず残っている。消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KM0Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KM0Z` | `cli`      | `hotfix/0.23.4`    | `feature/provider-add-not-merged` | merged    | not applicable | `3b519500a3b0cb636feba00362b5ceee274caefb` | 2026-12-31T13:28:39.575Z |
| `prj-0001:PJR-KM0Z` | `vscode`   | `develop`          | `feature/provider-add-not-merged` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T13:28:39.575Z |

<!-- markdownlint-enable MD013 -->
