---
specdojo:
  id: prj-0001:xer-pjr-1wzs-20261217t201608z-f90bd8b8
  type: exec-result
  task_id: PJR-1WZS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1WZS/20261217T201608Z-f90bd8b8/plan.md
  started_at: "2026-12-17T20:16:16.290Z"
  completed_at: "2026-12-17T20:20:00.916Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 契約の整合性の手本の詳細化の行に nfr-sec-007・nfr-avl-004・nfr-usb-001・nfr-usb-004 を足し、非機能の 3 つの手本で契約一覧に行がある要件とまだ行がない要件を分けた。変更ファイルは cli:docs/ja/specdojo/samples/ の cbt-consistency-sample.md・nfr-security-safety-sample.md・nfr-availability-sample.md・nfr-usability-sample.md と、個票 pjr-1wzs-cbt-samples-follow-quality-rows.md。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 変更

## 3. 申し送り

- 型の grade は、run の後にオーケストレーターが行う（個票の作業内容 No.3 は open のまま）。
- `nfr-index-sample` の「関連ドキュメント導線」は、契約一覧の手本に既にある行を性能の 2 行だけとし、可用性・機密性・操作性の全要件を未作成の契約一覧に置いている。今回の対象外のため変えていない。同じ区別を足す項目の起票を判断する。
- 操作性要件の対象は販売登録画面で、契約一覧の手本は同じ基準を CLI の会計に当てている（`_ASSUMPTION_`）。画面での `nfr-usb-001`・`nfr-usb-004` の行を別に置くかは決まっていない。
- `nfr-usability-sample` のテスト方針の行は、`nfr-usb-002` 以外のすべてがテスト方針の手本にあると書いていたため、実在する `nfr-usb-001`・`nfr-usb-004` だけに直した。
- CHANGELOG の文案（区分: 変更）: 契約の整合性と非機能要件（機密性・安全性、可用性、操作性）の手本を、契約一覧の手本に足したサービスの品質の行に合わせました（PJR-1WZS）。
- 適用外の検証: `npm run validate:history-links`（個票を置く project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1WZS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1WZS` | `cli`      | `feature/prj-0001/cbt-samples-follow` | `exec/prj-0001-PJR-1WZS` | merged    | not applicable | `5f689f9d7083b3a77dcb511bb34675f7378da927` | 2026-12-17T20:20:33.512Z |
| `prj-0001:PJR-1WZS` | `vscode`   | `develop`                             | `exec/prj-0001-PJR-1WZS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T20:20:33.512Z |

<!-- markdownlint-enable MD013 -->
