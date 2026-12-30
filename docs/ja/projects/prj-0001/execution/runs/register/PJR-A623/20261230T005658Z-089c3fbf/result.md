---
specdojo:
  id: prj-0001:xer-pjr-a623-20261230t005658z-089c3fbf
  type: exec-result
  task_id: PJR-A623
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-A623/20261230T005658Z-089c3fbf/plan.md
  started_at: "2026-12-30T00:57:12.887Z"
  completed_at: "2026-12-30T01:18:00.092Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 調査だけの項目（`read_only: true`）として完了。個票の対応結果が完了条件を満たすことを確かめ、漏れていた読み手 4 か所と、記録を外したときの文書サイトの動きを書き足した。結論と勧める案（A1・B1）は変わらない。変更したのは個票だけで、`specdojo-cli` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- indie の確認: ログと計測を Git に入れない案 A1（置き場は変えず、作業ツリーを消す前に統合先へ写す）で進めるか。
- indie の確認: 終わった実行の記録を外すコマンド（案 B1）を作るか、Git の操作の手順をガイドに書くだけ（案 B2）にするか。
- indie の確認: 案 B1 を作る場合、採点の書き手の根拠を、記録を残す形で守るか、小さな索引に写すか。
- オーケストレーターの作業: 採否が決まったら、個票の「作業の分け方」の表に沿って todo を起票する。証跡へ検証ごとの所要時間を足す todo を先に取り込む。
- 実装の前の確認: 記録の検査（`cli:src/exec/validate-records.ts`）は、ログだけが残った run ディレクトリも missing と報告する。案 A1・B1 のどちらでも直しが要る。
- 未確認: `cli:tools/check-evidence-secrets.mjs` は権限のため読めず、ログを前提にしているかを確かめていない。止まった register の実行のログを監視が統合先で見つけられるかと、記録を外した後のサイトのビルドも、実際には動かしていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い（実行して Missing script を確認））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-A623` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                        | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-A623` | `cli`      | `hotfix/0.23.1`    | `feature/run-records-usage-survey` | unchanged | not applicable | not applicable (no changes) | 2026-12-30T01:19:03.091Z |
| `prj-0001:PJR-A623` | `vscode`   | `develop`          | `feature/run-records-usage-survey` | unchanged | not applicable | not applicable (no changes) | 2026-12-30T01:19:03.091Z |

<!-- markdownlint-enable MD013 -->
