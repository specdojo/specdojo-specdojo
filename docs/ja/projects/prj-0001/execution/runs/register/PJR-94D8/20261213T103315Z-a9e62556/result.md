---
specdojo:
  id: prj-0001:xer-pjr-94d8-20261213t103315z-a9e62556
  type: exec-result
  task_id: PJR-94D8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-94D8/20261213T103315Z-a9e62556/plan.md
  started_at: "2026-12-13T10:34:42.857Z"
  completed_at: "2026-12-13T10:41:46.710Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に Contract-Based Testing のテスト方針の型（specdojo:cbt-policy-rulebook / specdojo:cbt-policy-sample、どちらも draft）を新しく作り、pm-review-viewpoints.yaml の 2 つの観点の `confirmed_default` へ新しい rulebook を足し、個票の対応結果と関連ドキュメントを書いた。大きさは grade の指標の数え方で rulebook 4,629 字・sample 2,223 字。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 追加
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 追加

## 3. 申し送り

- 大きさの数え方: grade の指標 `countSizeCharacters` と同じく frontmatter と表の区切り行を除くと rulebook 4,629 字・sample 2,223 字。ファイル全体を空白だけ除いて数えると rulebook 5,514 字・sample 3,190 字で、rulebook は 5,000 字を超える。完了条件の「空白を除いて」がどちらを指すかを close の前にオーケストレーターが確かめる。全体の数え方なら用語定義の表などを削る。
- 型そのもの（rulebook と sample の組）の grade は、run の後にオーケストレーターが流して pass を確かめる（executor は行っていない）。
- 選んだ ID: `cbt-policy`。今の型（tsp・utc・itc・etc・stc・atc・trc・imp-test）と重ならない。`tsp-&lt;term&gt;` は今の `tsp-index` の分割用の名前の空間なので避けた。後続の型も `cbt-&lt;term&gt;` で並べられる。
- sample の題材は、Sample 記述標準が共通の題材（駄菓子屋きぬや）以外を禁じるため、きぬやの販売管理 CLI と外部コマンド `receipt-print` にした（個票の例「外部の API を呼ぶ CLI」と同じ形）。
- 付随の変更: cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml の `vp-ba-business-value` と `vp-arc-single-responsibility` の `confirmed_default` に specdojo:cbt-policy-rulebook を足した。足さないと viewpoint-document-kinds-check の単体テストが落ちる。単独の実行は sandbox で許可されず、親の cli:test-unit（tests/src/docs/viewpoint-document-kinds-check.test.ts）が確かめる。
- 範囲外: 成果物カタログ・deliverables-reference・track への登録と、今の 13 種類の型を deprecated にする作業は PJR-ZQB8 の後の段で行う。
- 作業用のファイル cli:tmp/size.ts が残っている（削除の権限がなかった。tmp/ は commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links のスクリプトがない（cli にはあるが、cli では履歴ファイルを変更していない））
- 適用外の検証: `npm run validate:catalog (in cli)`（変更は cli の docs/ja/specdojo/ と project の登録簿の個票だけで、docs/ja/projects/ 配下の成果物は変更していない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-94D8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-94D8` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-94D8` | merged    | not applicable | `82387082b52b0b7f3e0859e68c548e8e36bc674e` | 2026-12-13T10:42:18.543Z |
| `prj-0001:PJR-94D8` | `vscode`   | `develop`          | `exec/prj-0001-PJR-94D8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T10:42:18.543Z |

<!-- markdownlint-enable MD013 -->
