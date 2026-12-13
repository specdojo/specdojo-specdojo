---
specdojo:
  id: prj-0001:pjr-555v-coordinator-move-test
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:05:20Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T14:11:43Z"
  conclusion: 3 つの Git リポジトリで統括の project を移す結合テストを作り、同じ形で読む・同じ ID の取り違え・移した後の読み取りと付与・宣言の誤り・上限と承認を確かめた。既存の結合テストと重なる確かめは参照にした（cli feature/coordinator）
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
    - PJR-4H83
---

# PJR-555V 統括の project を移せることの結合テストを作る

## 1. 概要

3 つの Git リポジトリで、同じ形で読む・同じ ID の取り違え・移した後の読み取りと付与・宣言の誤り・上限と承認を確かめる結合テストを作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 6 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- 一時のディレクトリに 3 つの Git リポジトリ（A: 統括の project と prj-0001、B: prj-0002 と、同じ ID の別の prj-0001、C: 移す先）を作る結合テストが、設計の文書の「移せることを確かめる結合テストの観点」の表の 6 つの観点（同じ形で読む・同じ ID の取り違え・移した後の読み取り・移した後の付与・宣言の誤り・上限と承認）をすべて確かめている。相手の CLI として `dist/specdojo.js` を起動する。
- 移す手順は設計の文書の「新しいリポジトリへ移す」のとおりに、テストの中でファイルの移動と設定の書き換えで行う（`project move` が点検だけのため）。手順に足りない点が見つかったら、設計の文書を直し、対応結果に書く。
- 既存の QYGZ・QP49・4H83 の結合テストと重なる確かめは、重ねずに参照する。
- 親の検証（`npm test`・`test-integration` を含む）が通る。`CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                                   |
| --- | ------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 3 つの Git リポジトリで 6 つの観点を確かめる結合テスト  | DEV  | done | `cli:tests/src/coordinator/move.integration.test.ts`。executor の手元で 2 件とも通った |
| 2   | 移す手順の不足を設計の文書に直す                        | DEV  | done | 「新しいリポジトリへ移す」の 3・4 に別名の名前の決め方を足した                         |
| 3   | 親の検証（`npm test`・`test-integration` を含む）を通す | DEV  | open | executor のサンドボックスでは実行しない。親の runner の検証の結果で確かめる            |

## 5. 対応結果

- 結合テスト `cli:tests/src/coordinator/move.integration.test.ts` を足した。一時のディレクトリに repo-a（統括 `prj-0000` と `prj-0001`）・repo-b（`prj-0002` と、`coordinated_by` の無い同じ ID の別の `prj-0001`）・repo-c（移す先）を作り、別のリポジトリへの付与は相手の `dist/specdojo.js`（この cli の src を tsx で起動する入口）に委ねる。観点ごとの確かめは次のとおり。
  - 同じ形で読む: repo-a の `prj-0000` の collect が `prj-0001`（repo-a）と `prj-0002`（repo-b）を同じ列で出す。
  - 同じ ID の取り違え: 付与は `manages` で宣言した repo-a の `prj-0001` にだけ届き、repo-b の `prj-0001:PJR-AAA1` は add のまま。移した後の repo-c で 2 つの `prj-0001` を別名で並べると、別の行（repo-a・repo-b）として読む。
  - 移した後の読み取り: repo-c の collect の `ref` と `repository` の並びが移す前と同じ。
  - 移した後の付与: 移す前に付けた `approval_ref`（repo-a は `prj-0000:`、repo-b は `coordinator:`）を相手の側の検査（`checkAutopilotApproval`）が repo-c から読める。移した後の計画で repo-a・repo-b の両方へ付与できる。
  - 宣言の誤り: `coordinated_by` の無い repo-b の `prj-0001` への直接の付与を拒否する。書き方の違う path（`../repo-a/`）で同じ project に解決される `manages` の 2 つの値を読む前に止める。
  - 上限と承認: 承認の無い計画・期限切れを移した後も拒否し、1 日の上限（4）は移す前に付けた 2 件を repo-a・repo-b の event から数え、移した後の計画の 3 件のうち 2 件を付与し 3 件目を拒否する。
- 移す手順は設計の文書の「新しいリポジトリへ移す」のとおり、テストの中でファイルの移動（`docs/prj-0000` の写しと元からの `git rm`）と設定の書き換えで行った。
- 手順の不足: 元のリポジトリで新しいリポジトリを指す別名を移す前の `coordinated_by.project` の値（`prj-0000`）と違う名前にすると、移す前に付けた `approval_ref`（`prj-0000:PJR-XXXX`）が統括を指さなくなり、相手の側の検査が拒否する（テストで確かめた）。また `projects` に `prj-0000` を残したままでは同じ名前の別名を置けない。設計の文書 [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]] の「新しいリポジトリへ移す」の 3・4 に、別名の名前を移す前の値にそろえることと、その理由を足した。「移せることを確かめる結合テストの観点」にテストのファイルと、重ねない既存のテストを書いた。
- 既存の QYGZ（collect）・QP49（計画）・4H83（付与）の結合テストと重なる確かめ（同じリポジトリの宣言の重複・読めない project・要約値の不一致・人でない close・古い相手の CLI・11 件目など）は重ねず、テストの冒頭のコメントで参照した。
- `CHANGELOG.md` は変えていない。親の検証（`npm test`・`test-integration` を含む）は親の runner が行う。テストを cwd に頼らず動かすため、cli のルートは `import.meta.url` から求めた。
- 残課題: なし。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]（設計の正本。「新しいリポジトリへ移す」を直した）
- [[specdojo:project-move-guide|プロジェクト移行ガイド]]（移す手順の元）
