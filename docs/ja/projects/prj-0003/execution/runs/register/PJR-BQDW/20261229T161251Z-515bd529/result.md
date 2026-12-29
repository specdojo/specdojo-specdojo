---
specdojo:
  id: prj-0003:xer-pjr-bqdw-20261229t161251z-515bd529
  type: exec-result
  task_id: PJR-BQDW
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-BQDW/20261229T161251Z-515bd529/plan.md
  started_at: "2026-12-29T16:13:12.723Z"
  completed_at: "2026-12-29T16:17:38.212Z"
  agent: opus-executor
  approach: rulebook-authoring
  targets:
    - biz:psd-slidev-rulebook
---

# Edit Result

## 1. 実施内容

- `biz:psd-slidev-rulebook` を `draft` で新規作成し、個票の対応結果と関連ドキュメントを記入した。変更した 2 ファイルは Prettier と markdownlint を通過。仮の資料を Slidev 54.0.0 で組み立て、Frontmatter の共存、区切り直後の空行の影響、`style.css` とページ内の `&lt;style&gt;` の効く範囲、画像の相対参照、ノートが組み立て結果に入ることを確かめた。ブラウザを起動する許可が無く、描いたページの確認手順は試していない。手本と成果物カタログが無いため、参照の付け替えは無い。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psd-slidev-rulebook.md`: 追加、+252 / -0 行

## 3. 申し送り

- 判断: `deliverable_type` は `ui` とした。シナリオは話の流れなので `flow`、スライドは見せ方なので画面・帳票の仕様を表す `ui` が最も近い。変えるなら PJR-X4XJ の前がよい。
- 判断: `recipe` は要否を判断していないため `undecided` とした。`template` と `sample` は作る個票があるため、必要だが未整備を表す省略とした。
- 判断: ID は `psd-&lt;term&gt;` とし、`&lt;term&gt;` を対になるシナリオの `psc-&lt;term&gt;` とそろえた。`slidev` は型の名前だけに入れる。
- 判断: 場面との対応は、発表者ノートの 1 行目の `場面: S-01` で示す。発表者の画面でも見え、別の対応表を二重に管理せずに済むためである。
- 判断: 1 ページの量と文字の大きさ（本文 20px 以上など）は、Slidev の既定の幅 980px から置いた目安である。実際の資料で合うかを PJR-PHYD で確かめる。
- 未確認: 描いたページでの下切れ・重なりの確かめ方は、手順として書いただけで試していない。executor では `node` と `chromium-headless-shell` の実行に許可が要る。PJR-X4XJ と PJR-PHYD は描いて確かめることが完了条件なので、先に許可を足すか、人が画面で見る担当を決める。
- 次の作業: `specdojo-presentations` の `npm run build` は最上位の `slides.md` だけを組み立てるため、`presentations/` の資料は親の検証で組み立てられない。PJR-PHYD の前に、対象のパスを渡すか script を変えるかを決める。
- 設定の案: このリポジトリの Prettier と markdownlint に Slidev 用の設定が無い。PJR-X4XJ の前に、`specdojo:kata-guide` の「Slidev を自分で入れる」に沿って、`*-slidev-template.md` と `*-slidev-sample.md` に `slidev` parser を当て、markdownlint の対象から外す設定を足す。
- 片付け: 検証用の `tmp/psd-check/` と `tmp/psd-draw.mjs` が worktree に残っている。`rm` に許可が要り削除できなかった。`git status` には出ない。
- 適用外の検証: `npx specdojo catalog validate --project prj-0003`（prj-0003 の設定に `catalog_path` が無い）
- 適用外の検証: `npm run validate:history-links`（`package.json` に `validate:history-links` script が無い）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-BQDW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch                   | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | ----------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-BQDW` | `specdojo-presentations` | `develop`          | `feature/psd-slidev-rulebook` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:18:01.468Z |

<!-- markdownlint-enable MD013 -->
