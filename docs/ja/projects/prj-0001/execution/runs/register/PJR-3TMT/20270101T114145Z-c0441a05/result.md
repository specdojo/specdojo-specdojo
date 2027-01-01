---
specdojo:
  id: prj-0001:xer-pjr-3tmt-20270101t114145z-c0441a05
  type: exec-result
  task_id: PJR-3TMT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3TMT/20270101T114145Z-c0441a05/plan.md
  started_at: "2027-01-01T11:43:15.557Z"
  completed_at: "2027-01-01T11:52:34.567Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-Q4KD の 10 を対象 12 文書のうち 11 文書へ反映した(`dmd-index` は該当する印がなく変更なし)。`mip-index` に「仮想の導入先の前提値」を足し、担当と代わりの人・作業時間と費用の上限・所要時間・窓口を表で置き、ほかの文書はそれを参照する形にした。締めの時点は「記録を移す前」、正本を切り替える時点は初回のハックデー(T)にそろえた。管理用リポジトリの持ち方は未決のまま PJR-2BA6 を指す。個票の作業内容・対応結果・関連ドキュメントも更新した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-business.md`: 変更、+23 / -20 行
- `docs/ja/projects/prj-0001/050-impact-analysis/imp-data.md`: 変更、+14 / -9 行
- `docs/ja/projects/prj-0001/050-impact-analysis/imp-interface.md`: 変更、+9 / -10 行
- `docs/ja/projects/prj-0001/050-impact-analysis/imp-operations.md`: 変更、+20 / -21 行
- `docs/ja/projects/prj-0001/060-migration-planning/cop-index.md`: 変更、+27 / -40 行
- `docs/ja/projects/prj-0001/060-migration-planning/cop-specdojo-operations.md`: 変更、+8 / -8 行
- `docs/ja/projects/prj-0001/060-migration-planning/dmd-slack-records.md`: 変更、+11 / -11 行
- `docs/ja/projects/prj-0001/060-migration-planning/mip-index.md`: 変更、+101 / -16 行
- `docs/ja/projects/prj-0001/060-migration-planning/mtp-index.md`: 変更、+3 / -4 行
- `docs/ja/projects/prj-0001/060-migration-planning/otp-hypercare.md`: 変更、+3 / -3 行
- `docs/ja/projects/prj-0001/060-migration-planning/otp-index.md`: 変更、+13 / -13 行

## 3. 申し送り

- `mip-index` の「仮想の導入先の前提値」の数字と仮の名前は、本タスクで置いた案である。PJR-Q4KD の 10 が決めたのは「仮想の前提として 1 組置く」ことまでのため、`PO` は値の妥当さをレビューで確かめる。
- 進行役は `PM` と別の人にした。`imp-operations` の「`PM` が受け持つ案」は、当日の記入と照合を別の人が行う `cop-specdojo-operations` の決まりと合わなかったためである。
- 管理用リポジトリの持ち方は PJR-2BA6 が未決のため、`imp-business`・`imp-operations`・`imp-interface`・`mip-index`・`mtp-index`・`cop-index`・`otp-index`・`otp-hypercare` に印を残した。PJR-2BA6 が決まったら、この 8 文書へ反映する。
- 残した印(影響調査。PJR-2BA6 を除く): `imp-business` は公開を認める基準、変更前の非公開の記録を聞くか。`imp-operations` は初動の上限、agent の契約者と費用の負担者、routine を動かす場所と C-27 の扱い。`imp-interface` はリポジトリの権限の範囲、Slack の発言を書ける範囲、使う AI provider と費用の負担者、再評価の「2 回続けて」。`imp-data` は許容停止時間、移す記録の範囲、保存と戻し方、聞き取り記録の扱い、暦の期日。
- 残した印(移行計画・移行テスト計画・データ移行設計。PJR-2BA6 を除く): `mip-index` は停止許容時間 0、型と業務を節目ごとに広げる進め方、「重大な不一致」の決まり、監視期間、応答目標。`mtp-index` はなし。`dmd-index` は記録先のフォルダ名、締めの時点の写しの置き場と読める人、対応表などの保管期間、「検証の完了条件と結果」を非対象とした読み方。`dmd-slack-records` は移す項目の概算件数。
- 残した印(カットオーバー計画・運用切替計画。PJR-2BA6 を除く): `cop-index` は証跡の置き場の案の採否と終了報告の置き場、復旧後の転記と再照合の期限。`cop-specdojo-operations` は報告の終了から GO2 まで登録簿への追加を欠落の補正に限るか。`otp-index` は閾値・優先度・終了の条件、初動の上限、保存期限、期間と応答目標、終了報告の置き場、再評価の回の数え方。`otp-hypercare` は当番の組み方・閾値・期限・完了条件、運用手順書の置き場。
- 作業用の `tmp/edit3tmt.py` は、実行も削除も承認が必要で、一度も実行しないまま残った。commit の対象外だが、worktree の片付けのときに消す。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3TMT` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                               | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-3TMT` | `cli`      | `develop`          | `feature/reflect-decisions-adoption-plan` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T11:53:04.593Z |
| `prj-0001:PJR-3TMT` | `vscode`   | `develop`          | `feature/reflect-decisions-adoption-plan` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T11:53:04.593Z |

<!-- markdownlint-enable MD013 -->
