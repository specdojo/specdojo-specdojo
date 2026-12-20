---
specdojo:
  id: prj-0001:xer-pjr-vj1z-20261220t031120z-6a1d2106
  type: exec-result
  task_id: PJR-VJ1Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VJ1Z/20261220T031120Z-6a1d2106/plan.md
  started_at: "2026-12-20T03:11:29.635Z"
  completed_at: "2026-12-20T03:14:19.318Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 状態別・担当者別・優先度別の一覧の名前を pjr-rulebook の表に統一し、pjr-open-items を外した（cli の template と prj-0001 のカタログ）。validate:schema・check:kata-column は通過。dct-sample.yaml は見つからず確認できていない。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-project-management.yaml`: 変更、+6 / -15 行
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`: 変更

## 3. 申し送り

- 統合後に yaml-pages の生成物（`generated/dct-project-management.md` など）を作り直し、prj-0001 で `catalog validate` を流す。
- `dct-sample.yaml` は作業ディレクトリ内に見つからず、名前がそろっているか確認できていない。PJR-E3SC の組で確かめる。
- 統合後に pjr-views-by-status と dct-rulebook を grade し直し、verdict が pass になることを確かめる。
- 個票の 5.2 の大きさの表は 2 回目の直しの後に測り直していない。`pjr-open-items` を外したのは cli の template と prj-0001 のカタログで、`dct-project-management-template` の大きさは減る見込み。
- `pjr-open-items` を外したため、これを参照するプロジェクトの dct があれば追従が要る。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VJ1Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VJ1Z` | `cli`      | `feature/prj-0001/pjr-view-names` | `exec/prj-0001-PJR-VJ1Z` | merged    | not applicable | `2dd5b86cf79c6538e9eda1995a7f4104e94dd1aa` | 2026-12-20T03:22:27.137Z |
| `prj-0001:PJR-VJ1Z` | `vscode`   | `develop`                         | `exec/prj-0001-PJR-VJ1Z` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T03:22:27.137Z |

<!-- markdownlint-enable MD013 -->
