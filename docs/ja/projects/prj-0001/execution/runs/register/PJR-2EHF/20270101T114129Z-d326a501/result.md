---
specdojo:
  id: prj-0001:xer-pjr-2ehf-20270101t114129z-d326a501
  type: exec-result
  task_id: PJR-2EHF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2EHF/20270101T114129Z-d326a501/plan.md
  started_at: "2027-01-01T11:41:41.867Z"
  completed_at: "2027-01-01T12:06:51.344Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-Q4KD の 1・2・3・4・11 を、運用設計・運用手順・非機能要件・システム受入条件・システム設計・exec運用ガイド（日英）の 26 文書へ反映し、決まった点の未決の印を外した。決まっていない印は残し、一覧を個票の対応結果に書いた。文書の status は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-availability.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-operations.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-performance.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-reliability.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-usability.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-maintainability.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-operations.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-performance.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-usability.md`: 変更
- `cli:docs/ja/product/090-operations/opd-incident-response.md`: 変更
- `cli:docs/ja/product/090-operations/opd-index.md`: 変更
- `cli:docs/ja/product/090-operations/opd-monitoring.md`: 変更
- `cli:docs/ja/product/090-operations/opr-incident-response.md`: 変更
- `cli:docs/ja/product/090-operations/opr-index.md`: 変更
- `cli:docs/ja/product/090-operations/opr-routine-monitoring.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更

## 3. 申し送り

- 残した印の一覧（文書と論点）は、個票 PJR-2EHF の対応結果「残した印の一覧」にある。主なものは、P2 の応答期限、PO への直接の連絡手段、未 commit の差分の RPO、MTTR の上限、P99 と CLI のメモリの基準、異常終了率・誤操作率の上限。
- 要確認: 運用要件の値（P1 の連絡の 1 時間など）も、決定 3 の「提案の値」に含まれると読んで暫定の基準にした。
- 要確認: `nfr-rel-005` の違反で公開を止める案は、決定 4 に合わせ、PO が版ごとに判断する材料に改めた。
- 要判断: 安全性を初期公開の必須にしたが、`SAC-SEC-04` は例外 `nfr-sec-ex-001` のため不合格のままである。承認された例外があれば必須の条件を満たすとみなすかは決まっていないため、`sac-security-safety` に `_UNDECIDED_` で足し、当面は満たさないと扱う。
- 完全性は `SAC-INT-05`・`SAC-INT-07` が未確認、`SAC-INT-08` が不合格の見込みである。解消するまで初期公開の必須の条件を満たさない。
- 対象外のため変えていない食い違い: `prj-success-criteria-and-acceptance-criteria` は GO の条件に安全性・完全性の受入条件を挙げていない。`cbt-policy` には `nfr-avl-001` を月の終了後に測る記述が残る。
- `sac-performance` に、暫定の基準で判定する `SAC-PERF-03`（操作の時間）と `SAC-PERF-04`（並行時の時間切れ）を足した。`SAC-AVL-01` は稼働率を使わないため欠番にした。
- 定期に再開する `rtn-exec-cycle` は無効のままである。時刻の後の再開を無人で動かすには、有効にするかを人が決める。
- `opr-agent-cli-update` の初動目標の時間は未定のまま残る。
- 作業用に作った `tmp/e1.py`・`tmp/ed.py` は、削除の許可が下りず project の worktree に残っている（未実行、git の変更には出ない）。worktree の片付けのときに消す必要がある。
- 適用外の検証: `npx specdojo index stale-translations`（project リポジトリで流すと cli の英訳が対象に入らず 0 件になるため。代わりに原文の SHA-256 で照合した）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2EHF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2EHF` | `cli`      | `develop`          | `feature/reflect-decisions-operations` | merged    | not applicable | `4398c2c3e1ba7846e3f8b6a711c8ec92e3ba80c5` | 2027-01-01T12:07:27.057Z |
| `prj-0001:PJR-2EHF` | `vscode`   | `develop`          | `feature/reflect-decisions-operations` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T12:07:27.057Z |

<!-- markdownlint-enable MD013 -->
