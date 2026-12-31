---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-smoke-020-20261231t174423z-94002243
  type: exec-result
  task_id: T-FULL-DOCS-cbt-smoke-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-smoke-020/20261231T174423Z-94002243/plan.md
  started_at: "2026-12-31T17:44:38.345Z"
  completed_at: "2026-12-31T23:36:39.539Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-smoke.md
---

# Edit Result

## 1. 実施内容

- 導通テストの文書 `cbt-smoke.md` を新規に下書きした。`status` は `draft` のまま。
- 公開前（`Onboarding` の 6 ジョブ）と公開時（文書サイト・npm の版の導入・最初の起票）の 2 本の道筋について、観測点・根拠の契約・関門の条件・環境とテストのデータ・未決事項を書いた。
- executor の整形・lint の確認と `catalog validate` は通った。`catalog validate` の WARN は未作成・廃止済みのほかの文書だけで、`cbt-smoke` への指摘はない。
- 親 runner の適用対象の検査（Markdown、frontmatter、mermaid、d2、schema）はすべて passed。そのほかの検査は、変更の種類により `not_applicable`。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-smoke.md`: 導通テストの下書きを新規に作成した。`specdojo` の package を何もないリポジトリに入れ、導入から最初の起票まで進めるかを確かめる段として、公開前と公開時の 2 本の道筋を定めた。各道筋の観測点・根拠の契約・関門の条件、環境とテストのデータ、未決事項を記載した。

## 3. 申し送り

- 進め方と根拠: 対象に人が書いた文脈（`_CONTEXT_`）は無く、外部の調査は任されていないため行っていない。事実は `cbt-policy`・`cbt-contracts`、`.github/workflows/onboarding.yml`、`.github/workflows/publish-specdojo.yml`、`tools/release/publish.mjs`、`CONTRIBUTING.md` の「npm への公開」、`opr-index`、`opr-docs-site-publishing`、skill `prj-0001-release`、過去のリリースの個票（PJR-HGS7・PJR-24MP・PJR-NGHM）から取った。
- 未決（`PO` が決定）: 所要時間の上限（案は `OPS`）、公開時の道筋を流す OS と言語（案は `QE`）、`@specdojo/update` による更新と `@specdojo/docs-lint`・`@specdojo/docs-site` の導入を道筋に入れるか（案は `QE`）。`Onboarding` の所要時間の実績は、`gh run list` が権限で拒否されたため調べられていない。
- 提案（`_ASSUMPTION_`、`PO` が決定）: 公開する tarball は取り込んだ後の commit から作り直されるため、`Onboarding` で試した commit とタグの commit の中身（tree）が同じことを照合して証跡に残す。今の `publish.mjs` は照合しない。
- 実装の気づき（`DEV`）: `publish.mjs` は `Onboarding` の workflow の成否だけを見る。手動の実行で `scope` を `windows-unit` にすると、導入のジョブを飛ばしても workflow が成功になり、同じ commit の最新の実行なら関門を通る。ジョブごとの成否を見る直しの起票を提案する。
- 運用との食い違い: 本書は型の決まりに従い、道筋の中で失敗した実行を同じ commit で流し直して通っても合格に数えない。一方、`publish.mjs` は最も新しい実行の結果を正とし、skill `prj-0001-release` は macOS のジョブの流し直しで通れば進める（検査の中の失敗は `issue` を起票する）。どちらにそろえるかを `PO` が決める。
- 先行文書との食い違い: `cbt-policy` の導通テストの段は、文書サイトの案内先の確認を公開の後としているが、`publish.mjs` は npm の承認の前に行う。本書は実装と `CONTRIBUTING.md` の順で書いた。`cbt-policy` の文言の直しを提案する。
- 次の作業: 文書サイトの案内先の契約が `cbt-contracts` に無いため、行を足して本書の根拠を差し替える（`QE`）。`bac-init`・`bac-register-lifecycle` ができたら、道筋の根拠に足す（`BA`）。`cbt-policy`・`cbt-contracts` の「`cbt-smoke`（未作成）」の記述を、本書の統合の後に直す。
- 型の気づき 1: `specdojo:cbt-smoke-rulebook` の「推奨 Frontmatter 項目」は `based_on` にシナリオの契約の正本を必須とするが、カタログの `depends_on` は `cbt-policy` と `cbt-contracts` だけで、`bac-*` は推移閉包に入らず書けない。案: 根拠が契約一覧の行だけのときは `cbt-contracts` で足りると書くか、カタログの雛形の `depends_on` に対象の `bac-*` を足す。
- 型の気づき 2: `specdojo:cbt-smoke-rulebook` の「道筋の列」と「ファイル命名・ID規則」は、テストの置き場に最上位の `describe` の名前を必須とし、テスト名で道筋を識別する。CI の workflow・公開の script・人が流す道筋には `describe` が無い。案: workflow のジョブ名・script の段・人が行うテストの記録の置き場も認める。本書はジョブ名と段の名前で代えた。
- 型の気づき 3: `specdojo:cbt-smoke-rulebook` は、店舗端末のような 1 か所への配置を前提にしており、公開の前後で配置先と版の作り方が変わる package の配布に当てはめにくい。案: 公開前と公開後で道筋・関門・失敗時の扱いを分ける書き方の例を recipe に足す。

## 4. 進め方と型の適用

`draft` として下書きした。対象に人が書いた文脈（`_CONTEXT_`）は無く、外部の調査は任されていないため行っていない。事実は `cbt-policy`・`cbt-contracts`、CI の workflow、公開の道具、`CONTRIBUTING.md`、運用の文書、skill、過去のリリースの個票から取った（出どころの一覧は申し送りを参照）。構造は `specdojo:cbt-smoke-rulebook` を基準にし、テストの置き場の `describe` 名はジョブ名と段の名前で代えた。決まっていない事項は `_TODO_` / `_ASSUMPTION_` として決める人を示した。型は変えず、気づきを申し送りに残した。
