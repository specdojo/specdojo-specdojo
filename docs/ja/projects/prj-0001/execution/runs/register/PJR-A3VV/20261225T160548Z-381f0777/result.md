---
specdojo:
  id: prj-0001:xer-pjr-a3vv-20261225t160548z-381f0777
  type: exec-result
  task_id: PJR-A3VV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-A3VV/20261225T160548Z-381f0777/plan.md
  started_at: "2026-12-25T16:06:09.052Z"
  completed_at: "2026-12-25T16:17:46.182Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `exec-config-guide` の実体と別名の 2 段構成と命名規則の説明を「エージェントの定義」にまとめ、ほかは差分と参照だけにした（日英）。
- `exec-operation-guide` の統合の段だけを再開する扱いを、新しい節「統合段だけの再開」にまとめた（日英）。
- `exec-operation-guide` の worktree の統合の扱いの段落と reporter の入力などの段落を、表と箇条書きに分けた（日英）。
- 配布されない設計書への参照と PJR の番号を、配布される文書への参照か説明に替えるか、除いた（日英）。
- 英訳の `translated_from` を更新し、個票の作業内容と対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更

## 3. 申し送り

- `exec-operation-guide` の `run.register_execution` と `run.register_post_review` の参照先の章名が、`exec-config-guide` の実際の章（「register の実行場所」「統合後の review と自動 close」）と違う（採点の F002・F003）。この項目の完了条件の外なので直していない。
- 配布していない設計書への参照が、`orchestrator-operation-guide`・`job-definition-standard` と、今回案内した `templates/antigravity/README.md` にも残っている。別の項目での対応を検討する。
- Antigravity の実機確認の詳しい手順と、event の保存の規範の番号 `scp-STA-001` は、参照を外したため本文から直接は辿れない。どちらも配布先では元から開けない文書にある。規範の中身と、実機で許可と拒否を確かめる注意は本文に残した。
- `git diff` は承認が必要で実行できなかった。変更前との照合は、置き換えた文の前後を 1 か所ずつ比べて行った。
- CHANGELOG に書く事項（区分: 変更）: exec の設定と運用のガイドの、繰り返しの説明と詰まった段落を整理しました。統合の段だけを再開する扱いは「統合段だけの再開」にまとめ、配布していない設計書への参照は、配布している文書への参照と説明に替えました。動作は変わりません（PJR-A3VV）。
- `docs:build` は、個票のとおり統合の後にオーケストレーターが確かめる。
- 編集用に作った `tmp/a3vv.py` は、実行も削除も承認が必要だったため、使わないまま worktree に残っている。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-A3VV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-A3VV` | `cli`      | `feature/night-1226-docs` | `exec/prj-0001-PJR-A3VV` | merged    | not applicable | `f157363c0df64b13f309fe8e0da30f55ce90b4f4` | 2026-12-25T16:18:34.813Z |
| `prj-0001:PJR-A3VV` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-A3VV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T16:18:34.813Z |

<!-- markdownlint-enable MD013 -->
