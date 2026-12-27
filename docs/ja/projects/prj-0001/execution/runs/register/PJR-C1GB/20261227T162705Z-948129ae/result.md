---
specdojo:
  id: prj-0001:xer-pjr-c1gb-20261227t162705z-948129ae
  type: exec-result
  task_id: PJR-C1GB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C1GB/20261227T162705Z-948129ae/plan.md
  started_at: "2026-12-27T16:32:05.154Z"
  completed_at: "2026-12-27T16:44:55.458Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再採番と topic の改名が途中で失敗したとき、個票・イベント・参照を始める前の状態に戻し、同じコマンドをやり直せるようにした。戻せないファイルがあれば、そのファイルと直し方を示して止まる。テスト 13 件を足し、重要フローと登録簿運用ガイド（日英）を実際の動きに合わせた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/register/renumber.ts`: 変更
- `cli:src/shared/commit-rollback.ts`: 変更
- `cli:src/register/file-changes.ts`: 追加
- `cli:tests/src/register/renumber-rollback.test.ts`: 追加

## 3. 申し送り

- 確定済みの sysd-critical-flows.md を変えた。scf-003 の「失敗・再開」は、自動で戻してやり直し、ARC の照合は戻せないときと強制終了のときに限る形にした。V-03 の実行方法に renumber-rollback.test.ts を足した。CF-U04 は部分適用の未充足と暫定の手順を外した。CF-U02〜CF-U04 の追跡は、閉じた PJR-Y2X4 でなく文書の表で管理し、着手のときに PM が起票する形にした。`status` は変えていない。
- AC-03 を満たすかの受入の判断は ARC と PO に残る。
- CHANGELOG に書く事項: `register renumber` と `register update --topic` が書き込みの途中で失敗したとき、個票・イベント・参照を始める前の状態に戻すようにしました。以前は新旧の個票が両方残り、原因を除いてもやり直しが `Target ID already exists` などで断られました。戻せないファイルがあれば、そのファイルと直し方を示します（PJR-C1GB）。
- プロセスの強制終了や電源断では元へ戻らない。登録簿運用ガイドに、`git status` で残った変更を確かめると書いた。
- `--commit` で戻せない場合の文面は、直接のテストを足していない。
- `chmod` を使うテスト 4 件は root と Windows では飛ばす。その環境では、書き込みの関数を差し替えたテストで確かめる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C1GB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C1GB` | `cli`      | `hotfix/0.22.1`    | `feature/renumber-partial-write` | merged    | not applicable | `c8b9af17cd4434b3fd57b18449c6b8d0af71e6a2` | 2026-12-27T16:45:59.153Z |
| `prj-0001:PJR-C1GB` | `vscode`   | `develop`          | `feature/renumber-partial-write` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:45:59.153Z |

<!-- markdownlint-enable MD013 -->
