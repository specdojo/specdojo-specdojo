---
specdojo:
  id: prj-0001:xer-pjr-c4ky-20261221t130654z-a281dfe4
  type: exec-result
  task_id: PJR-C4KY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C4KY/20261221T130654Z-a281dfe4/plan.md
  started_at: "2026-12-21T13:07:14.089Z"
  completed_at: "2026-12-21T13:17:35.366Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- publish.mjs の公開対象に @specdojo/update を足し、latest への反映後にほかの package を承認する順番と、同じ端末からの login・承認の起動を実装した。タグの push は GitHub の制限に合わせて 3 つずつに分けた。テスト・--help・CONTRIBUTING.md・個票も更新した。実際の公開・承認・login は流していない。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:tests/tools/release-publish.test.ts`: 変更
- `cli:tools/release/publish.d.mts`: 変更
- `cli:tools/release/publish.mjs`: 変更

## 3. 申し送り

- skill `.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため変えていない。手順 9・10 の置き換え案と、手順 5 で docs-site・update の版も上げる案を個票の対応結果 `skill の文案` に書いた。indie の承認の後にオーケストレーターが反映する。
- CHANGELOG に書く事項: なし（`tools/release/` と `CONTRIBUTING.md` は配布物に含まれない）。
- 作業内容の No.3（実物での確かめと skill の反映、オーケストレーター）と No.4（次のリリースで最後まで進むことの確かめ、indie）は executor が実行できないため open のまま残した。`--help` の実行も sandbox で許可されず、起動しての表示は確かめていない。
- `_ASSUMPTION_:` 承認の後、`latest` に反映される前に止めて再開すると、承認のコマンドをもう一度起動する。npm が承認済みとして失敗を返しても、反映を待って続きへ進む。次のリリースで挙動を確かめる。
- タグが 4 つ以上の push で GitHub がイベントを作らない制限は、GitHub の文書を引用する CircleCI の記事で確かめた。GitHub の文書そのものは確認していない。
- `tmp/edit.py` は削除が許可されず、空のファイルとして残した。`tmp/` は commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない。個票には wikilink と autolink だけを使った）
- 人の確認が必要: `node tools/release/publish.mjs --version &lt;次の版&gt; --body &lt;PR本文ファイル&gt;`（npm の login・2FA・実際の公開が要るため、次のリリースで indie が最後まで進むことを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C4KY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C4KY` | `cli`      | `feature/prj-0001/release-script-update-package` | `exec/prj-0001-PJR-C4KY` | merged    | not applicable | `734fb3bb04abe1e4d20ba4ec38d9ec1b081aa387` | 2026-12-21T13:26:27.678Z |
| `prj-0001:PJR-C4KY` | `vscode`   | `develop`                                        | `exec/prj-0001-PJR-C4KY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T13:26:27.678Z |

<!-- markdownlint-enable MD013 -->
