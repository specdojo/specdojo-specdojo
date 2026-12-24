---
specdojo:
  id: prj-0001:xer-pjr-s6mj-20261224t160555z-1d92b9e7
  type: exec-result
  task_id: PJR-S6MJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-S6MJ/20261224T160555Z-1d92b9e7/plan.md
  started_at: "2026-12-24T16:06:11.019Z"
  completed_at: "2026-12-24T16:18:59.872Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- K-01・K-02・K-04 を日英の文書に反映した。突き合わせの雛形に「条件の表」の手順と記録の書式、result の雛形に同じ章、台帳の recipe に値の数え方、`document-set-guide` に別の agent へ任せる決まりと台帳をその場で直せる条件を足した。変更ファイル（cli、文書は `docs/ja` と `docs/en` の両方）: `exec-templates/xep-cross-deliverable-check-template.md`、`exec-templates/xer-cross-deliverable-check-template.md`、`recipes/prj-fact-ledger-recipe.md`、`guides/document-set-guide.md`、`references/approach-reference.md`、`docs/en/translated-from.yaml`、`src/shared/document-headings.ts`、`tests/src/exec/plans.test.ts`、`tests/src/exec/results.test.ts`。project は個票 PJR-S6MJ のみ。逃した 7 件は机上ではどれも条件の表で見つかる見込みで、実際の agent では確かめていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`: 変更
- `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`: 変更
- `cli:docs/en/specdojo/guides/document-set-guide.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`: 変更
- `cli:docs/en/specdojo/references/approach-reference.md`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-cross-deliverable-check-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xer-cross-deliverable-check-template.md`: 変更
- `cli:docs/ja/specdojo/guides/document-set-guide.md`: 変更
- `cli:docs/ja/specdojo/recipes/prj-fact-ledger-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/approach-reference.md`: 変更
- `cli:src/shared/document-headings.ts`: 変更
- `cli:tests/src/exec/plans.test.ts`: 変更
- `cli:tests/src/exec/results.test.ts`: 変更

## 3. 申し送り

- オーケストレーター: 統合の後に、直した `prj-fact-ledger-recipe` と `document-set-guide` の grade、全件のテスト、`docs:build` を確かめる。
- CHANGELOG の文案（区分: 変更）: `cross-deliverable-check` の plan に、台帳・状態定義・規則の条件を 1 行ずつ下流の文書に照らす「条件の表」の手順を足しました。result の雛形にも「条件の表」の章が入り、後の章の番号が 1 つずつ繰り下がります。突き合わせは文書を書いた agent と別の agent に任せます。台帳が対象に入っていれば、条件を満たす漏れや誤りをその場で直せます。事実の台帳の recipe には、値ごとに書く・消す・触らない処理を数える手順を足しました（PJR-S6MJ）。
- 机上の確認の限界: 逃した 7 件の材料は PJR-PXTA の個票だけである。試行のブランチはこの実行の権限では開けず、受入条件 C-03-6 の本文は確かめていない。台帳・規則・状態定義のどれにも無い条件は、条件の表でも見つからない。
- `_ASSUMPTION_:` 「別の agent」は名簿にある別の agent を指すとした。使える agent が 1 つなら、書いたときの会話を引き継がない新しい実行を認め、そのことを項目に残す。違う場合は `document-set-guide` の「文書の間で確かめる」を直す。
- 次に文書の一式を突き合わせるとき、条件の表が実際に漏れを拾うかと、行数が多すぎないかを見る。`handoff` は 100 件までなので、条件の表は数行ずつまとめて入れる決まりにした。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-S6MJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-S6MJ` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-S6MJ` | merged    | not applicable | `4439ecee92dcc655aef67bc21beb67a0bd5cc133` | 2026-12-24T16:19:44.818Z |
| `prj-0001:PJR-S6MJ` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-S6MJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T16:19:44.818Z |

<!-- markdownlint-enable MD013 -->
